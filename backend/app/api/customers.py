import secrets

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.api.deps import require_admin
from app.core.database import get_db
from app.core.security import hash_password
from app.models import User
from app.schemas.auth import UserOut
from app.schemas.project import CustomerCreated, CustomerIn

router = APIRouter(
    prefix="/api/v1/customers", tags=["customers"], dependencies=[Depends(require_admin)]
)


@router.post("", response_model=CustomerCreated, status_code=201)
def create_customer(data: CustomerIn, db: Session = Depends(get_db)):
    email = data.email.lower()
    if db.scalar(select(User).where(User.email == email)):
        raise HTTPException(409, "Email is already registered")
    password = secrets.token_urlsafe(9)
    user = User(
        full_name=data.full_name,
        email=email,
        phone=data.phone,
        password_hash=hash_password(password),
        role="customer",
    )
    db.add(user)
    db.commit()
    db.refresh(user)
    return CustomerCreated(
        **UserOut.model_validate(user).model_dump(), temporary_password=password
    )


@router.get("", response_model=list[UserOut])
def list_customers(db: Session = Depends(get_db)):
    return db.scalars(select(User).where(User.role == "customer").order_by(User.full_name)).all()