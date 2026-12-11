"""Django models.

`manage.py migrate --run-syncdb` creates their tables (no migrations folder).
"""

import uuid

from django.db import models


class Organiser(models.Model):
    """An event organiser account (US-001)."""

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    email = models.EmailField(unique=True)
    # Never the plain-text password: only a secure hash (NFR-001), produced by
    # django.contrib.auth.hashers.make_password.
    password_hash = models.CharField(max_length=255)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self) -> str:  # pragma: no cover - debugging aid only
        return self.email


class Session(models.Model):
    """An opaque-token session for a signed-in organiser."""

    token = models.CharField(max_length=64, unique=True)
    organiser = models.ForeignKey(Organiser, on_delete=models.CASCADE, related_name="sessions")
    created_at = models.DateTimeField(auto_now_add=True)
