# Wanky Protect — Development Roadmap v1.0

**Status:** Proposed phase roadmap; no calendar commitments  
**Version:** 1.0  
**Date:** 11 December 2026  
**Related:** [Product Charter](./01-PRODUCT-CHARTER.md) · [Technical Architecture](./02-TECHNICAL-ARCHITECTURE.md) · [Identity Integration Contract](./03-IDENTITY-INTEGRATION-CONTRACT.md)

---

## 1. Roadmap objective

Build Wanky Protect before Wanky Account so the identity product can integrate with an established, tested security platform. Delivery is gated by architecture decisions, test evidence and security acceptance—not by arbitrary dates or a feature checklist alone.

This roadmap is for Wanky Protect. It does not automatically change the broader ERS business priority or authorize parallel implementation across every Wanky product.

## 2. Delivery principles

- Complete architecture and threat-model work before implementing credential flows.
- Evaluate whether to adopt a mature identity engine/provider before deciding to build core credential and protocol machinery ourselves.
- Build the integration contract and conformance tests before a product integration depends on them.
- Implement one end-to-end secure flow before expanding feature breadth.
- Keep a modular architecture and defer microservice splitting until supported by measured need.
- Every phase ends with a reviewable artefact, test evidence and explicit exit gate.
- No production users, credentials, tokens or signing keys until the production security and operational gates pass.

## 3. Phase overview

| Phase | Focus | Primary exit |
|---|---|---|
| 0 | Product and architecture validation | Approved scope, threat model, key ADRs and integration contract |
| 1 | Engineering foundation | Reproducible repository, environments, CI, data and secret-management baseline |
| 2 | Authentication and protocol core | Secure OIDC/OAuth pilot flow using test subjects |
| 3 | Authorization and product integration | Validated access-token and policy enforcement in a sample resource API |
| 4 | Sessions and security operations | Revocation, recovery, admin control, events and incident workflows tested |
| 5 | Controlled internal pilot | First Wanky product integrates without weakening existing security |
| 6 | Wanky Account integration readiness | Account contract and migration tests pass when Account is available |
| 7 | Production hardening and release | Security review, recovery tests, monitoring and release sign-off |

## 4. Phase 0 — Product and architecture validation

### Objectives

Turn the four foundation documents into approved implementation constraints and resolve the architectural decisions that could otherwise force a redesign.

### Workstreams

- Review and approve Product Charter boundaries.
- Review and approve the subject/identity ownership contract.
- Produce a threat model and data classification.
- Evaluate authentication-engine options: managed provider, self-hosted identity server, or provider-backed Wanky platform. Include maintenance burden, standards support, credential recovery, key custody, availability, cost and lock-in.
- Decide the initial product scope and pilot candidate.
- Define an initial ADR set for provider, data store, token model, authorization policy model, hosting and key custody.
- Define recovery authority and privileged-admin model.
- Identify privacy/legal questions for security event retention and user data.

### Deliverables

- Approved versions of the four foundation documents.
- Threat model v1.
- Provider evaluation and recommendation.
- Initial ADR register.
- Initial API/event contract outline.
- Product and engineering acceptance criteria.

### Exit gate G0

- Product boundary between Account, Protect and product services is approved.
- Authentication engine strategy is selected or a time-boxed proof-of-concept is explicitly authorized.
- Subject ID and lifecycle contract is agreed in principle.
- No unresolved ambiguity remains about which service owns credentials, profile, sessions and business permissions.
- High-level threats and recovery requirements are documented.

## 5. Phase 1 — Engineering foundation

### Objectives

Create a repository and operating environment that supports security-sensitive development without prematurely building every security feature.

### Workstreams

- Create the dedicated Wanky Protect repository after repository naming/ownership is confirmed.
- Establish TypeScript project structure and strict module boundaries.
- Define API and event contract tooling (OpenAPI/AsyncAPI or equivalent).
- Establish environment separation: local, test, staging and production.
- Configure CI for lint, type checks, unit tests, dependency/security scans and build validation.
- Establish migration strategy and database access controls.
- Establish secret manager and KMS integration plan; separate metadata from private key custody.
- Add structured logging, metrics, tracing and secret redaction.
- Add threat-model and ADR templates.
- Create non-production identity fixtures and test clients.

### Deliverables

- Reproducible local development environment.
- CI baseline and required checks.
- Versioned database migration structure.
- Configuration and secret-handling standards.
- Logging/metrics standards.
- Test identity adapter and client fixtures.

### Exit gate G1

- A clean clone can install, test and build the project.
- No production secrets are needed for local development.
- CI validates the baseline.
- Environment secrets and signing material are isolated.
- Test subjects cannot be confused with production identities.

## 6. Phase 2 — Authentication and protocol core

### Objectives

Prove one standards-based sign-in and token-issuance flow with non-production subjects.

### Workstreams

