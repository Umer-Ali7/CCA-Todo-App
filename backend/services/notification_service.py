from sqlalchemy.orm import Session
from models.task import Task
from datetime import datetime

class NotificationService:

    @staticmethod
    def get_due_reminders(db: Session):
        """Woh tasks jo reminder time aa gaya ho aur abhi tak sent nahi"""
        now = datetime.utcnow()
        tasks = db.query(Task).filter(
            Task.reminder_at <= now,
            Task.reminder_sent == False
        ).all()
        return tasks

    @staticmethod
    def mark_reminder_sent(db: Session, task_id: int):
        task = db.query(Task).filter(Task.id == task_id).first()
        if task:
            task.reminder_sent = True
            db.commit()

    @staticmethod
    def get_overdue_tasks(db: Session):
        """Woh tasks jo end_date guzar gayi aur complete nahi"""
        now = datetime.utcnow()
        tasks = db.query(Task).filter(
            Task.end_date < now,
            Task.status != "completed"
        ).all()
        return tasks

    @staticmethod
    def get_all_notifications(db: Session):
        reminders = NotificationService.get_due_reminders(db)
        overdue = NotificationService.get_overdue_tasks(db)

        notifications = []

        for task in reminders:
            notifications.append({
                "type": "reminder",
                "task_id": task.id,
                "task_title": task.title,
                "message": f"Reminder: '{task.title}' is due soon!",
                "time": task.reminder_at
            })

        for task in overdue:
            notifications.append({
                "type": "overdue",
                "task_id": task.id,
                "task_title": task.title,
                "message": f"Overdue: '{task.title}' has passed its deadline!",
                "time": task.end_date
            })

        return notifications