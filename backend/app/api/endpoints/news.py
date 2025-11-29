from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from app.db.session import get_db
from app.services.mock_provider import MockDataProvider

router = APIRouter()
provider = MockDataProvider()

@router.get("/")
async def get_news(category: str = "general", db: AsyncSession = Depends(get_db)):
    # In a real app, we would check DB first, if empty/stale, fetch from provider
    # For MVP, we just proxy the provider
    news_list = await provider.get_latest_news(category)
    return news_list
