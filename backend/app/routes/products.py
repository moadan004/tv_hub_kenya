from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from app.db.database import get_db
from app.schemas import TVCreate, TVRead, TVUpdate
from app.services import ProductService
from app.core.deps import get_current_admin
from app.models import User

router = APIRouter()


@router.post("", response_model=TVRead, status_code=201)
def create_product(
    product: TVCreate,
    db: Session = Depends(get_db),
    _: User = Depends(get_current_admin),
):
    """Create a new TV product"""
    try:
        return ProductService.create_product(db, product)
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))


@router.get("", response_model=list[TVRead])
def list_products(
    skip: int = Query(0, ge=0),
    limit: int = Query(100, ge=1, le=1000),
    category_id: int = Query(None, gt=0),
    db: Session = Depends(get_db)
):
    """Get all TV products with optional category filter"""
    return ProductService.get_all_products(db, skip=skip, limit=limit, category_id=category_id)


@router.get("/search", response_model=list[TVRead])
def search_products(
    q: str = Query(..., min_length=1),
    skip: int = Query(0, ge=0),
    limit: int = Query(100, ge=1, le=1000),
    db: Session = Depends(get_db)
):
    """Search products by name or brand"""
    return ProductService.search_products(db, q, skip=skip, limit=limit)


@router.get("/{product_id}", response_model=TVRead)
def get_product(product_id: int, db: Session = Depends(get_db)):
    """Get a specific product by ID"""
    product = ProductService.get_product(db, product_id)
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")
    return product


@router.put("/{product_id}", response_model=TVRead)
def update_product(
    product_id: int,
    product_update: TVUpdate,
    db: Session = Depends(get_db),
    _: User = Depends(get_current_admin),
):
    """Update a product"""
    try:
        return ProductService.update_product(db, product_id, product_update)
    except ValueError as e:
        raise HTTPException(status_code=404, detail=str(e))


@router.delete("/{product_id}", status_code=204)
def delete_product(
    product_id: int,
    db: Session = Depends(get_db),
    _: User = Depends(get_current_admin),
):
    """Delete (soft delete) a product"""
    try:
        ProductService.delete_product(db, product_id)
    except ValueError as e:
        raise HTTPException(status_code=404, detail=str(e))


@router.post("/{product_id}/update-stock")
def update_stock(
    product_id: int,
    quantity_change: int = Query(...),
    db: Session = Depends(get_db),
    _: User = Depends(get_current_admin),
):
    """Update product stock"""
    try:
        product = ProductService.update_stock(db, product_id, quantity_change)
        return {"message": "Stock updated", "product_id": product_id, "new_stock": product.stock}
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))


@router.get("/status/low-stock", response_model=list[TVRead])
def get_low_stock_products(
    threshold: int = Query(10, ge=0),
    db: Session = Depends(get_db),
    _: User = Depends(get_current_admin),
):
    """Get products with low stock"""
    return ProductService.get_low_stock_products(db, threshold=threshold)
