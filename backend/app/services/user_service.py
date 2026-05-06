from sqlalchemy.orm import Session
from app.models import User
from app.schemas import UserCreate, UserUpdate


class UserService:
    """Service for user operations"""

    @staticmethod
    def create_user(db: Session, user: UserCreate) -> User:
        """Create a new user"""
        # Check if user already exists
        existing_user = db.query(User).filter(User.email == user.email).first()
        if existing_user:
            raise ValueError(f"User with email '{user.email}' already exists")

        db_user = User(**user.dict())
        db.add(db_user)
        db.commit()
        db.refresh(db_user)
        return db_user

    @staticmethod
    def get_user(db: Session, user_id: int) -> User:
        """Get a user by ID"""
        return db.query(User).filter(User.id == user_id).first()

    @staticmethod
    def get_user_by_email(db: Session, email: str) -> User:
        """Get a user by email"""
        return db.query(User).filter(User.email == email).first()

    @staticmethod
    def get_all_users(db: Session, skip: int = 0, limit: int = 100) -> list:
        """Get all active users with pagination"""
        return db.query(User).filter(User.is_active == True).offset(skip).limit(limit).all()

    @staticmethod
    def update_user(db: Session, user_id: int, user_update: UserUpdate) -> User:
        """Update a user"""
        db_user = UserService.get_user(db, user_id)
        if not db_user:
            raise ValueError(f"User with id {user_id} not found")

        update_data = user_update.dict(exclude_unset=True)
        for key, value in update_data.items():
            setattr(db_user, key, value)

        db.commit()
        db.refresh(db_user)
        return db_user

    @staticmethod
    def delete_user(db: Session, user_id: int) -> bool:
        """Soft delete a user (set is_active to False)"""
        db_user = UserService.get_user(db, user_id)
        if not db_user:
            raise ValueError(f"User with id {user_id} not found")

        db_user.is_active = False
        db.commit()
        return True

    @staticmethod
    def get_user_orders_count(db: Session, user_id: int) -> int:
        """Get total number of orders for a user"""
        user = UserService.get_user(db, user_id)
        if not user:
            raise ValueError(f"User with id {user_id} not found")
        return len(user.orders)

    @staticmethod
    def get_user_total_spent(db: Session, user_id: int) -> float:
        """Get total amount spent by a user"""
        user = UserService.get_user(db, user_id)
        if not user:
            raise ValueError(f"User with id {user_id} not found")
        return sum(order.total_amount for order in user.orders)
