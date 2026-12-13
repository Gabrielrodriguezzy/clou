from fastapi import APIRouter, Depends, HTTPException, status, Request
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from app.core.database import get_db
from app.core.security import get_current_user
from app.core.security_ext import AuditLogger
from app.models.user import User
from app.models.deposit import Deposit, DepositStatus
from app.models.transaction import Transaction, TransactionType
from app.schemas.deposit import DepositCreate, DepositResponse
from app.services.pix_provider import get_pix_provider, MockPixProvider
from app.core.config import settings
from datetime import datetime, timezone
import uuid

router = APIRouter(prefix="/api/deposits", tags=["deposits"])


def _calc_bonus(amount: float) -> float:
    """Calcula bonus de deposito baseado no valor."""
    if not settings.DEPOSIT_BONUS_ENABLED:
        return 0.0
    if amount >= settings.DEPOSIT_BONUS_TIER2_MIN:
        return round(amount * (settings.DEPOSIT_BONUS_TIER2_PCT / 100), 2)
    if amount >= settings.DEPOSIT_BONUS_TIER1_MIN:
        return round(amount * (settings.DEPOSIT_BONUS_TIER1_PCT / 100), 2)
    return 0.0


@router.post("", response_model=DepositResponse, status_code=status.HTTP_201_CREATED)
async def create_deposit(
    data: DepositCreate,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    try:
        if data.amount < settings.MIN_DEPOSIT:
                    raise HTTPException(
                        status_code=400,
                        detail=f"Valor minimo de deposito e R$ {settings.MIN_DEPOSIT:.2f}".replace(".", ","),
                    )

        fee = round(data.amount * 0.01, 2)
        net_amount = round(data.amount - fee, 2)

        external_id = f"clou_{uuid.uuid4().hex[:16]}"
        pix_provider = get_pix_provider(settings.model_dump())

        if isinstance(pix_provider, MockPixProvider):
            payment = pix_provider.create_payment(amount=data.amount, external_id=external_id)
        else:
            try:
                payment = await pix_provider.create_payment(
                    amount=data.amount,
                    external_id=external_id,
                    payer_email=current_user.email,
                )
            except Exception as e:
                raise HTTPException(status_code=502, detail=f"Gateway: {str(e)[:200]}")

        deposit = Deposit(
            user_id=current_user.id,
            amount=data.amount,
            fee=fee,
            net_amount=net_amount,
            payment_method="pix",
            status=DepositStatus.PENDING,
            external_id=external_id,
            pix_qr_text=payment.get("pix_qr_text", ""),
            pix_qr_code=payment.get("pix_qr_code", ""),
            payment_data=payment.get("payment_data"),
            expires_at=payment.get("expires_at"),
        )
        db.add(deposit)
        await db.flush()
        await db.refresh(deposit)
        return deposit
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Erro interno: {str(e)[:200]}")


@router.get("", response_model=list[DepositResponse])
async def list_deposits(
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    result = await db.execute(
        select(Deposit)
        .where(Deposit.user_id == current_user.id)
        .order_by(Deposit.created_at.desc())
        .limit(20)
    )
    return result.scalars().all()


@router.get("/{deposit_id}", response_model=DepositResponse)
async def get_deposit(
    deposit_id: int,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    result = await db.execute(
        select(Deposit).where(Deposit.id == deposit_id, Deposit.user_id == current_user.id)
    )
    deposit = result.scalar_one_or_none()
    if not deposit:
        raise HTTPException(status_code=404, detail="Depósito não encontrado")
    return deposit


# Webhook Pix (funciona com mock e preparado para Mercado Pago real)
@router.post("/webhook/pix")
async def pix_webhook(
    request: Request,
    data: dict,
    db: AsyncSession = Depends(get_db),
):
    # Verificar assinatura do webhook (se configurada)
    webhook_secret = settings.PIX_WEBHOOK_SECRET
    if webhook_secret:
        signature = request.headers.get("X-Signature", "")
        import hashlib, hmac
        body_str = json.dumps(data).encode()
        expected = hmac.new(webhook_secret.encode(), body_str, hashlib.sha256).hexdigest()
        if not hmac.compare_digest(f"sha256={expected}", signature):
            AuditLogger.suspicious_request(
                ip=request.client.host if request.client else "unknown",
                path="/api/deposits/webhook/pix",
                reason="invalid webhook signature",
            )
            raise HTTPException(status_code=403, detail="Assinatura inválida")

    pix_provider = get_pix_provider(settings.model_dump())
    
    try:
        if isinstance(pix_provider, MockPixProvider):
            result = pix_provider.handle_webhook(data)
        else:
            # Direct call to MP API
            import httpx
            # Pegar token do provider (que tem fallback pro pix_config.json)
            mp_provider = get_pix_provider(settings.model_dump())
            mp_token = mp_provider.access_token if hasattr(mp_provider, 'access_token') else ""
            payment_id = data.get("data", {}).get("id")
            if not payment_id:
                raise HTTPException(status_code=400, detail="payment_id não encontrado")
            headers_mp = {"Authorization": f"Bearer {mp_token}"}
            async with httpx.AsyncClient(timeout=30) as client:
                resp = await client.get(f"https://api.mercadopago.com/v1/payments/{payment_id}", headers=headers_mp)
                resp.raise_for_status()
                payment = resp.json()
            pstatus = payment.get("status", "")
            external_id = payment.get("external_reference", "") or str(payment.get("id", ""))
            paid_at_raw = payment.get("date_approved")
            paid_at = datetime.fromisoformat(paid_at_raw) if paid_at_raw else None
            result = {
                "external_id": external_id,
                "status": "paid" if pstatus == "approved" else ("failed" if pstatus in ("rejected","cancelled","refunded") else "pending"),
                "paid_at": paid_at,
            }
    except Exception as e:
        raise HTTPException(status_code=502, detail=f"Gateway: {str(e)[:200]}")

    external_id = result.get("external_id", data.get("external_id", ""))

    if not external_id:
        raise HTTPException(status_code=400, detail="external_id não fornecido")

    try:
        deposit_result = await db.execute(
            select(Deposit).where(Deposit.external_id == external_id)
        )
        deposit = deposit_result.scalar_one_or_none()
        if not deposit:
            raise HTTPException(status_code=404, detail="Depósito não encontrado")

        if result.get("status", "paid") == "paid" and deposit.status == DepositStatus.PENDING:
            deposit.status = DepositStatus.PAID
            deposit.paid_at = result.get("paid_at")
            if not deposit.paid_at:
                deposit.paid_at = datetime.now(timezone.utc)
            await db.flush()

            user_result = await db.execute(select(User).where(User.id == deposit.user_id))
            user = user_result.scalar_one_or_none()
            if user:
                balance_before = user.balance
                bonus = _calc_bonus(deposit.amount)
                credit = round(deposit.net_amount + bonus, 2)
                user.balance = round(user.balance + credit, 2)

                desc = f"Depósito via Pix - R$ {deposit.amount:.2f}"
                if bonus:
                    desc += f" + R$ {bonus:.2f} de bônus"

                tx = Transaction(
                    user_id=user.id,
                    type=TransactionType.DEPOSIT,
                    amount=credit,
                    balance_before=balance_before,
                    balance_after=user.balance,
                    description=desc,
                    reference_type="deposit",
                    reference_id=deposit.id,
                )
                db.add(tx)

            deposit.status = DepositStatus.COMPLETED

        await db.commit()
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Erro ao creditar: {str(e)[:200]}")

    return {"status": "ok"}
