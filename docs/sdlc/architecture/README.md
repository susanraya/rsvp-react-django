# Architecture

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start narrative -->
## Overview

### ARCH-001 · approved · source: architecture:summary

Overall system is a React SPA + Django/DRF API + PostgreSQL stack on AWS, with SendGrid for email. Organisers manage their own events; guests RSVP without an account via a public link, with capacity and duplicate-email rules enforced at the database.

Version 1, approved. Components: React 19 SPA frontend, Django 5.1 + DRF backend, PostgreSQL 16 database, SendGrid transactional email, all hosted on AWS. Sign-in uses an opaque Bearer session token (not cookies) because the SPA and API are served from different origins. Confirmation emails carry a tokenised link for guest self-service cancel/edit.

### ARCH-TECH-FRONTEND · approved · source: architecture:technology_decisions:Frontend

Frontend chosen as React 19 over Vue/Svelte.

Rationale: the product is a small, fixed set of screens (sign-in, dashboard, event editor, guest list, public RSVP, tokenised manage pages). React 19 as a Vite SPA renders these responsively and stores the opaque session token for use as an Authorization: Bearer header. Alternatives considered: Vue, Svelte.

### ARCH-TECH-BACKEND · approved · source: architecture:technology_decisions:Backend

Backend chosen as Django 5.1 (with DRF) over Express/Spring Boot.

Rationale: Django 5.1 with DRF supplies secure password hashing, request validation and an ORM; its transactions over PostgreSQL cleanly express the capacity check and the unique-per-event constraint. Alternatives considered: Express, Spring Boot.

### ARCH-TECH-DB · approved · source: architecture:technology_decisions:Database

Database chosen as PostgreSQL 16 over MySQL/SQLite.

Rationale: a partial unique index on (event, email) plus row-locked transactional counting enforce the two correctness rules (no overbooking, no duplicate RSVP email per event) at the database layer so concurrent RSVPs cannot both take the last slot. Alternatives considered: MySQL, SQLite.

### ARCH-TECH-CLOUD · approved · source: architecture:technology_decisions:Cloud

Cloud platform chosen as AWS over Azure/GCP.

Rationale: S3/CloudFront for the SPA, Elastic Beanstalk for the Django API, and RDS for PostgreSQL fit the expected low-hundreds-of-organisers scale within a low-cost tier, with outbound HTTPS to SendGrid. Alternatives considered: Azure, GCP.

### ARCH-COMP-FRONTEND · approved · source: architecture:components:frontend

Organiser & Guest Web App is a React 19 SPA covering all organiser and guest screens.

Responsive screens: organiser sign-up/sign-in, dashboard with live guest counts, event editor, guest-list view, public RSVP page, and tokenised guest cancel/edit pages. Stores the opaque session token client-side and sends it as Authorization: Bearer on every organiser call. Reads the API base URL from VITE_API_BASE_URL.

### ARCH-COMP-BACKEND · approved · source: architecture:components:backend

RSVP API is the Django 5.1 + DRF service handling auth, event/guest management, and public RSVP logic.

Responsibilities: organiser auth and opaque-token sessions; per-organiser event CRUD with ownership checks; guest-list management; public RSVP with transactional capacity and duplicate-email enforcement; tokenised guest cancel/edit; dispatch of confirmation emails designed to survive a provider outage (failures logged, not rolled back).

### ARCH-COMP-DATABASE · approved · source: architecture:components:database

PostgreSQL 16 is the single relational store for organisers, events and guests.

Enforces the unique (event, email) constraint and backs the transactional capacity check so two concurrent RSVPs cannot both take the last slot. All application data is persisted server-side here.

### ARCH-COMP-EMAIL · approved · source: architecture:components:email

SendGrid is the transactional email provider for RSVP confirmations.

Sends RSVP confirmation emails (event details plus the tokenised manage link) and optional cancel/edit notifications via API key (<your-api-key> placeholder at setup), avoiding the need to run a mail server.

### ARCH-CP-RSVP · approved · source: architecture:critical_paths:Public RSVP with capacity and duplicate enforcement

Critical path for a guest submitting an RSVP on the public event page, enforcing capacity and duplicate-email rules atomically.

Flow: guest submits name and email; server validates input; within a single transaction the event row is locked, confirmed guests re-counted, the request rejected if full, the guest inserted relying on the unique (event, email) constraint to block duplicates, a manage token generated, and the confirmation email triggered. Email send failure is logged but does not roll back the RSVP.

### ARCH-CP-LOGIN · approved · source: architecture:critical_paths:Organiser sign-in with opaque token session

Critical path for organiser authentication using a server-side opaque session token instead of cookies.

Flow: organiser submits email and password; on match the server creates a session token with an expiry and returns it in the response body; the SPA stores it and sends it as a Bearer header thereafter. A wrong email/password combination returns one generic error (no field-specific hinting). Sign-out and token expiry both revoke/reject the token server-side.

