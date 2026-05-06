from sqlalchemy.orm import Session
from app.models import TV
from app.schemas import TVCreate, TVUpdate


class ProductService:
    """Service for product (TV) operations"""

    @staticmethod
    def create_product(db: Session, product: TVCreate) -> TV:
        """Create a new TV product"""
        db_tv = TV(**product.dict())
        db.add(db_tv)
        db.commit()
        db.refresh(db_tv)
        return db_tv

    @staticmethod
    def get_product(db: Session, product_id: int) -> TV:
        """Get a product by ID"""
        return db.query(TV).filter(TV.id == product_id).first()

    @staticmethod
    def get_all_products(db: Session, skip: int = 0, limit: int = 100, category_id: int = None) -> list:
        """Get all products with optional category filter and pagination"""
        query = db.query(TV).filter(TV.is_active == True)
        if category_id:
            query = query.filter(TV.category_id == category_id)
        return query.offset(skip).limit(limit).all()

    @staticmethod
    def search_products(db: Session, search_term: str, skip: int = 0, limit: int = 100) -> list:
        """Search products by name or brand"""
        return db.query(TV).filter(
            (TV.is_active == True) & (
                (TV.name.ilike(f"%{search_term}%")) |
                (TV.brand.ilike(f"%{search_term}%")) |
                (TV.model.ilike(f"%{search_term}%"))
            )
        ).offset(skip).limit(limit).all()

    @staticmethod
    def update_product(db: Session, product_id: int, product_update: TVUpdate) -> TV:
        """Update a product"""
        db_tv = ProductService.get_product(db, product_id)
        if not db_tv:
            raise ValueError(f"Product with id {product_id} not found")

        update_data = product_update.dict(exclude_unset=True)
        for key, value in update_data.items():
            setattr(db_tv, key, value)

        db.commit()
        db.refresh(db_tv)
        return db_tv

    @staticmethod
    def delete_product(db: Session, product_id: int) -> bool:
        """Soft delete a product (set is_active to False)"""
        db_tv = ProductService.get_product(db, product_id)
        if not db_tv:
            raise ValueError(f"Product with id {product_id} not found")

        db_tv.is_active = False
        db.commit()
        return True

    @staticmethod
    def update_stock(db: Session, product_id: int, quantity_change: int) -> TV:
        """Update product stock (positive or negative)"""
        db_tv = ProductService.get_product(db, product_id)
        if not db_tv:
            raise ValueError(f"Product with id {product_id} not found")

        new_stock = db_tv.stock + quantity_change
        if new_stock < 0:
            raise ValueError(f"Insufficient stock. Current: {db_tv.stock}, requested: {-quantity_change}")

        db_tv.stock = new_stock
        db.commit()
        db.refresh(db_tv)
        return db_tv

    @staticmethod
    def get_low_stock_products(db: Session, threshold: int = 10) -> list:
        """Get products with stock below threshold"""
        return db.query(TV).filter(
            (TV.is_active == True) & (TV.stock <= threshold)
        ).all()
