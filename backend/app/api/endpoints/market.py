from fastapi import APIRouter
from app.services.mock_provider import MockDataProvider

router = APIRouter()
provider = MockDataProvider()

@router.get("/{symbol}")
async def get_market_data(symbol: str):
    data = await provider.get_market_data(symbol)
    return data
