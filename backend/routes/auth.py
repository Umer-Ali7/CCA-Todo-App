from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from database import get_db
from schemas.auth import UserRegister, UserLogin, TokenResponse, UserOut
from services.auth_service import AuthService, get_current_user
from models.user import User

router = APIRouter(prefix="/api/auth", tags=["Auth"])


@router.post("/signup", response_model=TokenResponse)
def signup(data: UserRegister, db: Session = Depends(get_db)):
    user = AuthService.register(db, data)
    _, token = AuthService.login(db, UserLogin(email=data.email, password=data.password))
    return TokenResponse(access_token=token, user=UserOut.model_validate(user))


@router.post("/login", response_model=TokenResponse)
def login(data: UserLogin, db: Session = Depends(get_db)):
    user, token = AuthService.login(db, data)
    return TokenResponse(access_token=token, user=UserOut.model_validate(user))


@router.get("/me", response_model=UserOut)
def get_me(current_user: User = Depends(get_current_user)):
    return current_user
