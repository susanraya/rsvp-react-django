# Developer Guide

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start status -->
_Up to date._
<!-- sdlc:auto:end status -->

<!-- sdlc:auto:start source -->
Generated from commit `3e8f31c` · model `claude-sonnet-5`
<!-- sdlc:auto:end source -->

<!-- sdlc:auto:start overview -->
This is a generated scaffold for a small event-RSVP app, built as two separate applications in one repo. The frontend/ is a Vite + React 19 single-page app containing the fully approved UI screens, but those screens currently run against seeded sample data rather than a live API. The backend/ is a Django 5.1 + Django REST Framework service that, since no backend architecture had been approved yet when this repo was generated, only exposes a liveness health check and ships empty models/serializers/urls as placeholders for future endpoints. The intended stack (per frontend/README.md) is React + Django + PostgreSQL, deployed to AWS, with Docker used to containerize the backend and docker-compose used to run a local Postgres instance.
<!-- sdlc:auto:end overview -->

<!-- sdlc:auto:start prerequisites -->
- Node.js (compatible with Vite 6 / React 19, as used by frontend/package.json)
- npm
- Python 3.12 (per backend/Dockerfile)
- pip
- Docker and Docker Compose (for the local PostgreSQL container in docker-compose.yml)
<!-- sdlc:auto:end prerequisites -->

<!-- sdlc:auto:start setup -->
1. Clone the repository.
2. Copy .env.example to .env and fill in any required values (do not commit real secrets).
3. Frontend: cd frontend && npm install
4. Backend: cd backend && pip install -r requirements.txt
5. (Optional) Start a local database: from the repo root, run `docker-compose up -d db` to start PostgreSQL 16 on port 5432.
6. Backend: cd backend && python manage.py migrate --run-syncdb (creates tables from the current, currently-empty, models)
7. Frontend: cd frontend && npm run dev to view the approved screens on seeded sample data.
<!-- sdlc:auto:end setup -->

<!-- sdlc:auto:start run -->
| Name | Command | Description |
|---|---|---|
| frontend dev | `cd frontend && npm run dev` | Starts the Vite dev server for the React SPA. |
| frontend build | `cd frontend && npm run build` | Bundles the frontend for production (does not typecheck). |
| frontend preview | `cd frontend && npm run preview` | Serves the production build locally. |
| frontend typecheck | `cd frontend && npm run typecheck` | Runs tsc --noEmit to check types. |
| backend migrate | `cd backend && python manage.py migrate --run-syncdb` | Creates database tables from the Django models (no migrations are checked in; syncdb builds them directly). |
| backend runserver | `cd backend && python manage.py runserver` | Runs the Django development server, exposing GET /health. |
| backend docker build/run | `docker-compose up -d db` | Starts a local PostgreSQL 16 container defined in docker-compose.yml. |
<!-- sdlc:auto:end run -->

<!-- sdlc:auto:start structure -->
| Path | Purpose |
|---|---|
| `.devcontainer/` | VS Code devcontainer configuration for a consistent development environment. |
| `.quorq/` | Internal Quorq platform metadata/handoff state for this generated project. |
| `frontend/` | Vite + React 19 SPA containing the approved UI screens, currently running on seeded sample data. |
| `frontend/src/` | Application source: blocks (reusable UI building blocks), api client/schema, lib utilities (api, icons, navigate, ui), styles, and entry point main.tsx. |
| `frontend/e2e/` | Playwright end-to-end acceptance tests and support fixtures (e.g. admin.ts). |
| `backend/` | Django 5.1 + DRF REST API service. |
| `backend/app/` | The generated Django app: models.py, serializers.py, urls.py, api/ (views), apps.py -- currently placeholders with no endpoints beyond health. |
| `backend/config/` | Django project configuration: settings.py, urls.py (root URL conf, including the /health probe), wsgi.py. |
| `backend/scripts/` | Utility scripts, including export_openapi.py used to generate the OpenAPI schema consumed by the frontend's gen:api script. |
| `backend/tests/` | Pytest test suite, split into unit/ and integration/ (e.g. test_health.py). |
| `docker-compose.yml` | Defines the local PostgreSQL 16 service used for development. |
| `README.md / TESTING.md` | Top-level project documentation and the testing/reporting conventions used by the platform. |
<!-- sdlc:auto:end structure -->

<!-- sdlc:auto:start conventions -->
- Backend follows a standard Django/DRF layout: models.py for data models, serializers.py (one serializer per model), app/api/ for views (one module per architecture component), app/urls.py for routes -- all currently empty scaffolds awaiting an approved architecture.
- No Django migrations are checked in; manage.py migrate --run-syncdb is used instead to create tables directly from models.
- Backend code is linted/formatted with ruff (ruff.toml) and tested with pytest, configured via pytest.ini to write JUnit XML to reports/junit/.
- Frontend API calls go exclusively through the generated client in src/api/client.ts (produced by npm run gen:api from the backend's OpenAPI schema), never raw fetch.
- Frontend component tests live beside the components they test and run via Vitest; coverage excludes generated/non-logic files (api/schema.ts, api/client.ts, main.tsx, test-setup.ts).
- Frontend end-to-end tests live in e2e/ and are run with Playwright, separate from Vitest's src/-scoped unit tests.
- Session auth token is stored in localStorage (session_token) and sent as a bearer token ahead of the shared project bearer; all guarded for SSR absence of window.
<!-- sdlc:auto:end conventions -->

<!-- sdlc:auto:start testing -->
| Name | Command | Description |
|---|---|---|
| backend unit/integration tests | `cd backend && pytest` | Runs the pytest suite (tests/unit and tests/integration), writing JUnit XML to reports/junit/pytest.xml. |
| backend lint | `cd backend && ruff check .` | Lints the Python codebase. |
| backend format check | `cd backend && ruff format .` | Formats the Python codebase with ruff. |
| frontend unit tests | `cd frontend && npm test` | Runs Vitest component tests with coverage, writing JUnit XML to reports/junit/vitest.xml. |
| frontend e2e tests | `cd frontend && npm run test:e2e` | Runs Playwright acceptance tests from e2e/, booting both backend and frontend locally unless E2E_BASE_URL is set. |
| frontend e2e browser install | `cd frontend && npm run test:e2e:install` | Installs the Chromium browser Playwright needs. |
| frontend lint | `cd frontend && npm run lint` | Runs ESLint over the frontend app; this is the gate the platform runs during development. |
<!-- sdlc:auto:end testing -->

<!-- sdlc:auto:start troubleshooting -->
| Problem | Solution |
|---|---|
| Frontend screens show seeded sample data instead of real data. | This is expected: the backend has no implemented endpoints yet beyond /health, so the approved screens are not wired to a live API. |
| Backend returns 404 for everything except /health. | backend/app/urls.py, models.py, and serializers.py are intentionally empty placeholders; no architecture/endpoints have been approved yet. |
| npm run build succeeds but the app has type errors. | npm run build does not typecheck; run cd frontend && npm run typecheck (tsc --noEmit) separately to catch issues. |
| Playwright e2e tests fail to start the backend. | The webServer config expects a .venv/bin/python under backend/; ensure a Python virtualenv is created there with dependencies installed, or set E2E_BASE_URL to point at an already-running deployment instead. |
| Database connection errors when running the backend. | Start the local Postgres container with docker-compose up -d db, and ensure a DATABASE_URL (or equivalent env var from .env.example) is configured; without one, confirm settings.py's fallback behavior. |
| pytest cannot import the backend project when run from another directory. | Run pytest from backend/ (pytest.ini sets pythonpath = . relative to that directory). |
<!-- sdlc:auto:end troubleshooting -->
