from pydantic import BaseModel
from datetime import datetime
from typing import Optional
from models.task import PriorityEnum, StatusEnum
from .person import PersonOut
from .category import CategoryOut

class TaskBase(BaseModel):
    title: str
    description: Optional[str] = None
    priority: Optional[PriorityEnum] = PriorityEnum.medium
    status: Optional[StatusEnum] = StatusEnum.todo
    start_date: Optional[datetime] = None
    end_date: Optional[datetime] = None
    reminder_at: Optional[datetime] = None
    assignee_id: Optional[int] = None
    category_id: Optional[int] = None

class TaskCreate(TaskBase):
    pass

class TaskUpdate(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None
    priority: Optional[PriorityEnum] = None
    status: Optional[StatusEnum] = None
    start_date: Optional[datetime] = None
    end_date: Optional[datetime] = None
    reminder_at: Optional[datetime] = None
    assignee_id: Optional[int] = None
    category_id: Optional[int] = None

class TaskOut(TaskBase):
    id: int
    created_at: datetime
    updated_at: datetime
    reminder_sent: bool
    assignee: Optional[PersonOut] = None
    category: Optional[CategoryOut] = None

    class Config:
        from_attributes = True