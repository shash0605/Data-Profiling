from sqlalchemy import Column, Integer, String, Float, DateTime
from datetime import datetime
from .database import Base

class ProfileHistory(Base):
    __tablename__ = "profile_history"

    id = Column(Integer, primary_key=True, index=True)
    table_name = Column(String)
    row_count = Column(Integer)
    column_count = Column(Integer)
    null_count = Column(Integer)
    quality_score = Column(Float)
    created_at = Column(DateTime, default=datetime.utcnow)