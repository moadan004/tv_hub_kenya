"""
Tests for product routes
"""
import pytest


def test_list_products_empty(test_client):
    """Test listing products when empty"""
    response = test_client.get("/api/products")
    assert response.status_code == 200
    assert response.json() == []


def test_get_product_not_found(test_client):
    """Test getting non-existent product"""
    response = test_client.get("/api/products/999")
    assert response.status_code == 404
    assert "not found" in response.json()["detail"].lower()


def test_search_products(test_client):
    """Test product search"""
    response = test_client.get("/api/products/search?q=samsung")
    assert response.status_code == 200
    assert response.json() == []
