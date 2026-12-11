# Data Model

<!-- sdlc:auto:start entities -->
### organiser

| Field | Type | PK | FK | Nullable |
|---|---|---|---|---|
| id | bigint | True | — | False |
| email | citext unique | False | — | False |
| password_hash | varchar | False | — | False |
| created_at | timestamptz | False | — | False |

### session_token

| Field | Type | PK | FK | Nullable |
|---|---|---|---|---|
| token | varchar | True | — | False |
| organiser_id | bigint | False | organiser.id | False |
| created_at | timestamptz | False | — | False |
| expires_at | timestamptz | False | — | False |
| revoked_at | timestamptz | False | — | True |

### event

| Field | Type | PK | FK | Nullable |
|---|---|---|---|---|
| id | bigint | True | — | False |
| organiser_id | bigint | False | organiser.id | False |
| name | varchar | False | — | False |
| event_date | date | False | — | False |
| place | varchar | False | — | False |
| max_guests | integer | False | — | False |
| public_token | varchar unique | False | — | False |
| status | varchar(active\|cancelled) | False | — | False |
| created_at | timestamptz | False | — | False |

### guest

| Field | Type | PK | FK | Nullable |
|---|---|---|---|---|
| id | bigint | True | — | False |
| event_id | bigint | False | event.id | False |
| name | varchar | False | — | False |
| email | citext | False | — | False |
| manage_token | varchar unique | False | — | False |
| status | varchar(confirmed\|cancelled) | False | — | False |
| source | varchar(public\|manual) | False | — | False |
| created_at | timestamptz | False | — | False |
<!-- sdlc:auto:end entities -->

<!-- sdlc:auto:start relationships -->
| Source | Target | Type |
|---|---|---|
| organiser | session_token | one-to-many |
| organiser | event | one-to-many |
| event | guest | one-to-many |
<!-- sdlc:auto:end relationships -->

<!-- sdlc:auto:start er-diagram -->
```mermaid
erDiagram
  organiser {
    bigint id PK
    citext_unique email
    varchar password_hash
    timestamptz created_at
  }
  session_token {
    varchar token PK
    bigint organiser_id FK
    timestamptz created_at
    timestamptz expires_at
    timestamptz revoked_at
  }
  event {
    bigint id PK
    bigint organiser_id FK
    varchar name
    date event_date
    varchar place
    integer max_guests
    varchar_unique public_token
    varchar_active_cancelled_ status
    timestamptz created_at
  }
  guest {
    bigint id PK
    bigint event_id FK
    varchar name
    citext email
    varchar_unique manage_token
    varchar_confirmed_cancelled_ status
    varchar_public_manual_ source
    timestamptz created_at
  }
  organiser ||--o{ session_token : "one-to-many"
  organiser ||--o{ event : "one-to-many"
  event ||--o{ guest : "one-to-many"
```
<!-- sdlc:auto:end er-diagram -->
