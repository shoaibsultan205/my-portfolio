from fastapi import APIRouter, HTTPException, status
from pydantic import BaseModel, EmailStr, Field
from app.services.email_service import send_contact_email_async

router = APIRouter(prefix="/api", tags=["contact"])

class ContactSchema(BaseModel):
    name: str = Field(..., min_length=2, max_length=100, examples=["John Doe"])
    email: EmailStr = Field(..., examples=["john@example.com"])
    message: str = Field(..., min_length=10, max_length=2000, examples=["Hello Shoaib, I am looking to build..."])

@router.post("/contact", status_code=status.HTTP_200_OK)
async def submit_contact(payload: ContactSchema):
    """
    Submits a contact request and dispatches an asynchronous SMTP notification email.
    """
    success = await send_contact_email_async(
        name=payload.name,
        email=payload.email,
        message=payload.message
    )
    
    if not success:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to send notification email. SMTP server may be offline or misconfigured."
        )
        
    return {"message": "Your message was successfully received and delivered."}