### ARCH-DATA-MODEL · approved · source: architecture:entities

Four core entities: organiser, session_token, event, and guest.

organiser: id, email, password_hash, created_at. session_token: token, organiser_id, created_at, expires_at, revoked_at. event: id, organiser_id, name, event_date, place, max_guests, public_token, status, created_at. guest: id, event_id, name, email, manage_token, status, source, created_at.

### ARCH-API-AUTH · approved · source: architecture:endpoints:auth

Auth endpoints for organiser signup, login and logout.

POST /api/auth/signup - creates an organiser account, rejects an already-registered email or invalid email/weak password with field errors, signs in on success. POST /api/auth/login - authenticates organiser, returns opaque session token in body, generic error on mismatch. POST /api/auth/logout - revokes the current session token server-side.

### ARCH-API-EVENTS · approved · source: architecture:endpoints:events

Organiser-owned event CRUD endpoints with ownership checks.

GET /api/events - lists only the signed-in organiser's events with confirmed count and max. POST /api/events - creates an event (name, date, place, positive max guests), generates the public link. GET /api/events/{id} - fetches one owned event, refuses another organiser's event. PATCH /api/events/{id} - edits owned event details including max guests; lowering below the confirmed count keeps existing RSVPs but blocks new ones until count falls below. DELETE /api/events/{id} - cancels/deletes an owned event so its public link no longer accepts RSVPs.

### ARCH-API-GUESTS · approved · source: architecture:endpoints:guests

Organiser-facing guest-list management endpoints for an owned event.

GET /api/events/{id}/guests - lists confirmed guests (name, email) and total count for an owned event. POST /api/events/{id}/guests - manually adds a guest when below capacity and email not already present, else returns full or duplicate error. DELETE /api/events/{id}/guests/{guestId} - removes a guest; confirmed count drops and a slot is freed.

### ARCH-API-PUBLIC · approved · source: architecture:endpoints:public

Public, unauthenticated endpoints for the guest-facing event page and RSVP submission.

GET /api/public/events/{public_token} - public event view for guests; returns details or a not-available message for a cancelled/deleted event. POST /api/public/events/{public_token}/rsvp - guest RSVP; enforces capacity and duplicate-email rules transactionally; triggers confirmation email.

### ARCH-API-RSVP-MANAGE · approved · source: architecture:endpoints:rsvp_manage

Tokenised self-service endpoints letting a guest view, edit or cancel their own RSVP without an account.

GET /api/rsvp/{manage_token} - resolves a tokenised guest link to show their RSVP; shows a message if invalid or already cancelled. PATCH /api/rsvp/{manage_token} - guest edits own name/email keeping the slot; refuses an email that duplicates another RSVP for the same event. DELETE /api/rsvp/{manage_token} - guest cancels own RSVP; count drops, slot freed; optional cancel email sent.

### ARCH-DEPLOY · approved · source: architecture:deployment_nodes

Deployment topology spans S3/CloudFront, Elastic Beanstalk, RDS, and the SendGrid SaaS API, all on AWS.

Web SPA: React static build on S3 + CloudFront (static assets). API Server: Django 5.1 + DRF via Gunicorn on AWS Elastic Beanstalk (EC2), Python 3.12. Database: Amazon RDS for PostgreSQL 16. Email Provider: SendGrid API (SaaS), called over outbound HTTPS.
<!-- sdlc:auto:end narrative -->

<!-- sdlc:auto:start building-blocks -->
## Building Block View

| ID | Name | Technology | Responsibility | Depends on |
|---|---|---|---|---|
| frontend | Organiser & Guest Web App (SPA) | React 19 | Responsive React screens: organiser sign-up/sign-in, dashboard with live counts, event editor, guest-list view, public RSVP page, and tokenised guest cancel/edit pages. Stores the opaque session token and sends it as Authorization: Bearer on every organiser call. Reads the API base URL from VITE_API_BASE_URL. | backend |
| backend | RSVP API | Django 5.1 | Django 5.1 + DRF REST API: organiser auth and opaque-token sessions, per-organiser event CRUD with ownership checks, guest-list management, public RSVP with transactional capacity and duplicate-email enforcement, tokenised guest cancel/edit, and dispatch of confirmation emails that survive a provider outage. | database, email |
| database | Relational Store | PostgreSQL 16 | Stores organisers, events and guests. Enforces the unique (event, email) constraint and backs the transactional capacity check so two concurrent RSVPs cannot both take the last slot. Persists all data server-side. | — |
| email | Transactional Email Provider | SendGrid | Sends RSVP confirmation emails (with event details and the tokenised manage link) and optional cancel/edit notifications via API key, without running a mail server. | — |

