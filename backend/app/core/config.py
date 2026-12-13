import secrets
import logging
from typing import Optional
from pydantic_settings import BaseSettings

logger = logging.getLogger(__name__)


def _generate_secret_key() -> str:
    """Gera uma SECRET_KEY aleatória de 64 caracteres hex."""
    return secrets.token_hex(32)


class Settings(BaseSettings):
    # App
    APP_NAME: str = "Clou"
    APP_URL: str = "http://localhost:3000"
    BACKEND_URL: str = "http://localhost:8000"
    ENVIRONMENT: str = "development"
    DEBUG: bool = True

    # Database
    DATABASE_URL: str = "postgresql+asyncpg://clou:clou_secret@postgres:5432/clou"

    # Redis
    REDIS_URL: str = "redis://redis:6379/0"

    # Security
    SECRET_KEY: str = "change-me-to-a-random-secret-key"
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 1440  # 24h
    REFRESH_TOKEN_EXPIRE_DAYS: int = 7

    # CORS - lista separada por vírgulas
    CORS_ORIGINS: str = "http://localhost:3000,http://localhost:8000,https://cloustore.online,https://frontend-gamma-five-sywrok6e29.vercel.app"

    # Rate limiting
    RATE_LIMIT_AUTH: str = "10/minute"       # login/register
    RATE_LIMIT_GENERAL: str = "60/minute"    # demais endpoints

    # Mercado Pago
    MERCADO_PAGO_ACCESS_TOKEN: Optional[str] = None
    MERCADO_PAGO_WEBHOOK_SECRET: Optional[str] = None
    MERCADO_PAGO_INTEGRATOR_ID: Optional[str] = None
    MERCADO_PAGO_SANDBOX: bool = True

    # SMM Providers
    SMM_PROVIDER_API_URL: Optional[str] = None
    SMM_PROVIDER_API_KEY: Optional[str] = None

    # Pix provider (mock | mercadopago)
    PIX_PROVIDER: str = "mock"

    # Webhook secret for Pix
    PIX_WEBHOOK_SECRET: str = ""

    # Email (SMTP)
    SMTP_HOST: str = "smtp.gmail.com"
    SMTP_PORT: int = 587
    SMTP_USER: str = ""
    SMTP_PASSWORD: str = ""
    SMTP_FROM: str = ""
    SMTP_FROM_NAME: str = "Clou"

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

    model_config = {"case_sensitive": True, "extra": "ignore"}


def _resolve_settings() -> Settings:
    s = Settings()
    # Se SECRET_KEY ainda é o placeholder, gerar automática e avisar
    if s.SECRET_KEY == "change-me-to-a-random-secret-key":
        s.SECRET_KEY = _generate_secret_key()
        logger.warning(
            "SECRET_KEY não definida no .env — usando chave gerada aleatoriamente. "
            "Defina SECRET_KEY no .env para manter sessões entre restart do servidor."
        )
    return s


settings = _resolve_settings()
