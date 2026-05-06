from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.orm import Session
from sqlalchemy import func
from app.db.database import get_db
from app.models import Review, TV, User
from app.schemas.auth_schemas import ReviewCreate, ReviewRead
from app.core.deps import get_current_user

router = APIRouter()


@router.post("", response_model=ReviewRead, status_code=201)
def create_review(
    review: ReviewCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    """Create a new review for a TV"""
    tv = db.query(TV).filter(TV.id == review.tv_id).first()
    if not tv:
        raise HTTPException(status_code=404, detail="TV not found")

    existing_review = db.query(Review).filter(
        (Review.tv_id == review.tv_id) & (Review.user_id == current_user.id)
    ).first()
    if existing_review:
        raise HTTPException(status_code=400, detail="You have already reviewed this product")

    db_review = Review(
        tv_id=review.tv_id,
        user_id=current_user.id,
        rating=review.rating,
        title=review.title,
        comment=review.comment,
    )
    db.add(db_review)
    db.commit()
    db.refresh(db_review)
    return db_review


@router.get("", response_model=list[ReviewRead])
def list_reviews(
    tv_id: int = Query(None, gt=0),
    user_id: int = Query(None, gt=0),
    min_rating: int = Query(1, ge=1, le=5),
    skip: int = Query(0, ge=0),
    limit: int = Query(100, ge=1, le=1000),
    db: Session = Depends(get_db),
):
    """Get reviews with optional filters"""
    query = db.query(Review)
    if tv_id:
        query = query.filter(Review.tv_id == tv_id)
    if user_id:
        query = query.filter(Review.user_id == user_id)
    if min_rating:
        query = query.filter(Review.rating >= min_rating)
    return query.offset(skip).limit(limit).all()


@router.get("/{review_id}", response_model=ReviewRead)
def get_review(review_id: int, db: Session = Depends(get_db)):
    """Get a specific review"""
    review = db.query(Review).filter(Review.id == review_id).first()
    if not review:
        raise HTTPException(status_code=404, detail="Review not found")
    return review


@router.delete("/{review_id}", status_code=204)
def delete_review(
    review_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    """Delete a review (only by author or admin)"""
    review = db.query(Review).filter(Review.id == review_id).first()
    if not review:
        raise HTTPException(status_code=404, detail="Review not found")
    if review.user_id != current_user.id and not current_user.is_admin:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Not authorized")
    db.delete(review)
    db.commit()
    return None


@router.post("/{review_id}/helpful")
def mark_helpful(review_id: int, db: Session = Depends(get_db)):
    """Mark review as helpful"""
    review = db.query(Review).filter(Review.id == review_id).first()
    if not review:
        raise HTTPException(status_code=404, detail="Review not found")
    review.helpful_count += 1
    db.commit()
    return {"message": "Review marked as helpful", "helpful_count": review.helpful_count}


@router.get("/tv/{tv_id}/stats")
def get_tv_review_stats(tv_id: int, db: Session = Depends(get_db)):
    """Get review statistics for a TV"""
    tv = db.query(TV).filter(TV.id == tv_id).first()
    if not tv:
        raise HTTPException(status_code=404, detail="TV not found")

    reviews = db.query(Review).filter(Review.tv_id == tv_id).all()
    if not reviews:
        return {"tv_id": tv_id, "total_reviews": 0, "average_rating": 0, "rating_distribution": {}}

    ratings = [r.rating for r in reviews]
    avg_rating = sum(ratings) / len(ratings)
    rating_dist = {rating: len([r for r in ratings if r == rating]) for rating in range(1, 6)}

    return {
        "tv_id": tv_id,
        "total_reviews": len(reviews),
        "average_rating": round(avg_rating, 2),
        "rating_distribution": rating_dist,
    }
