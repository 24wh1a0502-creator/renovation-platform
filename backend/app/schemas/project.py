from decimal import Decimal
from typing import Literal

from pydantic import BaseModel, ConfigDict, EmailStr, Field

from app.schemas.auth import UserOut

Status = Literal["draft", "in_progress", "on_hold", "completed"]


class CustomerIn(BaseModel):
    full_name: str = Field(min_length=2, max_length=120)
    email: EmailStr
    phone: str | None = Field(default=None, max_length=20)


class CustomerCreated(UserOut):
    temporary_password: str


class ProjectIn(BaseModel):
    name: str = Field(min_length=2, max_length=150)
    customer_id: int
    state: str | None = Field(default=None, max_length=60)
    city: str | None = Field(default=None, max_length=80)
    budget: Decimal | None = Field(default=None, ge=0, max_digits=12, decimal_places=2)


class ProjectUpdate(BaseModel):
    name: str = Field(default=None, min_length=2, max_length=150)
    status: Status = None


class ProjectOut(ProjectIn):
    model_config = ConfigDict(from_attributes=True)

    id: int
    status: Status