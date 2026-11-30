from datetime import datetime, timezone
from sqlalchemy import Column, Integer, String, DateTime, Boolean
from app.core.database import Base


class Lead(Base):
    __tablename__ = "leads"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100), nullable=False)
    email = Column(String(255), unique=True, index=True, nullable=False)
    origin = Column(String(50), default="homepage")  # de onde veio
    converted = Column(Boolean, default=False)  # virou cliente?
    created_at = Column(DateTime(timezone=True), default=lambda: datetime.now(timezone.utc))