- Implement or configure OIDC discovery and the approved authorization/token endpoints.
- Enforce Authorization Code Flow + PKCE for interactive clients.
- Enforce strict redirect URI allowlists and client registration.
- Integrate the chosen authenticator/provider adapter.
- Implement initial login and MFA/step-up flow according to provider decision.
- Implement ID/access-token separation, issuer/audience validation and JWKS publishing.
- Implement refresh-token lifecycle and reuse detection if refresh tokens are issued.
- Add safe error responses and protocol conformance tests.

### Deliverables

- One working development client.
- One test subject authentication journey.
- OIDC discovery and key-verification test.
- Automated protocol/security tests.
- Authentication decision and threat-model updates.

### Exit gate G2

- Authorization Code + PKCE works end-to-end.
- Redirect URI and client validation are tested.
- Invalid issuer, signature, audience, expiry, code and client are rejected.
- No sensitive token or credential values appear in logs.
- Token/key rotation and refresh handling are testable.
- The chosen authentication provider's limitations are documented.

## 7. Phase 3 — Authorization and product integration

### Objectives

Ensure an authenticated principal receives only the permissions required by the registered client and that product APIs still enforce resource-level rules.

### Workstreams

- Define scope naming and resource audience convention.
- Implement coarse security grants and the approved RBAC + contextual policy model.
- Define policy lifecycle, versioning, review and rollback.
- Build product API middleware/SDK for token validation and trusted principal construction.
- Implement authorization decision API if required by the selected architecture.
- Add object-level authorization test patterns for consuming products.
- Add machine-to-machine client credentials using an approved confidential-client authentication method.

### Deliverables

- Versioned scope/policy catalogue.
- Resource-server integration package or reference implementation.
- Sample protected API with allow/deny tests.
- Service-to-service identity contract.

### Exit gate G3

- A product API rejects invalid tokens and insufficient scopes.
- A user cannot access another subject's protected product resource by changing an ID.
- Client-provided roles/claims cannot elevate privileges.
- Policies are versioned, testable and audited.
- Service clients are least-privileged and their credentials are rotatable.

## 8. Phase 4 — Sessions, recovery and security operations

### Objectives

Make the platform operationally safe beyond the happy-path login.

### Workstreams

- Session listing, individual revocation and revoke-all.
- Account-suspension and subject-disablement propagation.
- Device registration and trusted-device controls where supported.
- Authenticator removal/replacement and recovery workflows.
- Security notification adapter and event pipeline.
- Security event/audit views and privileged administrative operations.
- Break-glass admin account and independent recovery paths.
- Key rotation and suspected-key-compromise procedure.
- Rate limits, abuse controls and operational alerts.
- Backup and restore tests, service dependency failure tests and incident runbooks.

### Deliverables

- Session/security-management API.
- Recovery and admin runbooks.
- Security event catalogue and retention proposal.
- Tested key rotation and emergency revocation.
- Operational dashboards and alerts.

### Exit gate G4

- Sessions can be revoked and revocation behaviour is measured.
- Suspended/disabled subjects cannot continue normal access beyond the approved propagation bound.
- Recovery does not depend on one SIM/device/mailbox.
- Privileged actions are strongly authenticated and audited.
- Backup restore and key rotation have been exercised successfully.
- No unresolved critical/high-risk issue proceeds without an explicit approved risk owner and remediation plan.

## 9. Phase 5 — Controlled internal product pilot

### Objectives

Integrate the first Wanky product without forcing an unsafe account migration or breaking current login.

### Candidate: ERS

ERS is a candidate because earlier ERS backend notes show a Wanky Protect middleware prototype based on Supabase Auth token verification and ERS profile lookup. That prototype must first be audited against the current ERS repository; it must not be assumed to match the latest code.

### Workstreams

- Select a small non-production pilot surface.
- Implement the temporary legacy identity adapter only if required and approved.
- Map legacy immutable IDs to Wanky subject IDs explicitly.
- Validate JWT audience, subject mapping, permissions and resource ownership.
- Run in parallel/shadow mode before any user-visible cutover.
- Define rollback and incident handling.
- Measure sign-in success, failures, latency, rate limits and session revocation.

### Exit gate G5

- Pilot integration contract tests pass.
- Existing ERS authorization rules are preserved or strengthened.
- No profile/KYC/risk fields are incorrectly treated as global identity claims.
- Rollback to the existing trusted login path is tested.
- Founder/product owner approves moving beyond the pilot.

## 10. Phase 6 — Wanky Account integration readiness

This phase occurs when Wanky Account is developed. It is not a reason to create a second identity platform inside Protect now.

### Workstreams

- Agree the production issuer and stable subject-ID contract.
- Implement Account subject provisioning and status-change interfaces.
- Test idempotency, retries, out-of-order events and reconciliation.
- Test account suspension, disablement, deletion and session revocation.
- Reconcile identities without email-only matching.
- Test new-account registration, authenticator enrollment, verification, recovery and sign-in end-to-end.
- Cut over product clients individually with rollback.

