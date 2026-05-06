from sqlalchemy.orm import Session
from app.models import Category
from app.schemas import CategoryCreate, CategoryUpdate
from sqlalchemy.exc import IntegrityError


class CategoryService:
    """Service for category operations"""

    @staticmethod
    def create_category(db: Session, category: CategoryCreate) -> Category:
        """Create a new category"""
        db_category = Category(**category.dict())
        db.add(db_category)
        try:
            db.commit()
            db.refresh(db_category)
            return db_category
        except IntegrityError:
            db.rollback()
            raise ValueError(f"Category with name '{category.name}' already exists")

    @staticmethod
    def get_category(db: Session, category_id: int) -> Category:
        """Get a category by ID"""
        return db.query(Category).filter(Category.id == category_id).first()

    @staticmethod
    def get_category_by_name(db: Session, name: str) -> Category:
        """Get a category by name"""
        return db.query(Category).filter(Category.name == name).first()

    @staticmethod
    def get_all_categories(db: Session, skip: int = 0, limit: int = 100) -> list:
        """Get all categories with pagination"""
        return db.query(Category).offset(skip).limit(limit).all()

    @staticmethod
    def update_category(db: Session, category_id: int, category_update: CategoryUpdate) -> Category:
        """Update a category"""
        db_category = CategoryService.get_category(db, category_id)
        if not db_category:
            raise ValueError(f"Category with id {category_id} not found")

        update_data = category_update.dict(exclude_unset=True)
        for key, value in update_data.items():
            setattr(db_category, key, value)

        try:
            db.commit()
            db.refresh(db_category)
            return db_category
        except IntegrityError:
            db.rollback()
            raise ValueError(f"Category with name '{update_data.get('name')}' already exists")

    @staticmethod
    def delete_category(db: Session, category_id: int) -> bool:
        """Delete a category"""
        db_category = CategoryService.get_category(db, category_id)
        if not db_category:
            raise ValueError(f"Category with id {category_id} not found")

        db.delete(db_category)
        db.commit()
        return True
