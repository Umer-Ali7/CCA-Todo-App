from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from database import engine, Base
from routes import (
    tasks_router,
    people_router,
    categories_router,
    dashboard_router,
    auth_router
)
from apscheduler.schedulers.background import BackgroundScheduler
from database import SessionLocal
from services.notification_service import NotificationService
import models

# DB tables create karo
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Todo App API",
    description="Multi-user Todo App with FastAPI + SQLite3",
    version="1.0.0"
)

# CORS — Next.js frontend ke liye
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Routers register
app.include_router(auth_router)
app.include_router(tasks_router)
app.include_router(people_router)
app.include_router(categories_router)
app.include_router(dashboard_router)

# Background scheduler — reminders check karta hai har minute
def check_reminders():
    db = SessionLocal()
    try:
        due = NotificationService.get_due_reminders(db)
        for task in due:
            print(f"🔔 Reminder due: {task.title}")
            NotificationService.mark_reminder_sent(db, task.id)
    finally:
        db.close()

scheduler = BackgroundScheduler()
scheduler.add_job(check_reminders, "interval", minutes=1)
scheduler.start()

@app.get("/")
def root():
    return {
        "message": "Todo App API is running!",
        "docs": "/docs",
        "redoc": "/redoc"
    }