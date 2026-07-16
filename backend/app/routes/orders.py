from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.orm import Session
from app.db.database import get_db
from app.schemas import OrderRead, OrderUpdate
from app.schemas.schemas import OrderCreate, OrderItemCreate
from app.services import OrderService
from app.core.deps import get_current_user, get_current_admin
from app.models import User
from pydantic import BaseModel, Field
from typing import List, Optional

router = APIRouter()


class OrderCreateRequest(BaseModel):
    delivery_address: Optional[str] = Field(None, max_length=500)
    notes: Optional[str] = Field(None, max_length=1000)
    items: List[OrderItemCreate] = Field(..., min_items=1)


@router.post("", response_model=OrderRead, status_code=201)
def create_order(
    order: OrderCreateRequest,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    """Create a new order — user_id is taken from the auth token"""
    order_data = OrderCreate(
        user_id=current_user.id,
        delivery_address=order.delivery_address,
        notes=order.notes,
        items=order.items,
    )
    try:
        return OrderService.create_order(db, order_data)
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))


@router.get("", response_model=list[OrderRead])
def list_orders(
    skip: int = Query(0, ge=0),
    limit: int = Query(100, ge=1, le=1000),
    status: str = Query(None),
    db: Session = Depends(get_db),
    _: User = Depends(get_current_admin),
):
    """Get all orders (admin only)"""
    return OrderService.get_all_orders(db, skip=skip, limit=limit, status=status)


@router.get("/my", response_model=list[OrderRead])
def get_my_orders(
    skip: int = Query(0, ge=0),
    limit: int = Query(100, ge=1, le=1000),
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    """Get the current user's own orders"""
    return OrderService.get_user_orders(db, current_user.id, skip=skip, limit=limit) or []


@router.get("/{order_id}", response_model=OrderRead)
def get_order(
    order_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    """Get a specific order (own order or admin)"""
    order = OrderService.get_order(db, order_id)
    if not order:
        raise HTTPException(status_code=404, detail="Order not found")
    if order.user_id != current_user.id and not current_user.is_admin:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Not authorized")
    return order


@router.get("/user/{user_id}", response_model=list[OrderRead])
def get_user_orders(
    user_id: int,
    skip: int = Query(0, ge=0),
    limit: int = Query(100, ge=1, le=1000),
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    """Get orders for a user (own orders or admin)"""
    if current_user.id != user_id and not current_user.is_admin:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Not authorized")
    return OrderService.get_user_orders(db, user_id, skip=skip, limit=limit) or []


@router.put("/{order_id}", response_model=OrderRead)
def update_order(
    order_id: int,
    order_update: OrderUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    """Update an order (own order or admin)"""
    order = OrderService.get_order(db, order_id)
    if not order:
        raise HTTPException(status_code=404, detail="Order not found")
    if order.user_id != current_user.id and not current_user.is_admin:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Not authorized")
    try:
        return OrderService.update_order(db, order_id, order_update)
    except ValueError as e:
        raise HTTPException(status_code=400 if "Invalid" in str(e) else 404, detail=str(e))


@router.post("/{order_id}/cancel")
def cancel_order(
    order_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    """Cancel an order (own order or admin)"""
    order = OrderService.get_order(db, order_id)
    if not order:
        raise HTTPException(status_code=404, detail="Order not found")
    if order.user_id != current_user.id and not current_user.is_admin:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Not authorized")
    try:
        order = OrderService.cancel_order(db, order_id)
        return {"message": "Order cancelled successfully", "order_id": order_id, "status": order.status}
    except ValueError as e:
        raise HTTPException(status_code=404, detail=str(e))


@router.post("/{order_id}/status/{new_status}")
def update_order_status(
    order_id: int,
    new_status: str,
    db: Session = Depends(get_db),
    _: User = Depends(get_current_admin),
):
    """Update order status (admin only)"""
    try:
        order = OrderService.update_order_status(db, order_id, new_status)
        return {"message": "Order status updated", "order_id": order_id, "status": order.status}
    except ValueError as e:
        raise HTTPException(status_code=400 if "Invalid" in str(e) else 404, detail=str(e))


@router.get("/status/pending", response_model=list[OrderRead])
def get_pending_orders(
    db: Session = Depends(get_db),
    _: User = Depends(get_current_admin),
):
    """Get all pending orders (admin only)"""
    return OrderService.get_pending_orders(db)


@router.get("/status/shipped", response_model=list[OrderRead])
def get_shipped_orders(
    db: Session = Depends(get_db),
    _: User = Depends(get_current_admin),
):
    """Get all shipped orders (admin only)"""
    return OrderService.get_shipped_orders(db)


@router.get("/stats/summary")
def get_order_statistics(
    db: Session = Depends(get_db),
    _: User = Depends(get_current_admin),
):
    """Get order statistics (admin only)"""
    return OrderService.get_order_statistics(db)
