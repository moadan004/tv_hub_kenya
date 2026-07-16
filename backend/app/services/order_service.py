from sqlalchemy.orm import Session
from sqlalchemy import func
from app.models import Order, OrderItem, TV
from app.schemas import OrderCreate, OrderUpdate, OrderItemCreate
from datetime import datetime


class OrderService:
    """Service for order operations"""

    @staticmethod
    def create_order(db: Session, order: OrderCreate) -> Order:
        """Create a new order with items"""
        # Create order
        db_order = Order(
            user_id=order.user_id,
            delivery_address=order.delivery_address,
            notes=order.notes,
        )

        total_amount = 0.0

        # Add items to order
        for item in order.items:
            # Get TV and check stock
            tv = db.query(TV).filter(TV.id == item.tv_id).first()
            if not tv:
                db.rollback()
                raise ValueError(f"Product with id {item.tv_id} not found")

            if tv.stock < item.quantity:
                db.rollback()
                raise ValueError(f"Insufficient stock for product {tv.name}. Available: {tv.stock}")

            # Create order item
            order_item = OrderItem(
                tv_id=item.tv_id,
                quantity=item.quantity,
                price_at_purchase=tv.price,
                subtotal=tv.price * item.quantity,
            )
            db_order.items.append(order_item)
            total_amount += order_item.subtotal

            # Update stock
            tv.stock -= item.quantity

        db_order.total_amount = total_amount
        db.add(db_order)
        db.commit()
        db.refresh(db_order)
        return db_order

    @staticmethod
    def get_order(db: Session, order_id: int) -> Order:
        """Get an order by ID"""
        return db.query(Order).filter(Order.id == order_id).first()

    @staticmethod
    def get_user_orders(db: Session, user_id: int, skip: int = 0, limit: int = 100) -> list:
        """Get all orders for a user with pagination"""
        return db.query(Order).filter(
            Order.user_id == user_id
        ).offset(skip).limit(limit).all()

    @staticmethod
    def get_all_orders(db: Session, skip: int = 0, limit: int = 100, status: str = None) -> list:
        """Get all orders with optional status filter and pagination"""
        query = db.query(Order)
        if status:
            query = query.filter(Order.status == status)
        return query.offset(skip).limit(limit).all()

    @staticmethod
    def update_order_status(db: Session, order_id: int, new_status: str) -> Order:
        """Update order status"""
        valid_statuses = ["pending", "confirmed", "shipped", "delivered", "cancelled"]
        if new_status not in valid_statuses:
            raise ValueError(f"Invalid status. Must be one of: {', '.join(valid_statuses)}")

        db_order = OrderService.get_order(db, order_id)
        if not db_order:
            raise ValueError(f"Order with id {order_id} not found")

        # Handle cancellation - restore stock
        if new_status == "cancelled" and db_order.status != "cancelled":
            for item in db_order.items:
                tv = db.query(TV).filter(TV.id == item.tv_id).first()
                if tv:
                    tv.stock += item.quantity

        db_order.status = new_status
        db.commit()
        db.refresh(db_order)
        return db_order

    @staticmethod
    def update_order(db: Session, order_id: int, order_update: OrderUpdate) -> Order:
        """Update order details"""
        db_order = OrderService.get_order(db, order_id)
        if not db_order:
            raise ValueError(f"Order with id {order_id} not found")

        update_data = order_update.dict(exclude_unset=True)

        # Handle status update separately with validation
        if "status" in update_data:
            db_order = OrderService.update_order_status(db, order_id, update_data["status"])
            update_data.pop("status")

        # Update other fields
        for key, value in update_data.items():
            setattr(db_order, key, value)

        db.commit()
        db.refresh(db_order)
        return db_order

    @staticmethod
    def cancel_order(db: Session, order_id: int) -> Order:
        """Cancel an order and restore stock"""
        return OrderService.update_order_status(db, order_id, "cancelled")

    @staticmethod
    def get_order_statistics(db: Session) -> dict:
        """Get order statistics"""
        total_orders = db.query(func.count(Order.id)).scalar()
        total_revenue = db.query(func.sum(Order.total_amount)).scalar() or 0.0
        avg_order_value = db.query(func.avg(Order.total_amount)).scalar() or 0.0

        status_counts = {}
        for status in ["pending", "confirmed", "shipped", "delivered", "cancelled"]:
            count = db.query(func.count(Order.id)).filter(Order.status == status).scalar()
            status_counts[status] = count

        return {
            "total_orders": total_orders,
            "total_revenue": total_revenue,
            "average_order_value": avg_order_value,
            "by_status": status_counts,
        }

    @staticmethod
    def get_pending_orders(db: Session) -> list:
        """Get all pending orders"""
        return db.query(Order).filter(Order.status == "pending").all()

    @staticmethod
    def get_shipped_orders(db: Session) -> list:
        """Get all shipped orders"""
        return db.query(Order).filter(Order.status == "shipped").all()
