# Traceability Matrix

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start legend -->
Built from recorded links, not written by a model: requirement key → plan item (`source_stable_key`) → development ticket (`stable_key`) → the ticket's test steps → the last live deployment that started after the work finished. **AC tests** counts the story's acceptance criteria that have a test case, and those whose test cases all passed in the latest finished E2E run. **Tests** counts the tests written for the story, and **Result** how many last passed, how many failed and when, as of this page's generation; the Documentation tab shows them live.
<!-- sdlc:auto:end legend -->

<!-- sdlc:auto:start matrix -->
| Requirement | Epic | Title | Plan items | Sprint | Design | Code | Commits | Ticket | Test step | Tests | Result | AC tests | Deployed |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| US-001 | EPIC-001 | Organiser sign-up | US-001 | 1 | POST /api/auth/signup, backend, frontend, organiser | — | — | not started | not run | 0 | No tests | 0/3 tested · 0/3 passing | — |
| US-002 | EPIC-001 | Organiser sign-in | US-002 | 1 | POST /api/auth/login, backend, frontend, organiser, session_token | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-003 | EPIC-001 | Organiser sign-out and session expiry | US-003 | 1 | POST /api/auth/logout, backend, session_token | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-004 | EPIC-001 | Access control for organiser-only functions | US-004 | 1 | DELETE /api/events/{id}, DELETE /api/events/{id}/guests/{guestId}, GET /api/events, GET /api/events/{id}, GET /api/events/{id}/guests, PATCH /api/events/{id}, POST /api/events, POST /api/events/{id}/guests, backend, event, organiser | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-005 | EPIC-002 | Create an event | US-005 | 2 | POST /api/events, backend, event, frontend, organiser | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-006 | EPIC-002 | Edit event details | US-006 | 2 | GET /api/events/{id}, PATCH /api/events/{id}, backend, event, frontend | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-007 | EPIC-002 | Cancel or delete an event | US-007 | 2 | DELETE /api/events/{id}, backend, event, frontend | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-008 | EPIC-003 | View my events with live counts | US-008 | 2 | GET /api/events, backend, event, frontend, guest | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-009 | EPIC-003 | View an event's guest list | US-009 | 2 | GET /api/events/{id}/guests, backend, frontend, guest | — | — | not started | not run | 0 | No tests | 0/1 tested · 0/1 passing | — |
| US-010 | EPIC-003 | Remove a guest | US-010 | 2 | DELETE /api/events/{id}/guests/{guestId}, backend, frontend, guest | — | — | not started | not run | 0 | No tests | 0/1 tested · 0/1 passing | — |
| US-011 | EPIC-003 | Manually add a guest | US-011 | 2 | POST /api/events/{id}/guests, backend, event, frontend, guest | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-012 | EPIC-004 | RSVP via public link | US-012 | 3 | GET /api/public/events/{public_token}, POST /api/public/events/{public_token}/rsvp, backend, event, frontend, guest | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-013 | EPIC-004 | Capacity enforcement | US-013 | 3 | POST /api/public/events/{public_token}/rsvp, backend, database, event, guest | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-014 | EPIC-004 | Duplicate RSVP prevention | US-014 | 3 | POST /api/public/events/{public_token}/rsvp, backend, database, guest | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-015 | EPIC-005 | Cancel my RSVP via tokenised link | US-015 | 4 | DELETE /api/rsvp/{manage_token}, GET /api/rsvp/{manage_token}, backend, frontend, guest | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-016 | EPIC-005 | Edit my RSVP via tokenised link | US-016 | 4 | GET /api/rsvp/{manage_token}, PATCH /api/rsvp/{manage_token}, backend, frontend, guest | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-017 | EPIC-006 | RSVP confirmation email | US-017 | 3 | POST /api/public/events/{public_token}/rsvp, backend, email, guest | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-018 | EPIC-006 | Cancel/edit confirmation email | US-018 | 4 | DELETE /api/rsvp/{manage_token}, PATCH /api/rsvp/{manage_token}, backend, email, guest | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-019 | EPIC-007 | Server-side persistence via REST API and relational database | US-019, US-019-T1, US-019-T2, US-019-T3, US-019-T4 | 1 | backend, database, event, frontend, guest, organiser, session_token | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-020 | EPIC-007 | Guest data used only for RSVP | US-020 | 3 | DELETE /api/events/{id}/guests/{guestId}, backend, guest | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-021 | EPIC-007 | Free product with no payments | US-021 | 3 | — | — | — | not started | not run | 0 | No tests | 0/1 tested · 0/1 passing | — |
| US-022 | EPIC-007 | Basic setup documentation | US-022 | 4 | backend, database, email, frontend | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
<!-- sdlc:auto:end matrix -->
