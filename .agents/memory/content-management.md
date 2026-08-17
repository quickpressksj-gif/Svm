---
name: Content management
description: Decisions for the school's editable content and admin access.
---

Managed school details, notices, and news are stored in PostgreSQL and exposed through the API, while the public React pages keep the original static data as a safe fallback.

**Why:** The public site should remain available during a database/API outage, but staff changes must persist and appear without a frontend deployment.

**How to apply:** Add new editable sections to the same content schema/API pattern and preserve static fallbacks until each public consumer has a reliable database-backed path. Admin access uses an HTTP-only signed cookie derived from `SESSION_SECRET`; an `ADMIN_PASSWORD` override can be supplied later without changing the session format.