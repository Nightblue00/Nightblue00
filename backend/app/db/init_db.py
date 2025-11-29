from app.db.session import engine, Base
from app.db import models

async def init_db():
    async with engine.begin() as conn:
        # In production use Alembic, for MVP this is fine
        await conn.run_sync(Base.metadata.create_all)
