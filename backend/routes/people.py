from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from database import get_db
from schemas.person import PersonCreate, PersonUpdate, PersonOut
from services.person_service import PersonService
from typing import List

router = APIRouter(prefix="/api/people", tags=["People"])

@router.get("/", response_model=List[dict])
def get_all_people(db: Session = Depends(get_db)):
    return PersonService.get_all(db)

@router.get("/{person_id}", response_model=dict)
def get_person(person_id: int, db: Session = Depends(get_db)):
    return PersonService.get_by_id(db, person_id)

@router.post("/", response_model=PersonOut)
def create_person(data: PersonCreate, db: Session = Depends(get_db)):
    return PersonService.create(db, data)

@router.put("/{person_id}", response_model=PersonOut)
def update_person(person_id: int, data: PersonUpdate, db: Session = Depends(get_db)):
    return PersonService.update(db, person_id, data)

@router.delete("/{person_id}")
def delete_person(person_id: int, db: Session = Depends(get_db)):
    return PersonService.delete(db, person_id)