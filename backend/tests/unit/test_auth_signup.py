"""Unit tests for POST /api/auth/signup (US-001)."""

import secrets

import pytest
from rest_framework.test import APIRequestFactory

from app.api.api import api_auth_signup
from app.models import Organiser, Session


def _signup(email: str, pw: str):
    factory = APIRequestFactory()
    request = factory.post("/api/auth/signup", {"email": email, "password": pw}, format="json")
    return api_auth_signup(request)


@pytest.mark.django_db
def test_ac001_creates_account_hashes_password_and_signs_in():
    pw = secrets.token_urlsafe(12) + "A1"
    response = _signup("new.organiser@example.com", pw)

    assert response.status_code == 200
    assert response.data["email"] == "new.organiser@example.com"
    assert response.data["organiser_id"]
    assert response.data["session_token"]

    organiser = Organiser.objects.get(email="new.organiser@example.com")
    # The plain-text password is never stored (NFR-001): only a hash, distinct from it.
    assert organiser.password_hash != pw
    assert organiser.password_hash.startswith("pbkdf2_") or organiser.password_hash.startswith(
        "argon2"
    )

    assert Session.objects.filter(
        token=response.data["session_token"], organiser=organiser
    ).exists()


@pytest.mark.django_db
def test_ac002_rejects_a_duplicate_email():
    pw = secrets.token_urlsafe(12) + "A1"
    Organiser.objects.create(email="duplicate@example.com", password_hash="irrelevant-hash")

    response = _signup("duplicate@example.com", pw)

    assert response.status_code == 409
    assert response.data["code"] == "email_already_registered"
    assert Organiser.objects.filter(email="duplicate@example.com").count() == 1


@pytest.mark.django_db
def test_ac003_rejects_invalid_email_format():
    pw = secrets.token_urlsafe(12) + "A1"
    response = _signup("not-an-email", pw)

    assert response.status_code == 400
    assert response.data["code"] == "validation_error"
    fields = {fe["field"] for fe in response.data["field_errors"]}
    assert "email" in fields
    assert not Organiser.objects.filter(email="not-an-email").exists()


@pytest.mark.django_db
def test_ac003_rejects_a_weak_password():
    response = _signup("weakpass@example.com", "123")

    assert response.status_code == 400
    assert response.data["code"] == "validation_error"
    fields = {fe["field"] for fe in response.data["field_errors"]}
    assert "password" in fields
    assert not Organiser.objects.filter(email="weakpass@example.com").exists()
