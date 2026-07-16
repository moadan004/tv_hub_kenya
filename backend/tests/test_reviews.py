"""
Tests for review routes
"""
import pytest


def test_list_reviews_empty(test_client):
    """Test listing reviews when empty"""
    response = test_client.get("/api/reviews")
    assert response.status_code == 200
    assert response.json() == []


def test_get_review_not_found(test_client):
    """Test getting non-existent review"""
    response = test_client.get("/api/reviews/999")
    assert response.status_code == 404
    assert "not found" in response.json()["detail"].lower()
