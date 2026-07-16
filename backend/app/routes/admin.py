from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from sqlalchemy import func, desc
from app.db.database import get_db
from app.models import User, Order
from app.core.deps import get_current_admin

router = APIRouter()


@router.get("/dashboard/stats")
def get_dashboard_stats(
    db: Session = Depends(get_db),
    _: User = Depends(get_current_admin),
):
    """Get dashboard statistics"""
    from app.models import TV

    total_products = db.query(func.count(TV.id)).scalar()
    total_orders = db.query(func.count(Order.id)).scalar()
    total_users = db.query(func.count(User.id)).scalar()
    total_revenue = db.query(func.sum(Order.total_amount)).scalar() or 0

    return {
        "total_products": total_products,
        "total_orders": total_orders,
        "total_users": total_users,
        "total_revenue": total_revenue,
    }


@router.get("/products/low-stock")
def get_low_stock_report(
    threshold: int = Query(10, ge=0),
    db: Session = Depends(get_db),
    _: User = Depends(get_current_admin),
):
    """Get low stock products report"""
    from app.models import TV
    return db.query(TV).filter(TV.stock <= threshold).all()


@router.get("/orders/pending")
def get_pending_orders_report(
    db: Session = Depends(get_db),
    _: User = Depends(get_current_admin),
):
    """Get pending orders report"""
    return db.query(Order).filter(Order.status == "pending").all()


@router.post("/orders/{order_id}/ship")
def mark_order_shipped(
    order_id: int,
    tracking_number: str = None,
    db: Session = Depends(get_db),
    current_admin: User = Depends(get_current_admin),
):
    """Mark order as shipped"""
    order = db.query(Order).filter(Order.id == order_id).first()
    if not order:
        raise HTTPException(status_code=404, detail="Order not found")

    order.status = "shipped"
    db.commit()

    user = db.query(User).filter(User.id == order.user_id).first()
    from app.services.email_service import EmailService
    EmailService.send_order_shipped(user.email, order_id, tracking_number)

    return {"message": "Order marked as shipped", "order_id": order_id}


@router.get("/users/top-customers")
def get_top_customers(
    limit: int = Query(10, ge=1, le=100),
    db: Session = Depends(get_db),
    _: User = Depends(get_current_admin),
):
    """Get top customers by spending"""
    top_users = (
        db.query(User, func.sum(Order.total_amount).label("total_spent"))
        .join(Order)
        .group_by(User.id)
        .order_by(desc("total_spent"))
        .limit(limit)
        .all()
    )

    return [
        {"id": user.id, "email": user.email, "name": user.full_name, "total_spent": spent}
        for user, spent in top_users
    ]
