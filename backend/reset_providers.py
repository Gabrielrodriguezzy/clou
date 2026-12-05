#!/usr/bin/env python3
"""Show current providers, services and provider_services state."""
import asyncio, sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from app.core.database import async_session_factory, init_db
from app.models.provider import Provider
from app.models.provider_service import ProviderService
from app.models.service import Service
from sqlalchemy import select, delete

async def reset():
    await init_db()
    async with async_session_factory() as db:
        providers = (await db.execute(select(Provider))).scalars().all()
        print("=== PROVEDORES ===")
        for p in providers:
            print(f"  ID {p.id}: {p.name} | ativo={p.is_active} | prioridade={p.priority}")

        pss = (await db.execute(select(ProviderService))).scalars().all()
        print(f"\n=== PROVIDER SERVICES ({len(pss)}) ===")
        for ps in pss:
            s = await db.get(Service, ps.service_id)
            sname = s.name[:35] if s else "?"
            print(f"  ID {ps.id}: prov={ps.provider_id} svc={ps.service_id} ({sname}) prov_svc_id={ps.provider_service_id} price={ps.provider_price}")

        servs = (await db.execute(select(Service).order_by(Service.id))).scalars().all()
        print(f"\n=== SERVICOS ({len(servs)}) ===")
        for s in servs:
            print(f"  ID {s.id}: {s.name[:40]:<40} R${s.price:<6.2f}/1K ativo={s.is_active}")

asyncio.run(reset())