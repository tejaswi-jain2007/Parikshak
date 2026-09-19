import asyncio
import sys
import os

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "app"))

from app.db.session import engine, Base
import app.models.models

async def reset_db():
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.drop_all)
        await conn.run_sync(Base.metadata.create_all)
    print("SUCCESS: Database schema dropped and recreated freshly with 0 rows.")

if __name__ == "__main__":
    asyncio.run(reset_db())
