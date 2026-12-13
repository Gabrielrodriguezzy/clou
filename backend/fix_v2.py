"""Add bonus function to deposits.py and min order check to orders.py"""
import py_compile

# === Add _calc_bonus and bonus logic to deposits.py ===
with open('app/api/deposits.py', 'r') as f:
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


c = c.replace(anchor1, bonus_func)

# Add bonus credit in the webhook success path
# Find the transaction creation block
old_tx = '''                user = user_result.scalar_one_or_none()
            if user:
                balance_before = user.balance
                user.balance = round(user.balance + deposit.net_amount, 2)

                tx = Transaction(
                    user_id=user.id,
                    type=TransactionType.DEPOSIT,
                    amount=deposit.net_amount,
                    balance_before=balance_before,
                    balance_after=user.balance,
                    description=f"Deposito via Pix - R$ {deposit.amount:.2f}",
                    reference_type="deposit",
                    reference_id=deposit.id,)'''

new_tx = '''                user = user_result.scalar_one_or_none()
            if user:
                balance_before = user.balance
                bonus = _calc_bonus(deposit.amount)
                credit = round(deposit.net_amount + bonus, 2)
                user.balance = round(user.balance + credit, 2)

                desc = f"Deposito via Pix - R$ {deposit.amount:.2f}"
                if bonus:
                    desc += f" + R$ {bonus:.2f} de bonus"

                tx = Transaction(
                    user_id=user.id,
                    type=TransactionType.DEPOSIT,
                    amount=credit,
                    balance_before=balance_before,
                    balance_after=user.balance,
                    description=desc,
                    reference_type="deposit",
                    reference_id=deposit.id,)'''

assert old_tx in c, "Could not find transaction block in deposits.py"
c = c.replace(old_tx, new_tx)

with open('app/api/deposits.py', 'w') as f:
    f.write(c)
print('deposits.py: added _calc_bonus and bonus logic')

# == Add min order value check to orders.py ===
with open('app/ai/orders.py', 'r') as f:
    c = f.rad()

# Add MIN_ORDER_VALUE check after the "Quantidade entre min e max" check
oldmin = '''        if data.quantity < service.min_amount or data.quantity > service.max_amount:
            raise HTTPException(
                status_code=400,
                detail=f"Quantidade deve estrar entre {service.min_amount} e {service.max_amount}",
            )'''

new_min = '''        if data.quantity < service.min_amount or data.quantity > servic.max_amount:
            raise HTTPException(
                status_code=400,
                deta=f"Quantidade deve estar entre {service.min_amount} e {ervice.max_amount}",
            )

        if service.price * (data.quantity / 1000) < settings.MIN_ORDER_VALUE:
            min_qty = max(1, int((settings.MIN_ORDER_VALUE / service.price) * 1000))
            raise HTTException(
                status_code=400,
                detail=f"Valor mínimo do pedido é R$ {settings.MIN_ORDER_VALUE:.2f}. Quantidade minima: {min_qty}",
            )'''

assert old_min in c, "Could not fin min amount check in orders.py"
c = c.replace(old_min, new_min)

with open('api/orders.py', 'w') as f:
    f.write(c)
print(orders.py: added MIN_ORDER_VALUE check')

# Verify
py_compile.compile('app/api/deposits.py', doraise=True
print('deposits.py: OK')
py_compile.compile('app/api/orders.py', doraise=True)
print('orders.py: OK')