from sqlalchemy.orm import Session, joinedload
from sqlalchemy import func
from models.task import Task, PriorityEnum, StatusEnum
from models.person import Person
from models.category import Category
from schemas.task import TaskCreate, TaskUpdate
from fastapi import HTTPException
from typing import Optional
from datetime import datetime

class TaskService:

    @staticmethod
    def get_all(
        db: Session,
        status: Optional[str] = None,
        priority: Optional[str] = None,
        assignee_id: Optional[int] = None,
        category_id: Optional[int] = None,
        sort_by: Optional[str] = "created_at",
        order: Optional[str] = "desc"
    ):
        query = db.query(Task).options(
            joinedload(Task.assignee),
            joinedload(Task.category)
        )

        # Filters
        if status:
            query = query.filter(Task.status == status)
        if priority:
            query = query.filter(Task.priority == priority)
        if assignee_id:
            query = query.filter(Task.assignee_id == assignee_id)
        if category_id:
            query = query.filter(Task.category_id == category_id)

        # Sorting
        sort_col = getattr(Task, sort_by, Task.created_at)
        if order == "desc":
            query = query.order_by(sort_col.desc())
        else:
            query = query.order_by(sort_col.asc())

        return query.all()

    @staticmethod
    def get_by_id(db: Session, task_id: int):
        task = db.query(Task).options(
            joinedload(Task.assignee),
            joinedload(Task.category)
        ).filter(Task.id == task_id).first()
        if not task:
            raise HTTPException(status_code=404, detail="Task not found")
        return task

    @staticmethod
    def create(db: Session, data: TaskCreate):
        # Validate assignee exists
        if data.assignee_id:
            person = db.query(Person).filter(Person.id == data.assignee_id).first()
            if not person:
                raise HTTPException(status_code=404, detail="Assignee not found")

        # Validate category exists
        if data.category_id:
            category = db.query(Category).filter(Category.id == data.category_id).first()
            if not category:
                raise HTTPException(status_code=404, detail="Category not found")

        task = Task(**data.model_dump())
        db.add(task)
        db.commit()
        db.refresh(task)

        # Reload with relationships
        return TaskService.get_by_id(db, task.id)

    @staticmethod
    def update(db: Session, task_id: int, data: TaskUpdate):
        task = db.query(Task).filter(Task.id == task_id).first()
        if not task:
            raise HTTPException(status_code=404, detail="Task not found")

        for key, value in data.model_dump(exclude_none=True).items():
            setattr(task, key, value)

        task.updated_at = datetime.utcnow()
        db.commit()
        db.refresh(task)
        return TaskService.get_by_id(db, task_id)

    @staticmethod
    def delete(db: Session, task_id: int):
        task = db.query(Task).filter(Task.id == task_id).first()
        if not task:
            raise HTTPException(status_code=404, detail="Task not found")
        db.delete(task)
        db.commit()
        return {"message": "Task deleted successfully"}

    @staticmethod
    def get_dashboard_stats(db: Session):
        total = db.query(func.count(Task.id)).scalar()
        completed = db.query(func.count(Task.id))\
            .filter(Task.status == StatusEnum.completed).scalar()
        in_progress = db.query(func.count(Task.id))\
            .filter(Task.status == StatusEnum.in_progress).scalar()
        todo = db.query(func.count(Task.id))\
            .filter(Task.status == StatusEnum.todo).scalar()

        # Priority breakdown
        high = db.query(func.count(Task.id))\
            .filter(Task.priority == PriorityEnum.high).scalar()
        medium = db.query(func.count(Task.id))\
            .filter(Task.priority == PriorityEnum.medium).scalar()
        low = db.query(func.count(Task.id))\
            .filter(Task.priority == PriorityEnum.low).scalar()

        # Progress percentage
        progress = round((completed / total * 100), 1) if total > 0 else 0

        return {
            "total": total,
            "completed": completed,
            "in_progress": in_progress,
            "todo": todo,
            "progress_percentage": progress,
            "priority": {
                "high": high,
                "medium": medium,
                "low": low
            }
        }