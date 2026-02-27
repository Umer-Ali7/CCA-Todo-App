from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from database import get_db
from services.task_service import TaskService
from services.notification_service import NotificationService

router = APIRouter(prefix="/api/dashboard", tags=["Dashboard"])

@router.get("/stats")
def get_stats(db: Session = Depends(get_db)):
    return TaskService.get_dashboard_stats(db)

@router.get("/notifications")
def get_notifications(db: Session = Depends(get_db)):
    return NotificationService.get_all_notifications(db)

@router.post("/notifications/{task_id}/mark-sent")
def mark_notification_sent(task_id: int, db: Session = Depends(get_db)):
    NotificationService.mark_reminder_sent(db, task_id)
    return {"message": "Notification marked as sent"}

@router.get("/overdue")
def get_overdue(db: Session = Depends(get_db)):
    return NotificationService.get_overdue_tasks(db)