# Product Requirements

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start narrative -->
## Summary

### REQ-TECH-STACK · approved · source: requirements:technology_stack

Approved stack: Django 5.1 backend, PostgreSQL 16 database, React 19 frontend, hosted on AWS. Chosen to lean on built-in Django/Postgres mechanisms for auth and capacity/duplicate enforcement at low cost for a small-scale app.

- Backend: Django 5.1 — ships email/password auth with secure password hashing, session login for organisers, and a ready-made admin for manual guest add/remove. Capacity and duplicate-email rules expressed via a DB uniqueness constraint and a transaction.
- Database: PostgreSQL 16 — unique constraint on (event, email) plus transactional capacity checks prevent two simultaneous RSVPs from both taking the last slot; relational model fits organisers/events/guests.
- Frontend: React 19 — covers sign-in, dashboard, event editor, guest-list view with live count, and public RSVP/cancel pages; platform default, lowest-risk choice for an app this size.
- Cloud: AWS — single modest setup (Postgres + outbound email) fits a low-cost tier, comfortably covers low-hundreds-of-organisers scale, only hosting option offered.

### REQ-SERVICES · approved · source: requirements:services

One approved external runtime service: SendGrid for transactional email, configured via the SENDGRID_API_KEY environment variable.

Email: SendGrid (SaaS, env var SENDGRID_API_KEY). Delivers RSVP confirmation emails (including the guest's tokenised cancel/edit link) and optional cancel/edit confirmation emails, via API key, without the project running its own mail server. API keys needed by the app: SENDGRID_API_KEY.

### REQ-SCOPE · approved · source: requirements:scope

Lightweight delivery scope, requirements version 1, approved. Scope covers authentication, basic project structure, dashboard, CRUD screens, REST APIs, database integration and basic documentation.

In-scope capabilities: Authentication, Basic Project Structure, Dashboard, CRUD Screens, REST APIs, Database Integration, Basic Documentation. The input did not provide an explicit out-of-scope list; none is recorded here to avoid fabrication.

### REQ-FEAT-AUTH · approved · source: requirements:Sign-in & accounts

Organiser account lifecycle: sign-up, sign-in, sign-out/session expiry, and access control restricting organisers to their own data.

- Organiser sign-up: account created only if email not already registered and email format/password strength valid; otherwise field-level errors shown; success signs the organiser in.
- Organiser sign-in: correct email/password signs the organiser into their dashboard with an active session; a wrong combination is rejected with a single generic message.
- Sign-out and session end: sign-out ends the session, requiring re-sign-in for organiser-only pages; an idle session past its lifetime is rejected on next request, prompting sign-in.
- Organiser-only access: only signed-in organisers reach dashboard/event-management pages and APIs (others redirected to sign-in); an organiser can only view/change their own events, never another's.

### REQ-FEAT-EVENTS · approved · source: requirements:Events

Organisers create, edit, and cancel/delete their own events, which generates and controls the public RSVP link's availability.

- Create an event: name, date, place and positive whole-number max guests; on success saved to the organiser's account with a unique public RSVP link generated; missing/invalid fields rejected with field-level feedback.
- Edit event details: owner can change name, date, place, max guests; updates reflected on event and public page; if new max is below current confirmed count, existing RSVPs kept but no new ones accepted until count falls below new max.
- Cancel or delete an event: owner can cancel/delete, removing it from the active list so its public link stops accepting RSVPs; a guest opening a cancelled/deleted event's link is told it is no longer available.

### REQ-FEAT-DASHBOARD · approved · source: requirements:Dashboard & guest list

Dashboard shows only the signed-in organiser's events with live guest counts; organiser can view, remove, and manually add guests per event.

- Dashboard with live counts: lists only the signed-in organiser's events, each showing current confirmed count vs max; count reflects latest state on view/refresh after RSVP or cancellation.
- View guest list: owner can open an event's guest list to see each confirmed guest's name/email and total confirmed count.
- Remove a guest: owner can delete a guest from the list; confirmed count drops by one and a slot is freed.
- Manually add a guest: owner can add a guest by name/email when event is below max and email not already listed; if full or duplicate email, guest not added and organiser is told why.

### REQ-FEAT-PUBLIC-RSVP · approved · source: requirements:Public RSVP

Guests RSVP via a public link without logging in; the server enforces capacity limits and refuses duplicate RSVPs per event.

- RSVP via public link: guest submits valid name and email without login; success records RSVP, increases confirmed count by one, and shows on-screen confirmation; missing name or invalid email rejected with field-level feedback.
- Capacity enforcement: server refuses RSVPs once an event is at max guests, telling the guest it is full; a freed slot (via cancellation/removal) allows a new RSVP.
- Duplicate RSVP prevention: server refuses a second RSVP from an email already confirmed for that event, leaving count unchanged; the same email may still RSVP to other events.

### REQ-FEAT-GUEST-SELFSERVICE · approved · source: requirements:Guest self-service

Guests manage their own RSVP (cancel or edit) via a unique tokenised link, without logging in.

- Cancel RSVP via link: guest cancels using their unique tokenised link; RSVP removed, confirmed count drops by one, slot freed; invalid or already-cancelled link shows a not-found/no-longer-active message with no change made.
- Edit RSVP via link: guest edits their own name/email via their unique link, keeping their slot; if the new email already has an RSVP for the same event, the change is refused as a duplicate and original details are kept.

### REQ-FEAT-EMAILS · approved · source: requirements:Emails

Guests receive a confirmation email after RSVP, and optionally after cancel/edit; organisers are not emailed for manual guest changes.

- RSVP confirmation email: sent after successful RSVP, with event details and the guest's unique cancel/edit link.
- Cancel or edit confirmation email: when a guest cancels or edits via their tokenised link, a confirmation email of the change may be sent; organisers are not emailed when they remove or manually add a guest.

### REQ-FEAT-PLATFORM-DOCS · approved · source: requirements:Platform & documentation

Data is persisted server-side via the REST API, the app is free to use with no paid tier, and setup documentation must use placeholder credentials only.

- Server-side data storage: events and RSVPs submitted through the REST API are stored in the relational database and remain available after the session ends or browser closes.
- Free to use: all features available at no cost; no payment, billing or paid-tier step presented to organisers.
- Setup documentation: explains how to configure the database connection and email provider API key using placeholders such as <database-connection-string> and <email-provider-api-key>, with no real credentials shown; following it, a developer can run the app locally, create an organiser account, create an event, and submit a test RSVP.

### NFR-001 · approved · source: requirements:NFR-001

[security] Organiser passwords are never stored in plain text, only as a secure hash, so database access alone cannot reveal them.

Passwords stored only as secure hashes; even someone with database access cannot read them.

### NFR-002 · approved · source: requirements:NFR-002

[security] Organiser sessions end on sign-out and expire after being idle beyond the configured lifetime.

An organiser's session ends when they sign out and is rejected after being idle beyond the configured session lifetime, preventing use of an unattended browser to reach organiser-only pages or APIs.

### NFR-003 · approved · source: requirements:NFR-003

[security] Each organiser can only access their own events and guest lists; unauthenticated requests are redirected to sign in.

Only signed-in organisers can reach organiser pages and APIs; each organiser can view or change only their own events and guest lists; attempts to open another organiser's event are refused and unauthenticated requests redirected to sign in.

### NFR-004 · approved · source: requirements:NFR-004

[security] Sign-in failures show a single generic error that does not reveal whether the email is registered.

A failed sign-in shows one generic error message that does not reveal whether the submitted email is registered.

### NFR-005 · approved · source: requirements:NFR-005

[privacy] Guest name and email are used only to manage their RSVP; once cancelled/removed, their data drops off the active guest list.

A guest's name and email are used only to manage their RSVP; once their RSVP is cancelled or removed, their personal data is no longer counted or shown on the active guest list.

### NFR-006 · approved · source: requirements:NFR-006

[compliance] Accepted risk: no specific regional privacy regulation (e.g. GDPR) is assumed to apply unless specified later; only basic privacy handling is applied.

Only basic privacy handling is applied; no specific regional privacy regulation is assumed to apply unless specified later. Recorded as an accepted risk for human confirmation, not legal advice.

### NFR-007 · approved · source: requirements:NFR-007

[availability] If the email provider is unavailable, the RSVP still stays recorded and the failure is logged for retry/investigation.

If the third-party email provider is unavailable when a confirmation email should be sent, the RSVP still stays recorded and the failure is logged so it can be retried or investigated.

### NFR-008 · approved · source: requirements:NFR-008

[compatibility] Responsive web app that adapts to desktop and mobile screen sizes; no native mobile app is provided.

The web pages adapt their layout and work on both desktop and mobile-sized screens through the browser, with no native mobile app provided.

### NFR-009 · approved · source: requirements:NFR-009

[scalability] Built for small-scale usage: low hundreds of organisers, events of tens of guests each; no high-traffic capacity required.

The app is built for a small scale and does not need high-traffic capacity. Target: low hundreds of organisers, with events of tens of guests each.
<!-- sdlc:auto:end narrative -->

<!-- sdlc:auto:start summary -->
**Requirements version:** v1  
**Delivery scope:** lightweight  
**Approved:** 2026-12-11

**Capabilities in scope:** Authentication, Basic Project Structure, Dashboard, CRUD Screens, REST APIs, Database Integration, Basic Documentation

**Approved technology stack:**

| Layer | Choice | Rationale |
|---|---|---|
| backend | Django | Almost everything distinctive here is 'batteries' Django already ships: email/password auth with securely hashed passwords and session login for organisers, and a ready-made admin for the manual guest-add/remove management you described. Server-enforced rules — blocking RSVPs at capacity and refusing a duplicate email per event — are naturally expressed with a database uniqueness constraint and a transaction, which Django's ORM over PostgreSQL does cleanly. This lets the small build focus on your flow rather than plumbing. |
| cloud | AWS | A small responsive web app with a Postgres database and outbound confirmation emails runs on a single modest AWS setup well within a low-cost tier, with room to grow if organiser numbers climb. It is the only hosting option offered and comfortably fits your low-hundreds-of-organisers scale. |
| database | PostgreSQL | Your two correctness rules — never exceed max guests, never accept the same email twice for one event — are safest enforced by the database itself. PostgreSQL gives you a unique constraint on (event, email) and transactional capacity checks so two guests clicking RSVP at the same instant cannot both slip into the last slot. It stores organisers, events, and guests relationally, which is exactly how your data is shaped. |
| frontend | React | Your product is a handful of straightforward screens: an organiser sign-in and dashboard, an event editor, a guest-list view with a live count, and the public RSVP/cancel pages guests open from an email link. React handles all of this comfortably and is the platform default, so it is the lowest-risk, best-supported path for a tool this size with no deadline pressure. |
<!-- sdlc:auto:end summary -->

<!-- sdlc:auto:start epics -->
## EPIC-001: Organiser Authentication & Account

Event organisers sign up and sign in with email and password. Passwords are stored hashed, sessions expire, and signing out ends the session. No social login or SSO is supported.

### US-001: Organiser sign-up

**Priority:** critical

> As a prospective event organiser, I want to create an account with my email and a password, so that I can log in and manage my own events.

| ID | Given | When | Then |
|---|---|---|---|
| AC-001 | I am on the sign-up page and no account exists for my email | I submit a valid email and a password of acceptable strength | my account is created, my password is stored only as a secure hash (never in plain text), and I am signed in |
| AC-002 | an account already exists for the email I enter | I submit the sign-up form | the account is not created and I am told the email is already registered |
| AC-003 | I enter an invalid email format or a password that does not meet the minimum requirements | I submit the sign-up form | the account is not created and I see which field needs correcting |

### US-002: Organiser sign-in

**Priority:** critical

> As a registered organiser, I want to sign in with my email and password, so that I can access my events.

| ID | Given | When | Then |
|---|---|---|---|
| AC-004 | I have a registered account | I submit my correct email and password | I am signed in and taken to my dashboard with an active session |
| AC-005 | I am on the sign-in page | I submit an email/password combination that does not match a stored account | I am not signed in and I see a generic error that does not reveal whether the email exists |

### US-003: Organiser sign-out and session expiry

**Priority:** high

> As a signed-in organiser, I want my session to end when I sign out or after it expires, so that others cannot use my account from an unattended browser.

| ID | Given | When | Then |
|---|---|---|---|
| AC-006 | I am signed in | I choose to sign out | my session ends and I must sign in again to reach any organiser-only page |
| AC-007 | I am signed in and leave the session idle beyond the configured session lifetime | I next make a request to an organiser-only page or API | the expired session is rejected and I am prompted to sign in again |

### US-004: Access control for organiser-only functions

**Priority:** critical

> As a organiser, I want only authenticated users to reach organiser functions, and each to see only their own data, so that my events and guest lists stay private.

| ID | Given | When | Then |
|---|---|---|---|
| AC-008 | I am not signed in | I attempt to open an organiser dashboard or event-management page or its API | access is denied and I am redirected to sign in |
| AC-009 | I am signed in as organiser A | I attempt to view or modify an event that belongs to organiser B | the request is refused and the event is not shown |

## EPIC-002: Event Creation & Management

Organisers create events with name, date, place and max guests, then edit details, and cancel or delete events. Covers the CRUD screens for events owned by the signed-in organiser.

### US-005: Create an event

**Priority:** critical

> As a signed-in organiser, I want to create an event with name, date, place and maximum number of guests, so that I can share it and collect RSVPs.

| ID | Given | When | Then |
|---|---|---|---|
| AC-010 | I am signed in on the create-event screen | I submit a name, a date, a place and a positive maximum guest count | the event is saved against my account and a unique public RSVP link is generated for it |
| AC-011 | I am on the create-event screen | I submit with a missing required field or a max guests value that is not a positive whole number | the event is not created and I see which field needs correcting |

### US-006: Edit event details

**Priority:** high

> As a organiser who owns an event, I want to edit the event's name, date, place and max guests, so that I can keep the details accurate after creation.

| ID | Given | When | Then |
|---|---|---|---|
| AC-012 | I own an event | I change its details to valid values and save | the updated details are persisted and shown on the event and its public RSVP page |
| AC-013 | my event already has more confirmed guests than a new lower max guests value | I save the reduced capacity | existing RSVPs are kept and no new RSVPs are accepted until the count is below the new maximum |

### US-007: Cancel or delete an event

**Priority:** high

> As a organiser who owns an event, I want to cancel or delete an event, so that I can stop collecting RSVPs when the event is no longer happening.

| ID | Given | When | Then |
|---|---|---|---|
| AC-014 | I own an event | I confirm cancellation/deletion of the event | the event is removed from my active list and its public RSVP link no longer accepts new RSVPs |
| AC-015 | a guest opens the public link of an event that has been cancelled or deleted | the page loads | they are told the event is no longer available and cannot submit an RSVP |

## EPIC-003: Organiser Dashboard & Guest List Management

A dashboard where an organiser sees only their own events with a live guest count per event, views each event's guest list, and manages it by removing or manually adding guests.

### US-008: View my events with live counts

**Priority:** high

> As a signed-in organiser, I want a dashboard listing only my events with the current guest count and capacity for each, so that I can monitor RSVPs at a glance.

| ID | Given | When | Then |
|---|---|---|---|
| AC-016 | I am signed in and own several events | I open my dashboard | I see only my own events, each showing its current confirmed guest count against its max guests |
| AC-017 | a guest RSVPs or cancels for one of my events | I view or refresh my dashboard | the count shown for that event reflects the up-to-date number of confirmed guests |

### US-009: View an event's guest list

**Priority:** high

> As a organiser who owns an event, I want to see the list of guests who have RSVPed, so that I know who is attending.

| ID | Given | When | Then |
|---|---|---|---|
| AC-018 | I own an event with RSVPs | I open that event's guest list | I see each confirmed guest's name and email and the total confirmed count |

### US-010: Remove a guest

**Priority:** medium

> As a organiser who owns an event, I want to remove a guest from the list, so that I can correct mistakes or remove someone who will not attend.

| ID | Given | When | Then |
|---|---|---|---|
| AC-019 | an event of mine has a guest on its list | I remove that guest | the guest is deleted from the list and the confirmed count drops by one, freeing a slot |

### US-011: Manually add a guest

**Priority:** medium

> As a organiser who owns an event, I want to add a guest by name and email myself, so that I can record someone who told me they are coming outside the public link.

| ID | Given | When | Then |
|---|---|---|---|
| AC-020 | my event is below its max guests | I add a guest with a name and email not already on the list | the guest is added, counts toward capacity, and appears on the guest list |
| AC-021 | my event is already at max guests, or the email is already on the list | I try to manually add a guest | the guest is not added and I am told the event is full or that the email already has an RSVP |

## EPIC-004: Public RSVP Flow

Guests access an event through its public link without logging in and RSVP with name and email. The server enforces capacity and refuses duplicate RSVPs for the same email on the same event.

### US-012: RSVP via public link

**Priority:** critical

> As a guest, I want to RSVP to an event by entering my name and email on its public page, so that I can confirm I am attending without creating an account.

| ID | Given | When | Then |
|---|---|---|---|
| AC-022 | I open a valid public event link for an event that is not full | I submit a valid name and email | my RSVP is recorded, the event's confirmed count increases by one, and I see a confirmation on screen |
| AC-023 | I am on the public RSVP page | I submit with a missing name or an invalid email format | my RSVP is not recorded and I see which field needs correcting |

### US-013: Capacity enforcement

**Priority:** critical

> As a guest, I want the system to stop accepting RSVPs once the event is full, so that the organiser never exceeds their maximum guest count.

| ID | Given | When | Then |
|---|---|---|---|
| AC-024 | an event has reached its max guests | I try to submit an RSVP on its public page | the RSVP is refused by the server and I am told the event is full |
| AC-025 | an event is full and then a confirmed guest cancels or is removed | I submit an RSVP afterwards | my RSVP is accepted because a slot has been freed |

### US-014: Duplicate RSVP prevention

**Priority:** critical

> As a organiser, I want the server to refuse a second RSVP with the same email for the same event, so that a guest cannot be counted twice.

| ID | Given | When | Then |
|---|---|---|---|
| AC-026 | an email already has a confirmed RSVP for an event | the same email is submitted again for that event | the server refuses the duplicate and the count does not change |
| AC-027 | the same email RSVPs to two different events | both RSVPs are submitted | both are accepted because the duplicate rule applies only within a single event |

## EPIC-005: Guest Self-Service Cancel & Edit

After RSVPing, a guest manages their own response via a unique tokenised link in their confirmation email, since they are not logged in. They can edit their details or cancel, and cancelling frees a slot.

### US-015: Cancel my RSVP via tokenised link

**Priority:** high

> As a guest who has RSVPed, I want to cancel my RSVP using the unique link in my confirmation email, so that I can free my slot if I can no longer attend.

| ID | Given | When | Then |
|---|---|---|---|
| AC-028 | I open the unique tokenised link from my confirmation email (as assumed, since guests are not logged in) | I confirm cancellation | my RSVP is removed, the event's confirmed count drops by one, and a slot is freed for others |
| AC-029 | a tokenised link that is invalid, or belongs to an RSVP already cancelled | I open it | I am told the RSVP cannot be found or is no longer active and no change is made |

### US-016: Edit my RSVP via tokenised link

**Priority:** medium

> As a guest who has RSVPed, I want to edit my own RSVP details using my unique link, so that I can correct my name or email.

| ID | Given | When | Then |
|---|---|---|---|
| AC-030 | I open my valid tokenised RSVP link | I change my name or email to valid values and save | my RSVP details are updated while my slot is retained |
| AC-031 | I edit my email to one that already has an RSVP for the same event | I save | the change is refused as a duplicate and my original details are kept |

## EPIC-006: Confirmation & Notification Emails

A guest receives a confirmation email after a successful RSVP, sent through a third-party email provider requiring an API key credential. Organisers are not emailed per RSVP; they monitor the in-app list/count. Guests may receive an email when they cancel or edit.

### US-017: RSVP confirmation email

**Priority:** high

> As a guest, I want to receive a confirmation email after I RSVP, so that I have a record and a link to manage my response.

| ID | Given | When | Then |
|---|---|---|---|
| AC-032 | I successfully RSVP to an event | my RSVP is recorded | a confirmation email is sent to my address including the event details and my unique link to cancel or edit |
| AC-033 | the third-party email provider (assumed, e.g. SendGrid, configured with an API key credential set via a placeholder such as <email-provider-api-key>) is unavailable | the confirmation email cannot be sent | the RSVP still stays recorded and the failure is logged so it can be retried or investigated |

### US-018: Cancel/edit confirmation email

**Priority:** low

> As a guest, I want to receive an email when I cancel or edit my RSVP, so that I know my change was applied.

| ID | Given | When | Then |
|---|---|---|---|
| AC-034 | I cancel or edit my RSVP via my tokenised link | the change succeeds | a confirmation email of the cancellation or update may be sent to my address |
| AC-035 | an organiser removes or manually adds a guest | the change is made in-app | the organiser is not sent a per-RSVP notification email, consistent with the assumption that organisers monitor the in-app list/count |

## EPIC-007: Platform, Data Persistence & Documentation

Responsive web app backed by a relational database with REST APIs; all data persisted server-side. Covers basic project structure, data privacy handling, the free/no-payment nature of the product, and basic setup documentation.

### US-019: Server-side persistence via REST API and relational database

**Priority:** critical

> As a organiser or guest, I want all events and RSVPs stored reliably on the server, so that my data is there when I return and is consistent across sessions.

| ID | Given | When | Then |
|---|---|---|---|
| AC-036 | an organiser creates an event or a guest RSVPs through the web app's REST API | the data is submitted and accepted | it is persisted in the relational database and remains available after the session ends or the browser is closed |
| AC-037 | the responsive web app is opened on a desktop or mobile-sized screen | an organiser or guest uses the pages | the layout adapts and the functions work without a native mobile app (as assumed) |

### US-020: Guest data used only for RSVP

**Priority:** medium

> As a guest, I want my name and email to be used only for managing my RSVP, so that my personal data is not used for anything I did not agree to.

| ID | Given | When | Then |
|---|---|---|---|
| AC-038 | a guest provides name and email to RSVP | the data is stored | it is used only for RSVP purposes and basic privacy handling applies; no specific regional privacy regime (e.g. GDPR) is assumed to apply unless later specified |
| AC-039 | a guest's RSVP is cancelled or removed | the slot is freed | their personal data is no longer counted or shown on the active guest list |

### US-021: Free product with no payments

**Priority:** low

> As a organiser, I want to use the app without any charges, so that I can run events without a paid tier.

| ID | Given | When | Then |
|---|---|---|---|
| AC-040 | the app is assumed to be free with no payment, billing or paid tier | an organiser uses any feature | no payment or billing step is presented and all features are available at no cost |

### US-022: Basic setup documentation

**Priority:** medium

> As a developer or operator deploying the app, I want basic documentation covering setup and required configuration, so that I can run the app and connect the email provider.

| ID | Given | When | Then |
|---|---|---|---|
| AC-041 | the project is delivered | I read the documentation | it explains how to configure the database connection and the email provider API key using placeholders such as <database-connection-string> and <email-provider-api-key>, with no real credentials shown |
| AC-042 | the documentation describes the REST API | I follow it to run the app locally | I can start the app, create an organiser account, create an event and submit a test RSVP |
<!-- sdlc:auto:end epics -->
