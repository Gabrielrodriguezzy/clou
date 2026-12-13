import py_compile

# === Fix deposits.py - just change min deposit value ===
with open('app/api/deposits.py', 'r') as f:
    c = f.read()
c = c.replace('if data.amount < 1.5:', 'if data.amount < 5.0:')
c = c.replace('Valor mínimo de depósito é R$ 1,50', 'Valor mínimo de depósito é R$ 5,00')
with open('app/api/deposits.py', 'w') as f:
    f.write(c)
print('Deposit min changed: 1.50 -> 5.00')

# === Fix config.py - add new settings ===
with open('app/core/config.py', 'r') as f:
    c = f.read()

old = '''    SMTP_FROM_NAME: str = "Clou"

    model_config'''

new = '''    SMTP_FROM_NAME: str = "Clou"

    # Pricing
    MIN_DEPOSIT: float = 5.0
    MIN_ORDER_VALUE: float = 1.0

    # Deposit bonus
    DEPOSIT_BONUS_ENABLED: bool = True
    DEPOSIT_BONUS_TIER1_MIN: float = 30.0
    DEPOSIT_BONUS_TIER1_PCT: float = 10.0
    DEPOSIT_BONUS_TIER2_MIN: float = 100.0
    DEPOSIT_BONUS_TIER2_PCT: float = 15.0

    # Free Trial
    FREE_TRIAL_ENABLED: bool = True
    FREE_TRIAL_QTY: int = 10
    FREE_TRIAL_SERVICE_IDS: str = ""

    model_config'''

assert old in c, "Could not find anchor in config.py"
c = c.replace(old, new)
with open('app/core/config.py', 'w') as f:
    f.write(c)
print('Config updated with new settings')

# === Verify compilation ===
py_compile.compile('app/api/deposits.py', doraise=True)
print('deposits.py: OK')
py_compile.compile('app/core/config.py', doraise=True)
print('config.py: OK')