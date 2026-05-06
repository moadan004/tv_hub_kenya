"""
Tests for authentication routes
"""
import pytest
from fastapi.testclient import TestClient


def test_register_user(test_client):
    """Test user registration"""
    response = test_client.post(
        "/api/auth/register",
        json={
            "email": "test@example.com",
            "password": "testpassword123",
            "full_name": "Test User",
        },
    )
    assert response.status_code == 201
    data = response.json()
    assert data["email"] == "test@example.com"
    assert data["access_token"]
    assert data["token_type"] == "bearer"


def test_register_duplicate_email(test_client):
    """Test registration with duplicate email"""
    # First registration
    test_client.post(
        "/api/auth/register",
        json={
            "email": "test@example.com",
            "password": "testpassword123",
            "full_name": "Test User",
        },
    )
    # Second registration with same email
    response = test_client.post(
        "/api/auth/register",
        json={
            "email": "test@example.com",
            "password": "testpassword123",
            "full_name": "Another User",
        },
    )
    assert response.status_code == 400
    assert "already registered" in response.json()["detail"]


def test_login_user(test_client):
    """Test user login"""
    # Register user first
    test_client.post(
        "/api/auth/register",
        json={
            "email": "test@example.com",
            "password": "testpassword123",
            "full_name": "Test User",
        },
    )
    # Login
    response = test_client.post(
        "/api/auth/login",
        json={
            "email": "test@example.com",
            "password": "testpassword123",
        },
    )
    assert response.status_code == 200
    data = response.json()
    assert data["email"] == "test@example.com"
    assert data["access_token"]


def test_login_invalid_credentials(test_client):
    """Test login with invalid credentials"""
    response = test_client.post(
        "/api/auth/login",
        json={
            "email": "nonexistent@example.com",
            "password": "wrongpassword",
        },
    )
    assert response.status_code == 401
    assert "Invalid email or password" in response.json()["detail"]


def test_login_wrong_password(test_client):
    """Test login with wrong password"""
    # Register user
    test_client.post(
        "/api/auth/register",
        json={
            "email": "test@example.com",
            "password": "testpassword123",
            "full_name": "Test User",
        },
    )
    # Login with wrong password
    response = test_client.post(
        "/api/auth/login",
        json={
            "email": "test@example.com",
            "password": "wrongpassword",
        },
    )
    assert response.status_code == 401
    assert "Invalid email or password" in response.json()["detail"]


def test_verify_token(test_client):
    """Test token verification"""
    # Register and get token
    response = test_client.post(
        "/api/auth/register",
        json={
            "email": "test@example.com",
            "password": "testpassword123",
            "full_name": "Test User",
        },
    )
    token = response.json()["access_token"]

    # Verify token
    response = test_client.post(
        "/api/auth/verify-token",
        json={"token": token},
    )
    assert response.status_code == 200
    assert response.json()["valid"] is True
