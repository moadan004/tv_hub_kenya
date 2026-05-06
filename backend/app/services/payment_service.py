"""
Stripe payment integration service
"""
import stripe
from app.core.config import settings

# Initialize Stripe
stripe.api_key = settings.STRIPE_SECRET_KEY


class StripePaymentService:
    """Service for handling Stripe payments"""

    @staticmethod
    def create_payment_intent(amount_cents: int, currency: str = "usd") -> dict:
        """Create a Stripe payment intent"""
        try:
            intent = stripe.PaymentIntent.create(
                amount=amount_cents,
                currency=currency,
                payment_method_types=["card"],
            )
            return {
                "client_secret": intent.client_secret,
                "id": intent.id,
                "amount": intent.amount,
                "currency": intent.currency,
                "status": intent.status,
            }
        except stripe.error.StripeError as e:
            raise Exception(f"Stripe error: {str(e)}")

    @staticmethod
    def retrieve_payment_intent(intent_id: str) -> dict:
        """Retrieve a payment intent"""
        try:
            intent = stripe.PaymentIntent.retrieve(intent_id)
            return {
                "id": intent.id,
                "amount": intent.amount,
                "currency": intent.currency,
                "status": intent.status,
                "payment_method": intent.payment_method,
            }
        except stripe.error.StripeError as e:
            raise Exception(f"Stripe error: {str(e)}")

    @staticmethod
    def confirm_payment_intent(intent_id: str, payment_method_id: str) -> dict:
        """Confirm a payment intent with a payment method"""
        try:
            intent = stripe.PaymentIntent.confirm(
                intent_id,
                payment_method=payment_method_id,
            )
            return {
                "id": intent.id,
                "status": intent.status,
                "amount": intent.amount,
                "currency": intent.currency,
            }
        except stripe.error.StripeError as e:
            raise Exception(f"Stripe error: {str(e)}")

    @staticmethod
    def create_customer(email: str, name: str) -> dict:
        """Create a Stripe customer"""
        try:
            customer = stripe.Customer.create(
                email=email,
                name=name,
            )
            return {
                "id": customer.id,
                "email": customer.email,
                "name": customer.name,
            }
        except stripe.error.StripeError as e:
            raise Exception(f"Stripe error: {str(e)}")

    @staticmethod
    def create_payment_method(card_token: str) -> dict:
        """Create a payment method from a token"""
        try:
            payment_method = stripe.PaymentMethod.create(
                type="card",
                card={"token": card_token},
            )
            return {
                "id": payment_method.id,
                "type": payment_method.type,
                "last4": payment_method.card.last4,
                "brand": payment_method.card.brand,
            }
        except stripe.error.StripeError as e:
            raise Exception(f"Stripe error: {str(e)}")

    @staticmethod
    def refund_payment(payment_intent_id: str, amount_cents: int = None) -> dict:
        """Refund a payment"""
        try:
            refund_params = {"payment_intent": payment_intent_id}
            if amount_cents:
                refund_params["amount"] = amount_cents

            refund = stripe.Refund.create(**refund_params)
            return {
                "id": refund.id,
                "amount": refund.amount,
                "status": refund.status,
                "reason": refund.reason,
            }
        except stripe.error.StripeError as e:
            raise Exception(f"Stripe error: {str(e)}")