```mermaid
graph TD
  c_frontend["Organiser & Guest Web App (SPA)"]
  c_backend["RSVP API"]
  c_database["Relational Store"]
  c_email["Transactional Email Provider"]
  c_frontend --> c_backend
  c_backend --> c_database
  c_backend --> c_email
```
<!-- sdlc:auto:end building-blocks -->

<!-- sdlc:auto:start runtime -->
## Runtime View

### Public RSVP with capacity and duplicate enforcement

A guest submits name and email on an event's public page. The server validates input, then in a single transaction locks the event row, re-counts confirmed guests, rejects if full, inserts the guest relying on the unique (event, email) constraint to block duplicates, generates a manage token, and triggers the confirmation email. Email failure is logged and does not roll back the RSVP.

- **Components:** frontend, backend, database, email
- **Modules:** rsvp.views, rsvp.services.capacity, rsvp.models, emails.send
- **Key functions:** create_rsvp(event_token, name, email), check_capacity_and_insert(event_id, name, email), send_confirmation_email(guest_id)

```mermaid
sequenceDiagram
  participant G as Guest SPA
  participant A as RSVP API
  participant D as PostgreSQL
  participant E as SendGrid
  G->>A: POST /api/public/events/{token}/rsvp
  A->>D: BEGIN - lock event row
  A->>D: count confirmed guests
  alt event full or cancelled
    A-->>G: 409 event is full or unavailable
  else slot free
    A->>D: INSERT guest - unique(event,email)
    alt duplicate email
      A-->>G: 409 email already RSVPed
    else inserted
      A->>D: COMMIT
      A->>E: send confirmation with manage link
      alt email fails
        A->>A: log failure - RSVP kept
      end
      A-->>G: 201 confirmed
    end
  end
```

### Organiser sign-in with opaque token session

Organiser submits email and password. On match the server creates a server-side session token with an expiry, returns it in the body, and the SPA stores it and sends it as a Bearer header thereafter. A wrong combination returns one generic error. Sign-out and expiry revoke/reject the token.

- **Components:** frontend, backend, database
- **Modules:** accounts.views, accounts.auth, accounts.models
- **Key functions:** login(email, password), issue_session_token(organiser_id), revoke_session_token(token)

```mermaid
sequenceDiagram
  participant O as Organiser SPA
  participant A as RSVP API
  participant D as PostgreSQL
  O->>A: POST /api/auth/login (email, password)
  A->>D: fetch organiser by email
  alt no match
    A-->>O: 401 generic invalid credentials
  else password hash verifies
    A->>D: INSERT session token with expires_at
    A-->>O: 200 token in body
    O->>O: store token, send Bearer on calls
  end
```
<!-- sdlc:auto:end runtime -->

<!-- sdlc:auto:start deployment-view -->
## Deployment View

| Name | Service | Runtime | Scaling | Environment |
|---|---|---|---|---|
| Web SPA | React static build on S3 + CloudFront | Static assets | CDN-served, single bucket | dev |
| API Server | Django 5.1 + DRF via Gunicorn on AWS Elastic Beanstalk (EC2) | Python 3.12 | Single small instance, vertical headroom for low hundreds of organisers | dev |
| Database | Amazon RDS for PostgreSQL 16 | PostgreSQL 16 | Single db.t-class instance, encryption at rest enabled | dev |
| Email Provider | SendGrid API | SaaS | Managed by provider | dev |

| Source | Target | Protocol |
|---|---|---|
| Web SPA | API Server | HTTPS |
| API Server | Database | TLS/PostgreSQL |
| API Server | Email Provider | HTTPS |

```mermaid
graph LR
  n_Web_SPA["Web SPA<br/>React static build on S3 + CloudFront"]
  n_API_Server["API Server<br/>Django 5.1 + DRF via Gunicorn on AWS Elastic Beanstalk (EC2)"]
  n_Database["Database<br/>Amazon RDS for PostgreSQL 16"]
  n_Email_Provider["Email Provider<br/>SendGrid API"]
  n_Web_SPA -->|"HTTPS"| n_API_Server
  n_API_Server -->|"TLS/PostgreSQL"| n_Database
  n_API_Server -->|"HTTPS"| n_Email_Provider
```
<!-- sdlc:auto:end deployment-view -->

<!-- sdlc:auto:start decisions -->
## Architecture Decisions

| Layer | Choice | ADR |
|---|---|---|
| Frontend | React 19 | [ADR-0001](adr/frontend.md) |
| Backend | Django 5.1 | [ADR-0002](adr/backend.md) |
| Database | PostgreSQL 16 | [ADR-0003](adr/database.md) |
| Cloud | AWS | [ADR-0004](adr/cloud.md) |
<!-- sdlc:auto:end decisions -->

<!-- sdlc:auto:start links -->
## Related Documents

- [Data Model](data-model.md)
- [API Specification](api/openapi.yaml)
- [Architecture Decision Records](adr/README.md)
<!-- sdlc:auto:end links -->
