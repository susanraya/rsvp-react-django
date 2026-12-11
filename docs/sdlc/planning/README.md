# Planning

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start narrative -->
### EPIC-001 · approved · source: planning:EPIC-001

Organisers sign up and sign in with email and password; sessions expire and sign-out ends them; no social login or SSO.

Epic goal: event organisers sign up and sign in with email and password. Passwords are stored hashed, sessions expire, and signing out ends the session. No social login or SSO is supported. Story keys: US-001, US-002, US-003, US-004.

**Related:** US-001, US-002, US-003, US-004

### EPIC-002 · approved · source: planning:EPIC-002

Organisers create events with name, date, place and max guests, then edit details, and cancel or delete events.

Epic goal: covers the CRUD screens for events owned by the signed-in organiser. Story keys: US-005, US-006, US-007.

**Related:** US-005, US-006, US-007

### EPIC-003 · approved · source: planning:EPIC-003

A dashboard where an organiser sees only their own events with a live guest count per event, and manages each event's guest list.

Epic goal: organiser views each event's guest list and manages it by removing or manually adding guests. Story keys: US-008, US-009, US-010, US-011.

**Related:** US-008, US-009, US-010, US-011

### EPIC-004 · approved · source: planning:EPIC-004

Guests access an event through its public link without logging in and RSVP with name and email.

Epic goal: the server enforces capacity and refuses duplicate RSVPs for the same email on the same event. Story keys: US-012, US-013, US-014.

**Related:** US-012, US-013, US-014

### EPIC-005 · approved · source: planning:EPIC-005

A guest manages their own RSVP via a unique tokenised link in their confirmation email, since they are not logged in.

Epic goal: guests can edit their details or cancel, and cancelling frees a slot. Story keys: US-015, US-016.

**Related:** US-015, US-016

### EPIC-006 · approved · source: planning:EPIC-006

A guest receives a confirmation email after a successful RSVP, sent through a third-party email provider requiring an API key credential.

Epic goal: organisers are not emailed per RSVP, they monitor the in-app list/count; guests may receive an email when they cancel or edit. Story keys: US-017, US-018.

**Related:** US-017, US-018

### EPIC-007 · approved · source: planning:EPIC-007

Responsive web app backed by a relational database with REST APIs; all data persisted server-side, plus data privacy handling, free-product nature, and setup documentation.

Epic goal: covers basic project structure, data privacy handling, the free/no-payment nature of the product, and basic setup documentation. Story keys: US-019, US-020, US-021, US-022 (US-019 also has unestimated subtasks US-019-T1 through US-019-T4 for Django/DRF+Postgres scaffolding, schema migrations, React SPA shell, and baseline AWS hosting).

**Related:** US-019, US-020, US-021, US-022

### SPRINT-001 · approved · source: planning:Sprint 1 - Foundation & Auth

Sprint 1 stands up the Django/Postgres/React skeleton and delivers organiser sign-up, sign-in, sign-out/session expiry, and cross-cutting access control.

Plan v1, approved. Capacity: 20 points. Goal (verbatim): 'Stand up the Django/Postgres/React skeleton and deliver organiser sign-up, sign-in, sign-out/session-expiry, and cross-cutting access control.' Items: EPIC-001 (unassigned role), US-001 (3pts, backend-agent), US-002 (3pts, backend-agent), US-003 (3pts, backend-agent), US-004 (3pts, security-agent). The US-019 platform subtasks (US-019-T1 scaffold Django 5.1+DRF+PostgreSQL 16, US-019-T2 schema migrations, US-019-T3 React 19 SPA shell, US-019-T4 baseline AWS hosting) match this sprint's foundational goal and are included here by inference; the input's flat item list does not explicitly tag them to Sprint 1.

**Related:** EPIC-001, US-001, US-002, US-003, US-004, US-019, US-019-T1, US-019-T2, US-019-T3, US-019-T4

### SPRINT-002 · approved · source: planning:Sprint 2 - Events & Guest Management

Sprint 2 delivers event CRUD (create, edit, cancel/delete) plus the organiser dashboard and guest-list management (view, remove, manually add).

Plan v1, approved. Capacity: 20 points. Goal (verbatim): 'Organisers can create, edit, and cancel/delete events, see a live dashboard, and manage guest lists (view, remove, manually add).' Items: EPIC-002 (unassigned role), US-005 (3pts, backend-agent), US-006 (3pts, backend-agent), US-007 (2pts, backend-agent), EPIC-003 (unassigned role), US-008 (3pts, frontend-agent), US-009 (3pts, frontend-agent), US-010 (2pts, backend-agent), US-011 (3pts, backend-agent).

**Related:** EPIC-002, US-005, US-006, US-007, EPIC-003, US-008, US-009, US-010, US-011

### SPRINT-003 · approved · source: planning:Sprint 3 - Public RSVP & Confirmation

Sprint 3 delivers the public RSVP flow with server-enforced capacity and duplicate-email rules, the RSVP confirmation email, and the guest-data-privacy / free-product rules.

Plan v1, approved. Capacity: 20 points. Goal (verbatim): 'Guests can RSVP via the public link with server-enforced capacity and duplicate-email rules, receive a confirmation email, and guest-data privacy and free-product rules are satisfied.' Explicit items for EPIC-004/US-012/US-013/US-014 are listed with points and roles (EPIC-004 unassigned; US-012 5pts frontend-agent; US-013 3pts backend-agent; US-014 2pts backend-agent). US-017 (RSVP confirmation email, 5pts, integration-agent), US-020 (guest data used only for RSVP, 2pts, security-agent) and US-021 (free product, 1pt, backend-agent) match this sprint's stated goal and are included here by inference; the input's flat item list does not explicitly tag them to Sprint 3.

**Related:** EPIC-004, US-012, US-013, US-014, US-017, US-020, US-021

### SPRINT-004 · approved · source: planning:Sprint 4 - Guest Self-Service & Docs

Sprint 4 delivers guest self-service cancel/edit via tokenised link with optional confirmation emails, and ships setup documentation.

Plan v1, approved. Capacity: 20 points. Goal (verbatim): 'Guests can cancel or edit their RSVP via their tokenised link with optional confirmation emails, and the project ships with setup documentation.' Explicit items for EPIC-005/US-015/US-016 are listed with points and roles (EPIC-005 unassigned; US-015 3pts backend-agent; US-016 3pts backend-agent). US-018 (cancel/edit confirmation email, 3pts, integration-agent) and US-022 (basic setup documentation, 3pts, devops-agent) match this sprint's stated goal and are included here by inference; the input's flat item list does not explicitly tag them to Sprint 4.

**Related:** EPIC-005, US-015, US-016, US-018, US-022
<!-- sdlc:auto:end narrative -->
