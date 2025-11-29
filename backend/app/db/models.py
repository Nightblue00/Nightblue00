from sqlalchemy import Column, Integer, String, DateTime, Text, Float, Boolean, ForeignKey
from sqlalchemy.orm import relationship
from datetime import datetime
from app.db.session import Base

class News(Base):
    __tablename__ = "news"

    id = Column(Integer, primary_key=True, index=True)
    external_id = Column(String, unique=True, index=True, nullable=True) # ID from external provider
    title = Column(String, index=True)
    summary = Column(Text)
    url = Column(String)
    source = Column(String)
    published_at = Column(DateTime, default=datetime.utcnow)

    # Sentiment Data
    sentiment_score = Column(Float, nullable=True) # -1.0 to 1.0
    sentiment_label = Column(String, nullable=True) # POSITIVE, NEGATIVE, NEUTRAL

    # Categorization
    category = Column(String, index=True, nullable=True)

class Asset(Base):
    __tablename__ = "assets"

    symbol = Column(String, primary_key=True, index=True)
    name = Column(String)
    type = Column(String) # Stock, Crypto, Forex
