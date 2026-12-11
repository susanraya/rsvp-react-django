# Deployment Guide

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start how-it-deploys -->
Pushes to `main` run `.github/workflows/deploy.yml`, which builds the API image (if there is a backend) and deploys the SPA to AWS Amplify. Commits touching only `docs/sdlc/**` don't deploy. Deployments can also be started from the platform's Deployment tab.
<!-- sdlc:auto:end how-it-deploys -->

<!-- sdlc:auto:start environments -->
| Name | Service | Runtime | Scaling | Environment |
|---|---|---|---|---|
| Web SPA | React static build on S3 + CloudFront | Static assets | CDN-served, single bucket | dev |
| API Server | Django 5.1 + DRF via Gunicorn on AWS Elastic Beanstalk (EC2) | Python 3.12 | Single small instance, vertical headroom for low hundreds of organisers | dev |
| Database | Amazon RDS for PostgreSQL 16 | PostgreSQL 16 | Single db.t-class instance, encryption at rest enabled | dev |
| Email Provider | SendGrid API | SaaS | Managed by provider | dev |
<!-- sdlc:auto:end environments -->

<!-- sdlc:auto:start live -->
**Frontend URL:** https://p09e398e91355.dshared.amplifyapp.local

**Backend URL:** https://09e398e91355.local.awsapprunner.local

**Database:** PostgreSQL · aisdlc_09e398e91355

**Version:** 6304d4687c96

**Commit:** `6304d46`

**Finished:** 2026-12-11
<!-- sdlc:auto:end live -->

<!-- sdlc:auto:start topology -->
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
<!-- sdlc:auto:end topology -->
