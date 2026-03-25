from sqlalchemy import Column, Integer, String, DateTime
from sqlalchemy.orm import relationship
from datetime import datetime
from database import Base

class Person(Base):
    __tablename__ = "people"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    email = Column(String, unique=True, nullable=False)
    avatar_color = Column(String, default="#6366f1")
    avatar_emoji = Column(String, nullable=True)  # optional emoji for profile
    created_at = Column(DateTime, default=datetime.utcnow)

    # Relationship — ek person ke multiple tasks
    tasks = relationship("Task", back_populates="assignee", cascade="all, delete-orphan")