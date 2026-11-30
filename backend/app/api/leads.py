from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from app.core.database import get_db
from app.models.lead import Lead
from app.schemas.lead import LeadCreate, LeadResponse
from app.services.email_service import send_guide_email

router = APIRouter(prefix="/api", tags=["leads"])


@router.post("/leads", response_model=LeadResponse, status_code=201)
async def create_lead(data: LeadCreate, db: AsyncSession = Depends(get_db)):
    # Verificar se já existe
    existing = await db.scalar(select(Lead).where(Lead.email == data.email))
    if existing:
        return existing

    lead = Lead(name=data.name, email=data.email, origin=data.origin)
    db.add(lead)
    await db.flush()
    await db.refresh(lead)

    # Enviar guia por email (async, não bloqueia)
    send_guide_email(lead.name, lead.email)

    return lead


@router.get("/admin/leads", response_model=list[LeadResponse])
async def list_leads(db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Lead).order_by(Lead.created_at.desc()))
    return result.scalars().all()