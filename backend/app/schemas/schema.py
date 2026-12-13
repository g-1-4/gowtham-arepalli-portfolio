from pydantic import BaseModel, EmailStr, field_validator
from pydantic import BaseModel


class ContactRequest(BaseModel):
    firstName: str | None = None
    lastName: str | None = None
    name: str | None = None
    email: EmailStr
    message: str

    @field_validator("firstName", "lastName", mode="before")
    @classmethod
    def normalize_name_parts(cls, value):
        if value is None:
            return ""
        return str(value).strip()

    @property
    def full_name(self):
        return (self.firstName or self.name or "").strip()