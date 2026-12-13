from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, EmailStr, field_validator
import re
from app.services.contact import EmailService
from app.schemas.schema import ContactRequest

router = APIRouter()


# class ContactRequest(BaseModel):
#     firstName: str | None = None
#     lastName: str | None = None
#     name: str | None = None
#     email: EmailStr
#     message: str

#     @field_validator("firstName", "lastName", mode="before")
#     @classmethod
#     def normalize_name_parts(cls, value):
#         if value is None:
#             return ""
#         return str(value).strip()

#     @property
#     def full_name(self):
#         return (self.firstName or self.name or "").strip()


@router.get("/health")
async def health_check():
    return {"status": "ok"}


@router.post("/contact")
async def submit_contact(request: ContactRequest):
    """Handle contact form submission"""
    try:
        if request.firstName or request.lastName or request.name:
            first_name = (request.firstName or request.name or "").strip()
            last_name = (request.lastName or "").strip()
            if not last_name and request.name:
                name_parts = request.name.strip().split()
                first_name = name_parts[0] if name_parts else ""
                last_name = " ".join(name_parts[1:]) if len(name_parts) > 1 else ""
        else:
            first_name = ""
            last_name = ""

        email = request.email.strip().lower()
        message = request.message.strip()

        if not all([first_name, email, message]):
            raise HTTPException(
                status_code=400,
                detail={
                    "success": False,
                    "message": "Name, email, and message are required",
                }
            )

        # Email validation using regex
        email_regex = r"^[^\s@]+@[^\s@]+\.[^\s@]+$"
        if not re.match(email_regex, email):
            raise HTTPException(
                status_code=400,
                detail={
                    "success": False,
                    "message": "Please provide a valid email address",
                }
            )

        # Send emails
        email_service = EmailService()
        if email_service.send_contact_emails(first_name, last_name, email, message):
            return {
                "success": True,
                "message": "Thank you for your message! I will get back to you soon.",
            }
        else:
            raise HTTPException(
                status_code=500,
                detail={
                    "success": False,
                    "message": "Sorry, there was an error sending your message. Please try again or email me directly at gowthamarepalli09@gmail.com",
                }
            )

    except HTTPException:
        raise
    except Exception as error:
        print(f"Contact form error: {error}")
        raise HTTPException(
            status_code=500,
            detail={
                "success": False,
                "message": "Sorry, there was an error sending your message. Please try again or email me directly at gowthamarepalli09@gmail.com",
            }
        )
