"""
Migration script: add bonus logic to deposits.py and MIN_ORDER_VALUE check to orders.py.
Run once from project root:  python3 backend/fix_v2.py

NOTE: As of commit [current], these changes have already been applied directly
to the source files. This script exists as a reference for future migrations.
"""
import py_compile


def fix_deposits():
    """Add _calc_bonus function and bonus logic to deposits.py"""
    with open("backend/app/api/deposits.py", "r") as f:
        c = f.read()

    # Add _calc_bonus function after the router definition
    anchor1 = 'router = APIRouter(prefix="/api/deposits", tags=["deposits"])'
    bonus_func = '''router = APIRouter(prefix="/api/deposits", tags=["deposits"])


def _calc_bonus(amount: float) -> float:
    """Calcula bonus de deposito baseado no valor."""
    if not settings.DEPOSIT_BONUS_ENABLED:
        return 0.0
    if amount >= settings.DEPOSIT_BONUS_TIER2_MIN:
        return round(amount * (settings.DEPOSIT_BONUS_TIER2_PCT / 100), 2)
    if amount >= settings.DEPOSIT_BONUS_TIER1_MIN:
        return round(amount * (settings.DEPOSIT_BONUS_TIER1_PCT / 100), 2)
    return 0.0'''

    if bonus_func not in c and anchor1 in c:
        c = c.replace(anchor1, bonus_func)
    elif bonus_func in c:
        print("deposits.py: _calc_bonus already present, skipping")

    # Add bonus credit in the webhook success path
    old_tx = '''                balance_before = user.balance
                user.balance = round(user.balance + deposit.net_amount, 2)

                tx = Transaction(
                    user_id=user.id,
                    type=TransactionType.DEPOSIT,
                    amount=deposit.net_amount,
                    balance_before=balance_before,
                    balance_after=user.balance,
                    description=f"Depósito via Pix - R$ {deposit.amount:.2f}",
                    reference_type="deposit",
                    reference_id=deposit.id,
                )'''

    new_tx = '''                balance_before = user.balance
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
                )'''

    if old_tx in c:
        c = c.replace(old_tx, new_tx)
        print("deposits.py: added bonus logic to webhook")
    elif new_tx in c:
        print("deposits.py: bonus logic already present, skipping")
    else:
        print("deposits.py: WARNING - could not find transaction block")

    with open("backend/app/api/deposits.py", "w") as f:
        f.write(c)

    py_compile.compile("backend/app/api/deposits.py", doraise=True)
    print("deposits.py: OK")


def fix_orders():
    """Add MIN_ORDER_VALUE check to orders.py"""
    with open("backend/app/api/orders.py", "r") as f:
        c = f.read()

    old_min = '''    if data.quantity < service.min_amount or data.quantity > service.max_amount:
        raise HTTPException(
            status_code=400,
            detail=f"Quantidade deve estar entre {service.min_amount} e {service.max_amount}",
        )

    charge = round(service.price * (data.quantity / 1000), 2)'''

    new_min = '''    if data.quantity < service.min_amount or data.quantity > service.max_amount:
        raise HTTPException(
            status_code=400,
            detail=f"Quantidade deve estar entre {service.min_amount} e {service.max_amount}",
        )

    # Verificar valor mínimo do pedido
    if service.price * (data.quantity / 1000) < settings.MIN_ORDER_VALUE:
        min_qty = max(1, int((settings.MIN_ORDER_VALUE / service.price) * 1000))
        raise HTTPException(
            status_code=400,
            detail=f"Valor mínimo do pedido é R$ {settings.MIN_ORDER_VALUE:.2f}. Quantidade mínima: {min_qty}",
        )

    charge = round(service.price * (data.quantity / 1000), 2)'''

    if old_min in c:
        c = c.replace(old_min, new_min)
        print("orders.py: added MIN_ORDER_VALUE check")
    elif new_min in c:
        print("orders.py: MIN_ORDER_VALUE already present, skipping")
    else:
        print("orders.py: WARNING - could not find min amount check block")

    with open("backend/app/api/orders.py", "w") as f:
        f.write(c)

    py_compile.compile("backend/app/api/orders.py", doraise=True)
    print("orders.py: OK")


if __name__ == "__main__":
    fix_deposits()
    fix_orders()
    print("\nAll fixes applied successfully!")