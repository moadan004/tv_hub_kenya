"""
Email notification service
"""
import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
from app.core.config import settings


class EmailService:
    """Service for sending emails"""

    @staticmethod
    def send_email(
        to_email: str,
        subject: str,
        html_content: str,
        text_content: str = None,
    ) -> bool:
        """Send an email"""
        try:
            # Create message
            msg = MIMEMultipart("alternative")
            msg["Subject"] = subject
            msg["From"] = settings.SENDER_EMAIL
            msg["To"] = to_email

            # Attach text content
            if text_content:
                msg.attach(MIMEText(text_content, "plain"))

            # Attach HTML content
            msg.attach(MIMEText(html_content, "html"))

            # Send email
            with smtplib.SMTP(settings.SMTP_HOST, settings.SMTP_PORT) as server:
                server.starttls()
                server.login(settings.SMTP_USER, settings.SMTP_PASSWORD)
                server.send_message(msg)

            return True
        except Exception as e:
            print(f"Error sending email: {e}")
            return False

    @staticmethod
    def send_order_confirmation(user_email: str, order_id: int, total_amount: float) -> bool:
        """Send order confirmation email"""
        subject = f"Order Confirmation - Order #{order_id}"
        
        html_content = f"""
        <html>
            <body style="font-family: Arial, sans-serif;">
                <h2>Thank you for your order!</h2>
                <p>Order ID: <strong>#{order_id}</strong></p>
                <p>Total Amount: <strong>${total_amount:.2f}</strong></p>
                <p>We will process your order shortly and send you tracking information.</p>
                <p>Best regards,<br>TV Shop Team</p>
            </body>
        </html>
        """
        
        text_content = f"""
        Thank you for your order!
        
        Order ID: #{order_id}
        Total Amount: ${total_amount:.2f}
        
        We will process your order shortly and send you tracking information.
        
        Best regards,
        TV Shop Team
        """
        
        return EmailService.send_email(user_email, subject, html_content, text_content)

    @staticmethod
    def send_order_shipped(user_email: str, order_id: int, tracking_number: str = None) -> bool:
        """Send order shipped notification"""
        subject = f"Your Order #{order_id} Has Been Shipped"
        
        tracking_info = f"<p>Tracking Number: <strong>{tracking_number}</strong></p>" if tracking_number else ""
        
        html_content = f"""
        <html>
            <body style="font-family: Arial, sans-serif;">
                <h2>Your order has been shipped!</h2>
                <p>Order ID: <strong>#{order_id}</strong></p>
                {tracking_info}
                <p>You can track your package using the tracking number above.</p>
                <p>Best regards,<br>TV Shop Team</p>
            </body>
        </html>
        """
        
        text_content = f"""
        Your order has been shipped!
        
        Order ID: #{order_id}
        {f"Tracking Number: {tracking_number}" if tracking_number else ""}
        
        You can track your package using the tracking number above.
        
        Best regards,
        TV Shop Team
        """
        
        return EmailService.send_email(user_email, subject, html_content, text_content)

    @staticmethod
    def send_password_reset(user_email: str, reset_token: str) -> bool:
        """Send password reset email"""
        subject = "Password Reset Request"
        reset_link = f"http://localhost:3000/reset-password?token={reset_token}"
        
        html_content = f"""
        <html>
            <body style="font-family: Arial, sans-serif;">
                <h2>Password Reset Request</h2>
                <p>Click the link below to reset your password:</p>
                <p><a href="{reset_link}">Reset Password</a></p>
                <p>This link will expire in 24 hours.</p>
                <p>If you didn't request this, please ignore this email.</p>
                <p>Best regards,<br>TV Shop Team</p>
            </body>
        </html>
        """
        
        text_content = f"""
        Password Reset Request
        
        Click the link below to reset your password:
        {reset_link}
        
        This link will expire in 24 hours.
        If you didn't request this, please ignore this email.
        
        Best regards,
        TV Shop Team
        """
        
        return EmailService.send_email(user_email, subject, html_content, text_content)

    @staticmethod
    def send_review_notification(seller_email: str, reviewer_name: str, product_name: str, rating: int) -> bool:
        """Send new review notification"""
        subject = f"New Review for {product_name}"
        
        html_content = f"""
        <html>
            <body style="font-family: Arial, sans-serif;">
                <h2>New Review Received</h2>
                <p>Product: <strong>{product_name}</strong></p>
                <p>Reviewer: <strong>{reviewer_name}</strong></p>
                <p>Rating: <strong>{'⭐' * rating} ({rating}/5)</strong></p>
                <p>Best regards,<br>TV Shop Team</p>
            </body>
        </html>
        """
        
        text_content = f"""
        New Review Received
        
        Product: {product_name}
        Reviewer: {reviewer_name}
        Rating: {rating}/5
        
        Best regards,
        TV Shop Team
        """
        
        return EmailService.send_email(seller_email, subject, html_content, text_content)
