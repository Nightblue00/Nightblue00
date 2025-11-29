from abc import ABC, abstractmethod
from typing import List, Dict, Any

class DataProvider(ABC):
    @abstractmethod
    async def get_latest_news(self, category: str = "general") -> List[Dict[str, Any]]:
        """Fetch latest news."""
        pass

    @abstractmethod
    async def get_market_data(self, symbol: str) -> Dict[str, Any]:
        """Fetch current market data for a symbol."""
        pass
