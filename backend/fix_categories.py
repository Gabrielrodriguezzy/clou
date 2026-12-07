"""Fix categories for TikTok services."""
import asyncio, sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

# Read DATABASE_URL from .env
from pathlib import Path
env_path = Path(os.path.dirname(os.path.abspath(__file__))) / ".env"
if env_path.exists():
    for line in env_path.read_text().splitlines():
        if line.startswith("DATABASE_URL="):
            val = line.split("=", 1)[1].strip().strip('"').strip("'")
            os.environ["DATABASE_URL"] = val
            break

from app.core.database import async_session_factory, init_db
from app.models.category import Category
from app.models.service import Service, ServiceStatus
from sqlalchemy import select

async def fix():
    await init_db()
    async with async_session_factory() as db:
        # 1. Create categories
        created = {}
        for name, slug in [("Métricas e Outros", "metricas"), ("Denúncias", "denuncias")]:
            ex = await db.execute(select(Category).where(Category.slug == slug, Category.platform_id == 7))
            exist = ex.scalar_one_or_none()
            if exist:
                created[name] = exist.id
                print(f'Categoria "{name}" ja existe (ID {exist.id})')
            else:
                cat = Category(name=name, slug=slug, platform_id=7, sort_order=4 if slug == "metricas" else 5)
                db.add(cat)
                await db.flush()
                created[name] = cat.id
                print(f'Categoria "{name}" criada (ID {cat.id})')
        await db.commit()

        # 2. Update services
        result = await db.execute(select(Service).where(Service.platform_id == 7, Service.status == ServiceStatus.ACTIVE))
        tk_svcs = result.scalars().all()

        metricas_id = created.get("Métricas e Outros", 21)
        denuncias_id = created.get("Denúncias", 22)
        updates = {"metricas": 0, "denuncias": 0}

        for s in tk_svcs:
            name_lower = s.name.lower()
            if any(k in name_lower for k in ['denuncia']):
                s.category_id = denuncias_id
                updates["denuncias"] += 1
            elif any(k in name_lower for k in ['comentario', 'compartilha', 'salvo', 'interesse', 'pontos']):
                s.category_id = metricas_id
                updates["metricas"] += 1

        await db.commit()
        print(f'Servicos atualizados: {updates}')
        
        # 3. Verify
        ver = await db.execute(select(Service).where(Service.platform_id == 7, Service.status == ServiceStatus.ACTIVE))
        dist = {}
        for s in ver.scalars().all():
            cname = s.category.name if s.category else "?"
            dist[cname] = dist.get(cname, 0) + 1
        print("Distribuicao final:")
        for k, v in sorted(dist.items()):
            print(f'  {k}: {v}')

asyncio.run(fix())