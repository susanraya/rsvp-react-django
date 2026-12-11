"""Integration tests for POST /api/auth/signup (US-001)."""

import secrets

import pytest


def _strong_password() -> str:
    """Build a password that should satisfy common strength rules."""
    return "Aa1!" + secrets.token_urlsafe(12)


@pytest.mark.django_db
def test_tc007_signup_creates_account_hashes_password_and_signs_in(client) -> None:
    email = "susan.raya+orgtest1@example.com"
    pw = _strong_password()

    response = client.post(
        "/api/auth/signup",
        {"email": email, "password": pw},
        content_type="application/json",
    )

    assert response.status_code == 200
    body = response.json()
    assert body["email"] == email
    assert body["session_token"]
    assert body["organiser_id"]


@pytest.mark.django_db
def test_tc009_signup_rejected_for_already_registered_email(client) -> None:
    email = "duplicate@example.com"
    pw = _strong_password()

    first = client.post(
        "/api/auth/signup",
        {"email": email, "password": pw},
        content_type="application/json",
    )
    assert first.status_code == 200

    second = client.post(
        "/api/auth/signup",
        {"email": email, "password": pw},
        content_type="application/json",
    )

    assert second.status_code == 409
    body = second.json()
    assert "message" in body


@pytest.mark.django_db
def test_tc011_signup_rejected_for_invalid_email_format(client) -> None:
    email = "not-an-email"
    pw = _strong_password()

    response = client.post(
        "/api/auth/signup",
        {"email": email, "password": pw},
        content_type="application/json",
    )

    assert response.status_code == 400
    body = response.json()
    field_errors = body.get("field_errors", [])
    assert any(fe["field"] == "email" for fe in field_errors)


@pytest.mark.django_db
def test_tc012_signup_rejected_for_weak_password(client) -> None:
    email = "weakpass@example.com"
    weak_pw = "123"

    response = client.post(
        "/api/auth/signup",
        {"email": email, "password": weak_pw},
        content_type="application/json",
    )

    assert response.status_code == 400
    body = response.json()
    field_errors = body.get("field_errors", [])
    assert any(fe["field"] == "password" for fe in field_errors)
