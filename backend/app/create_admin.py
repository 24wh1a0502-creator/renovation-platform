from getpass import getpass

from app.core.database import SessionLocal
from app.core.security import hash_password
from app.models import User
from app.schemas.auth import RegisterIn

data = RegisterIn(
    full_name=input("Name: "),
    email=input("Email: "),
    password=getpass("Password (min 8, hidden): "),
)

with SessionLocal() as db:
    db.add(User(
        full_name=data.full_name,
        email=data.email.lower(),
        password_hash=hash_password(data.password),
        role="admin",
    ))
    db.commit()

print("Admin created")