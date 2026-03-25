from pydantic import BaseModel, EmailStr
from datetime import datetime
from typing import Optional

class PersonBase(BaseModel):
    name: str
    email: EmailStr
    avatar_color: Optional[str] = "#6366f1"
    avatar_emoji: Optional[str] = None

class PersonCreate(PersonBase):
    pass

class PersonUpdate(BaseModel):
    name: Optional[str] = None
    email: Optional[EmailStr] = None
    avatar_color: Optional[str] = None
    avatar_emoji: Optional[str] = None

class PersonOut(PersonBase):
    id: int
    created_at: datetime
    task_count: Optional[int] = 0  # computed field

    class Config:
        from_attributes = True
