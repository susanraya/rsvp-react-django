<!-- sdlc:auto:start adr -->
# ADR-0003: Use PostgreSQL 16 for Database

Status: Accepted  
Date: 2026-12-11

## Context and Problem Statement

Which Database technology does the project use? Decided in architecture v1.

## Considered Options

- PostgreSQL 16
- MySQL
- SQLite

## Decision Outcome

Chosen option: PostgreSQL 16, because A partial unique index on (event, email) and row-locked transactional counting enforce the two correctness rules at the database so concurrent RSVPs cannot both take the last slot.

## Consequences

Requires a managed RDS instance rather than a file database, which is justified by the correctness guarantees and server-side persistence.
<!-- sdlc:auto:end adr -->