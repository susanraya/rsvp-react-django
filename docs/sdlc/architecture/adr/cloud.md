<!-- sdlc:auto:start adr -->
# ADR-0004: Use AWS for Cloud

Status: Accepted  
Date: 2026-12-11

## Context and Problem Statement

Which Cloud technology does the project use? Decided in architecture v1.

## Considered Options

- AWS
- Azure
- GCP

## Decision Outcome

Chosen option: AWS, because S3/CloudFront for the SPA, Elastic Beanstalk for the Django API and RDS for PostgreSQL fit the low-hundreds-of-organisers scale within a low-cost tier, with outbound HTTPS to SendGrid.

## Consequences

Single-instance dev sizing keeps cost low; horizontal scale would be added only if organiser numbers climb.
<!-- sdlc:auto:end adr -->