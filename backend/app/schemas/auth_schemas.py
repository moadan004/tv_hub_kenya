from pydantic import BaseModel, Field, EmailStr
from datetime import datetime
from typing import Optional


# ============= AUTH SCHEMAS =============
class UserRegister(BaseModel):
    """Schema for user registration"""
    email: EmailStr
    password: str = Field(..., min_length=8)
    full_name: str = Field(..., min_length=1, max_length=255)


class UserLogin(BaseModel):
    """Schema for user login"""
    email: EmailStr
    password: str


class TokenResponse(BaseModel):
    """Token response schema"""
    access_token: str
    token_type: str
    user_id: int
    email: str
    is_admin: bool
    full_name: str


class ChangePassword(BaseModel):
    """Schema for changing password"""
    current_password: str
    new_password: str = Field(..., min_length=8)


# ============= REVIEW SCHEMAS =============
class ReviewBase(BaseModel):
    """Base review schema"""
    rating: int = Field(..., ge=1, le=5)
    title: str = Field(..., min_length=1, max_length=200)
    comment: Optional[str] = Field(None, max_length=2000)


class ReviewCreate(ReviewBase):
    """Schema for creating a review"""
    tv_id: int = Field(..., gt=0)


class ReviewRead(ReviewBase):
    """Schema for reading review data"""
    id: int
    tv_id: int
    user_id: int
    is_verified_purchase: bool
    helpful_count: int
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True


# ============= PAYMENT SCHEMAS =============
class PaymentIntentRequest(BaseModel):
    """Schema for creating payment intent"""
    order_id: int = Field(..., gt=0)
    amount: float = Field(..., gt=0)


class PaymentIntentResponse(BaseModel):
    """Schema for payment intent response"""
    client_secret: str
    amount: int
    currency: str


class PaymentProcessed(BaseModel):
    """Schema for processed payment"""
    order_id: int
    payment_id: str
    status: str
    amount: float
