<!-- sdlc:auto:start adr -->
# ADR-0001: Use React 19 for Frontend

Status: Accepted  
Date: 2026-12-11

## Context and Problem Statement

Which Frontend technology does the project use? Decided in architecture v1.

## Considered Options

- React 19
- Vue
- Svelte

## Decision Outcome

Chosen option: React 19, because The product is a small set of screens (sign-in, dashboard, event editor, guest list, public RSVP and tokenised manage pages); React 19 as a Vite SPA renders them responsively and stores the opaque session token to send as a Bearer header.

## Consequences

A SPA needs explicit CORS and token handling against the separate API origin, which this design specifies rather than relying on cookies.
<!-- sdlc:auto:end adr -->