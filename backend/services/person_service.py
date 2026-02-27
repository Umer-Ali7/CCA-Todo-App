from sqlalchemy.orm import Session
from sqlalchemy import func
from models.person import Person
from models.task import Task
from schemas.person import PersonCreate, PersonUpdate
from fastapi import HTTPException

class PersonService:

    @staticmethod
    def get_all(db: Session):
        people = db.query(Person).all()
        result = []
        for person in people:
            task_count = db.query(func.count(Task.id))\
                .filter(Task.assignee_id == person.id).scalar()
            person_dict = {
                "id": person.id,
                "name": person.name,
                "email": person.email,
                "avatar_color": person.avatar_color,
                "created_at": person.created_at,
                "task_count": task_count
            }
            result.append(person_dict)
        return result

    @staticmethod
    def get_by_id(db: Session, person_id: int):
        person = db.query(Person).filter(Person.id == person_id).first()
        if not person:
            raise HTTPException(status_code=404, detail="Person not found")
        task_count = db.query(func.count(Task.id))\
            .filter(Task.assignee_id == person_id).scalar()
        return {
            "id": person.id,
            "name": person.name,
            "email": person.email,
            "avatar_color": person.avatar_color,
            "created_at": person.created_at,
            "task_count": task_count
        }

    @staticmethod
    def create(db: Session, data: PersonCreate):
        existing = db.query(Person).filter(Person.email == data.email).first()
        if existing:
            raise HTTPException(status_code=400, detail="Email already exists")
        person = Person(**data.model_dump())
        db.add(person)
        db.commit()
        db.refresh(person)
        return person

    @staticmethod
    def update(db: Session, person_id: int, data: PersonUpdate):
        person = db.query(Person).filter(Person.id == person_id).first()
        if not person:
            raise HTTPException(status_code=404, detail="Person not found")
        for key, value in data.model_dump(exclude_none=True).items():
            setattr(person, key, value)
        db.commit()
        db.refresh(person)
        return person

    @staticmethod
    def delete(db: Session, person_id: int):
        person = db.query(Person).filter(Person.id == person_id).first()
        if not person:
            raise HTTPException(status_code=404, detail="Person not found")
        db.delete(person)
        db.commit()
        return {"message": "Person deleted successfully"}