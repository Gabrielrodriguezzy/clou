from pydantic import BaseModel, EmailStr
from datetime import datetime
from typing import Optional


class LeadCreate(BaseModel):
    name: str
    email: EmailStr
    origin: str = "homepage"


class LeadResponse(BaseModel):
    id: int
    name: str
    email: str
    origin: str
    converted: bool
    created_at: datetime