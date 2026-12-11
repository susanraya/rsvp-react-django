# Sprint Plan

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start sprints -->
## Sprint 1: Sprint 1 - Foundation & Auth

Stand up the Django/Postgres/React skeleton and deliver organiser sign-up, sign-in, sign-out/session-expiry, and cross-cutting access control.

Capacity: 20 points · Committed: 17

| Key | Type | Title | Points | Role | Depends on |
|---|---|---|---|---|---|
| US-001 | Story | Organiser sign-up | 3 | backend-agent | US-019 |
| US-002 | Story | Organiser sign-in | 3 | backend-agent | US-001 |
| US-003 | Story | Organiser sign-out and session expiry | 3 | backend-agent | US-002 |
| US-004 | Story | Access control for organiser-only functions | 3 | security-agent | US-002 |
| US-019 | Story | Server-side persistence via REST API and relational database | 5 | devops-agent | — |
| ↳ US-019-T1 | Task | Scaffold Django 5.1 + DRF project with PostgreSQL 16 connection | — | backend-agent | — |
| ↳ US-019-T2 | Task | Define initial organiser/event/guest schema migrations | — | backend-agent | — |
| ↳ US-019-T3 | Task | Scaffold React 19 SPA with responsive layout shell | — | frontend-agent | — |
| ↳ US-019-T4 | Task | Provision baseline AWS hosting environment | — | devops-agent | — |

## Sprint 2: Sprint 2 - Events & Guest Management

Organisers can create, edit, and cancel/delete events, see a live dashboard, and manage guest lists (view, remove, manually add).

Capacity: 20 points · Committed: 19

| Key | Type | Title | Points | Role | Depends on |
|---|---|---|---|---|---|
| US-005 | Story | Create an event | 3 | backend-agent | US-004 |
| US-006 | Story | Edit event details | 3 | backend-agent | US-005 |
| US-007 | Story | Cancel or delete an event | 2 | backend-agent | US-005 |
| US-008 | Story | View my events with live counts | 3 | frontend-agent | US-005, US-004 |
| US-009 | Story | View an event's guest list | 3 | frontend-agent | US-005 |
| US-010 | Story | Remove a guest | 2 | backend-agent | US-009 |
| US-011 | Story | Manually add a guest | 3 | backend-agent | US-009 |

## Sprint 3: Sprint 3 - Public RSVP & Confirmation

Guests can RSVP via the public link with server-enforced capacity and duplicate-email rules, receive a confirmation email, and guest-data privacy and free-product rules are satisfied.

Capacity: 20 points · Committed: 18

| Key | Type | Title | Points | Role | Depends on |
|---|---|---|---|---|---|
| US-012 | Story | RSVP via public link | 5 | frontend-agent | US-005 |
| US-013 | Story | Capacity enforcement | 3 | backend-agent | US-012 |
| US-014 | Story | Duplicate RSVP prevention | 2 | backend-agent | US-012 |
| US-017 | Story | RSVP confirmation email | 5 | integration-agent | US-012 |
| US-020 | Story | Guest data used only for RSVP | 2 | security-agent | US-010, US-014 |
| US-021 | Story | Free product with no payments | 1 | backend-agent | — |

## Sprint 4: Sprint 4 - Guest Self-Service & Docs

Guests can cancel or edit their RSVP via their tokenised link with optional confirmation emails, and the project ships with setup documentation.

Capacity: 20 points · Committed: 12

| Key | Type | Title | Points | Role | Depends on |
|---|---|---|---|---|---|
| US-015 | Story | Cancel my RSVP via tokenised link | 3 | backend-agent | US-012 |
| US-016 | Story | Edit my RSVP via tokenised link | 3 | backend-agent | US-012 |
| US-018 | Story | Cancel/edit confirmation email | 3 | integration-agent | US-015, US-016, US-017 |
| US-022 | Story | Basic setup documentation | 3 | devops-agent | US-019, US-001, US-005, US-012, US-017 |

## Unscheduled

_Nothing unscheduled._
<!-- sdlc:auto:end sprints -->
