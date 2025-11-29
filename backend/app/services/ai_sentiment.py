import random
from app.core.config import settings

class AIService:
    _pipeline = None

    def __init__(self):
        if settings.ENABLE_AI_MODEL:
            try:
                from transformers import pipeline
                # Load FinBERT. This might take time and download data.
                # In a restricted env, this might fail or timeout.
                print(f"Loading AI Model: {settings.AI_MODEL_NAME}...")
                self._pipeline = pipeline("sentiment-analysis", model=settings.AI_MODEL_NAME)
                print("AI Model loaded successfully.")
            except Exception as e:
                print(f"Failed to load AI model: {e}. Falling back to mock.")
                self._pipeline = None

    def analyze_sentiment(self, text: str) -> dict:
        """
        Returns {'label': 'positive'|'negative'|'neutral', 'score': float}
        """
        if self._pipeline:
            try:
                # FinBERT returns labels like 'positive', 'negative', 'neutral'
                result = self._pipeline(text)[0]
                return {"label": result['label'], "score": result['score']}
            except Exception as e:
                print(f"Error during inference: {e}")
                return self._mock_sentiment()
        else:
            return self._mock_sentiment()

    def _mock_sentiment(self) -> dict:
        """Fallback mock sentiment"""
        labels = ["positive", "negative", "neutral"]
        return {
            "label": random.choice(labels),
            "score": round(random.uniform(0.5, 0.99), 2)
        }

# Global instance
ai_service = AIService()
