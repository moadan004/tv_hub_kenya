from pydantic import BaseModel, Field
from datetime import datetime
from typing import Optional, List


# ============= CATEGORY SCHEMAS =============
class CategoryBase(BaseModel):
    """Base category schema"""
    name: str = Field(..., min_length=1, max_length=100)
    description: Optional[str] = Field(None, max_length=1000)


class CategoryCreate(CategoryBase):
    """Schema for creating a category"""
    pass


class CategoryUpdate(BaseModel):
    """Schema for updating a category"""
    name: Optional[str] = Field(None, min_length=1, max_length=100)
    description: Optional[str] = Field(None, max_length=1000)


class CategoryRead(CategoryBase):
    """Schema for reading category data"""
    id: int
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True


# ============= TV/PRODUCT SCHEMAS =============
class TVBase(BaseModel):
    """Base TV schema"""
    name: str = Field(..., min_length=1, max_length=200)
    description: Optional[str] = Field(None, max_length=2000)
    brand: str = Field(..., min_length=1, max_length=100)
    model: str = Field(..., min_length=1, max_length=100)
    price: float = Field(..., gt=0)
    screen_size: str = Field(..., min_length=1, max_length=50)
    resolution: str = Field(..., min_length=1, max_length=50)
    refresh_rate: Optional[int] = Field(None, ge=0)
    category_id: int = Field(..., gt=0)
    stock: int = Field(default=0, ge=0)


class TVCreate(TVBase):
    """Schema for creating a TV"""
    pass


class TVUpdate(BaseModel):
    """Schema for updating a TV"""
    name: Optional[str] = Field(None, min_length=1, max_length=200)
    description: Optional[str] = Field(None, max_length=2000)
    brand: Optional[str] = Field(None, min_length=1, max_length=100)
    model: Optional[str] = Field(None, min_length=1, max_length=100)
    price: Optional[float] = Field(None, gt=0)
    screen_size: Optional[str] = Field(None, min_length=1, max_length=50)
    resolution: Optional[str] = Field(None, min_length=1, max_length=50)
    refresh_rate: Optional[int] = Field(None, ge=0)
    category_id: Optional[int] = Field(None, gt=0)
    stock: Optional[int] = Field(None, ge=0)
    is_active: Optional[bool] = None


class TVRead(TVBase):
    """Schema for reading TV data"""
    id: int
    is_active: bool
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True


# ============= USER SCHEMAS =============
class UserBase(BaseModel):
    """Base user schema"""
    email: str = Field(..., min_length=5, max_length=255)
    full_name: str = Field(..., min_length=1, max_length=255)
    phone: Optional[str] = Field(None, max_length=20)
    address: Optional[str] = Field(None, max_length=500)
    city: Optional[str] = Field(None, max_length=100)
    postal_code: Optional[str] = Field(None, max_length=20)


class UserCreate(UserBase):
    """Schema for creating a user"""
    pass


class UserUpdate(BaseModel):
    """Schema for updating a user"""
    full_name: Optional[str] = Field(None, min_length=1, max_length=255)
    phone: Optional[str] = Field(None, max_length=20)
    address: Optional[str] = Field(None, max_length=500)
    city: Optional[str] = Field(None, max_length=100)
    postal_code: Optional[str] = Field(None, max_length=20)


class UserRead(UserBase):
    """Schema for reading user data"""
    id: int
    is_active: bool
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True


# ============= ORDER ITEM SCHEMAS =============
class OrderItemBase(BaseModel):
    """Base order item schema"""
    tv_id: int = Field(..., gt=0)
    quantity: int = Field(..., gt=0)
    price_at_purchase: float = Field(..., gt=0)


class OrderItemCreate(BaseModel):
    """Schema for creating an order item (simplified)"""
    tv_id: int = Field(..., gt=0)
    quantity: int = Field(..., gt=0)


class OrderItemRead(OrderItemBase):
    """Schema for reading order item data"""
    id: int
    order_id: int
    subtotal: float
    created_at: datetime

    class Config:
        from_attributes = True


# ============= ORDER SCHEMAS =============
class OrderBase(BaseModel):
    """Base order schema"""
    user_id: int = Field(..., gt=0)
    delivery_address: Optional[str] = Field(None, max_length=500)
    notes: Optional[str] = Field(None, max_length=1000)


class OrderCreate(BaseModel):
    """Schema for creating an order"""
    user_id: int = Field(..., gt=0)
    delivery_address: Optional[str] = Field(None, max_length=500)
    notes: Optional[str] = Field(None, max_length=1000)
    items: List[OrderItemCreate] = Field(..., min_items=1)


class OrderUpdate(BaseModel):
    """Schema for updating an order"""
    status: Optional[str] = Field(None, min_length=1, max_length=50)
    delivery_address: Optional[str] = Field(None, max_length=500)
    notes: Optional[str] = Field(None, max_length=1000)


class OrderRead(OrderBase):
    """Schema for reading order data"""
    id: int
    total_amount: float
    status: str
    order_date: datetime
    items: List[OrderItemRead]
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True
