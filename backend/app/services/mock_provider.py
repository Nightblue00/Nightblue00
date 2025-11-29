from typing import List, Dict, Any
import random
from datetime import datetime, timedelta
from app.services.data_provider import DataProvider

class MockDataProvider(DataProvider):
    async def get_latest_news(self, category: str = "general") -> List[Dict[str, Any]]:
        # Generate some fake news
        news_templates = [
            {"title": "Fed mantiene i tassi invariati", "sentiment": "Neutral", "source": "CentralBankNews"},
            {"title": "Apple rilascia nuovi visori AR", "sentiment": "Positive", "source": "TechDaily"},
            {"title": "Il petrolio crolla del 5% sui timori di recessione", "sentiment": "Negative", "source": "EnergyWatch"},
            {"title": "Bitcoin supera la resistenza dei 40k", "sentiment": "Positive", "source": "CryptoPulse"},
            {"title": "L'inflazione in Europa rallenta", "sentiment": "Positive", "source": "EuroStat"},
        ]

        result = []
        for _ in range(10):
            template = random.choice(news_templates)
            result.append({
                "external_id": str(random.randint(1000, 9999)),
                "title": template["title"],
                "summary": f"Ecco un riassunto generato automaticamente per la notizia '{template['title']}'. Questo è un testo mock.",
                "url": "https://example.com/news",
                "source": template["source"],
                "published_at": datetime.utcnow() - timedelta(minutes=random.randint(1, 120)),
                "category": category,
                "sentiment": template["sentiment"]
            })
        return result

    async def get_market_data(self, symbol: str) -> Dict[str, Any]:
        base_price = 150.0 if symbol == "AAPL" else (40000.0 if symbol == "BTC" else 1.08)
        change = random.uniform(-2.0, 2.0)
        current_price = base_price * (1 + change/100)

        return {
            "symbol": symbol,
            "price": round(current_price, 2),
            "change_percent": round(change, 2),
            "volume": random.randint(100000, 5000000),
            "timestamp": datetime.utcnow()
        }
