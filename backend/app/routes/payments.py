from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.db.database import get_db
from app.models import Order, User
from app.schemas.auth_schemas import PaymentIntentRequest, PaymentIntentResponse, PaymentProcessed
from app.services.payment_service import StripePaymentService
from app.services.email_service import EmailService
from app.core.deps import get_current_user

router = APIRouter()


@router.post("/create-intent", response_model=PaymentIntentResponse)
def create_payment_intent(
    request: PaymentIntentRequest,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    """Create a Stripe payment intent for an order"""
    order = db.query(Order).filter(Order.id == request.order_id).first()
    if not order:
        raise HTTPException(status_code=404, detail="Order not found")
    if order.user_id != current_user.id and not current_user.is_admin:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Not authorized")
    try:
        amount_cents = int(request.amount * 100)
        intent_data = StripePaymentService.create_payment_intent(amount_cents)
        return PaymentIntentResponse(
            client_secret=intent_data["client_secret"],
            amount=intent_data["amount"],
            currency=intent_data["currency"],
        )
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))


@router.post("/confirm", response_model=PaymentProcessed)
def confirm_payment(
    payment_id: str,
    order_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    """Confirm payment for an order"""
    order = db.query(Order).filter(Order.id == order_id).first()
    if not order:
        raise HTTPException(status_code=404, detail="Order not found")
    if order.user_id != current_user.id and not current_user.is_admin:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Not authorized")
    try:
        payment_data = StripePaymentService.retrieve_payment_intent(payment_id)
        if payment_data["status"] == "succeeded":
            order.status = "confirmed"
            db.commit()
            EmailService.send_order_confirmation(current_user.email, order.id, order.total_amount)
            return PaymentProcessed(
                order_id=order_id,
                payment_id=payment_id,
                status="confirmed",
                amount=order.total_amount,
            )
        return PaymentProcessed(
            order_id=order_id,
            payment_id=payment_id,
            status=payment_data["status"],
            amount=order.total_amount,
        )
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))


@router.post("/refund")
def refund_order(
    order_id: int,
    payment_id: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    """Refund an order payment (own order or admin)"""
    order = db.query(Order).filter(Order.id == order_id).first()
    if not order:
        raise HTTPException(status_code=404, detail="Order not found")
    if order.user_id != current_user.id and not current_user.is_admin:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Not authorized")
    try:
        refund_data = StripePaymentService.refund_payment(payment_id)
        order.status = "cancelled"
        db.commit()
        return {
            "message": "Refund processed",
            "order_id": order_id,
            "refund_id": refund_data["id"],
            "amount": refund_data["amount"] / 100,
        }
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))
