<!-- sdlc:auto:start adr -->
# ADR-0002: Use Django 5.1 for Backend

Status: Accepted  
Date: 2026-12-11

## Context and Problem Statement

Which Backend technology does the project use? Decided in architecture v1.

## Considered Options

- Django 5.1
- Express
- Spring Boot

## Decision Outcome

Chosen option: Django 5.1, because Django 5.1 with DRF supplies secure password hashing, validation and the ORM; its transactions over PostgreSQL express the capacity check and the unique-per-event rule cleanly.

## Consequences

Session login is adapted to an opaque Bearer token (DRF token-style, server-stored with expiry) because the SPA and API are different origins where cookies cannot be shared.
<!-- sdlc:auto:end adr -->