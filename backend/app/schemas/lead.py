from pydantic import BaseModel
from datetime import datetime


class LeadCreate(BaseModel):
    name: str
    email: str  # validação no frontend
    origin: str = "homepage"


class LeadResponse(BaseModel):
    id: int
    name: str
    email: str
    origin: str
    converted: bool
    created_at: datetime