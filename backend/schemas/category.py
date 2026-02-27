from pydantic import BaseModel
from datetime import datetime
from typing import Optional

class CategoryBase(BaseModel):
    name: str
    color: Optional[str] = "#6366f1"
    icon: Optional[str] = "📁"

class CategoryCreate(CategoryBase):
    pass

class CategoryUpdate(BaseModel):
    name: Optional[str] = None
    color: Optional[str] = None
    icon: Optional[str] = None

class CategoryOut(CategoryBase):
    id: int
    created_at: datetime
    task_count: Optional[int] = 0  # computed field

    class Config:
        from_attributes = True