### Exit gate G6

- Account is the authoritative identity/profile/lifecycle source.
- Protect's subject projection stays consistent with Account.
- Session revocation and lifecycle enforcement meet the agreed target.
- No duplicate or incorrectly linked accounts remain in the migration cohort.
- The migration and rollback have been rehearsed.

## 11. Phase 7 — Production hardening and release

### Workstreams

- Independent security review and penetration test appropriate to the release scope.
- ASVS 5.0.0-mapped verification checklist and API Security Top 10 review.
- Dependency and secret scanning, key-management review and configuration audit.
- Load, abuse, rate-limit, failure-mode and recovery testing.
- SLO, RTO and RPO agreement and monitoring.
- Data retention/privacy policy approval.
- Incident response exercises, admin access review and evidence collection.
- Production launch checklist and rollback plan.

### Exit gate G7

- No unresolved critical vulnerabilities.
- All high-risk findings have approved remediation or documented risk acceptance with owner and expiry.
- Security operations, alert ownership and incident runbooks are staffed and tested.
- Backup restore, key rotation, credential recovery and account suspension are proven.
- Production environment and client registrations are independently reviewed.
- Founder approval is recorded before production enablement.

## 12. Testing strategy

| Test layer | Required coverage |
|---|---|
| Unit | Token validators, scope checks, policy functions, status transitions, replay/reuse checks |
| Contract | OIDC/OAuth, Account lifecycle events, product client SDK and service-to-service APIs |
| Integration | Database, credential provider, KMS, notification adapter, event processing |
| End-to-end | Sign-in, MFA/step-up, token refresh, logout, revocation, suspension and recovery |
| Security | Redirect abuse, PKCE bypass attempts, token substitution, audience confusion, privilege escalation, IDOR/BOLA, rate-limit bypass and secret leakage |
| Resilience | Provider/KMS/database outage, webhook replay/order, queue delay, restore, key rotation and emergency revoke |
| Operational | Admin lockout, break-glass use, alert routing, audit query and incident handover |

Do not treat the presence of tests as proof of security. Test design must be tied to the threat model and acceptance criteria.

## 13. Release metrics

Establish actual targets after provider selection and the first workload model. Required measurements include:

- sign-in success/failure rate segmented by client and factor;
- authentication and token endpoint latency;
- policy-decision latency and deny reasons;
- rate-limited and suspected abusive attempts;
- session-revocation propagation time;
- refresh-token reuse events;
- key rotation/verification status;
- security-event pipeline delay and loss/retry rate;
- backup/restore result and recovery time;
- open vulnerabilities by severity and age;
- client integration conformance pass rate.

## 14. Key risks and mitigations

| Risk | Impact | Mitigation |
|---|---|---|
| Building a custom IdP too early | High security and maintenance burden | Evaluate mature providers/engines before committing to custom credential and protocol code |
| Scope expansion into SIEM/fraud suite | Delays core identity security | Keep v1 internal and focus on authentication, authorization, sessions, audit and recovery |
| Account/Protect ownership confusion | Duplicate identities or conflicting lifecycle | Approve and test the integration contract before Account implementation |
| Legacy ERS coupling | Protect becomes an ERS-specific auth module | Use a temporary adapter and stable subject contract; keep business fields in ERS |
| Founder as sole administrator | Operational lockout | Multiple independent recovery paths, least-privilege admin roles and tested break-glass process |
| Provider lock-in | Migration cost and limited portability | Protocol standards, provider adapter boundary, export/backup plan and portability review |
| Weak recovery path | Account takeover despite strong login | Threat-model recovery as an authentication flow; test it separately |
| Token revocation inconsistency | Access remains after suspension | Define propagation SLO and use an appropriate revocation strategy for each risk tier |
| Insufficient testing | Security defects reach production | Threat-driven conformance/security tests and independent review |
| ERS priority dilution | Wider company execution slows | Keep Protect phases bounded; do not infer a change in ERS priority without explicit decision |

## 15. Delivery governance

For each phase, maintain:

- a written objective and in-scope deliverables;
- linked issues and pull requests;
- current ADRs and contract versions;
- test evidence and build results;
- security findings and risk owners;
- a phase-exit review and explicit approval.

Do not start a later phase merely because the earlier code compiles. Exit gates require evidence.

## 16. First implementation session after documentation approval

The first engineering session should **not** begin by creating login endpoints. It should:

1. Confirm the dedicated repository name and access model.
2. Review and approve the Product Charter boundaries.
3. Complete ADR-001 provider/authentication-engine evaluation criteria.
4. Draft the threat model and data classification.
5. Finalize the subject identifier and lifecycle contract.
6. Create the repository skeleton, ADR template and CI baseline only after the architecture choices are sufficiently stable.

The first end-to-end engineering proof should then be a non-production Authorization Code + PKCE flow using a test subject, with validation tests that demonstrate correct issuer, audience, redirect URI, PKCE and signature behaviour.
