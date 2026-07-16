"""
Tests for order routes
"""
import pytest


def test_list_orders_empty(test_client):
    """Test listing orders when empty"""
    response = test_client.get("/api/orders")
    assert response.status_code == 200
    assert response.json() == []


def test_get_order_not_found(test_client):
    """Test getting non-existent order"""
    response = test_client.get("/api/orders/999")
    assert response.status_code == 404
    assert "not found" in response.json()["detail"].lower()
