# Planning

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start narrative -->
### EPIC-001 · approved · source: planning:EPIC-001

Organisers sign up and sign in with email and password. Passwords are stored hashed, sessions expire, and signing out ends the session; no social login or SSO is supported.

Covers organiser account creation and authentication lifecycle, including session expiry and sign-out, and access control so organisers only reach their own organiser-only functions.

**Related:** US-001, US-002, US-003, US-004

### EPIC-002 · approved · source: planning:EPIC-002

Organisers create events with name, date, place and max guests, then edit details, and cancel or delete events.

Covers the CRUD screens for events owned by the signed-in organiser.

**Related:** US-005, US-006, US-007

### EPIC-003 · approved · source: planning:EPIC-003

A dashboard where an organiser sees only their own events with a live guest count per event, views each event's guest list, and manages it by removing or manually adding guests.

Covers the dashboard view and guest-list management screens for the signed-in organiser's own events.

**Related:** US-008, US-009, US-010, US-011

### EPIC-004 · approved · source: planning:EPIC-004

Guests access an event through its public link without logging in and RSVP with name and email. The server enforces capacity and refuses duplicate RSVPs for the same email on the same event.

Covers the public, unauthenticated RSVP submission flow and its server-side enforcement rules.

**Related:** US-012, US-013, US-014

### EPIC-005 · approved · source: planning:EPIC-005

After RSVPing, a guest manages their own response via a unique tokenised link in their confirmation email, since they are not logged in. They can edit their details or cancel, and cancelling frees a slot.

Covers guest self-service cancel and edit via tokenised link, with duplicate-email protection on edit.

**Related:** US-015, US-016

### EPIC-006 · approved · source: planning:EPIC-006

A guest receives a confirmation email after a successful RSVP, sent through a third-party email provider requiring an API key credential. Organisers are not emailed per RSVP; they monitor the in-app list/count.

Covers RSVP confirmation emails and optional cancel/edit confirmation emails, plus the assumption that organisers are not notified per RSVP change.

**Related:** US-017, US-018

### EPIC-007 · approved · source: planning:EPIC-007

Responsive web app backed by a relational database with REST APIs; all data persisted server-side. Covers basic project structure, data privacy handling, the free/no-payment nature of the product, and basic setup documentation.

Covers server-side persistence via REST API and relational database, guest data privacy limits, the free-to-use product stance, and basic setup documentation for developers/operators.

**Related:** US-019, US-020, US-021, US-022
<!-- sdlc:auto:end narrative -->
