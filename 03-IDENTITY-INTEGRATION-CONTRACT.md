# Wanky Protect — Identity Integration Contract v1.0

**Status:** Draft contract for founder and engineering sign-off  
**Version:** 1.0  
**Date:** 11 December 2026  
**Related:** [Product Charter](./01-PRODUCT-CHARTER.md) · [Technical Architecture](./02-TECHNICAL-ARCHITECTURE.md) · [Development Roadmap](./04-DEVELOPMENT-ROADMAP.md)

---

## 1. Purpose

This document defines how Wanky Protect will integrate with:

1. **Wanky Account**, the future canonical identity and account-management system.
2. **Wanky product clients**, which delegate authentication to Protect.
3. **Wanky product APIs/resource servers**, which validate tokens and enforce product-specific resource authorization.
4. **Temporary identity adapters**, used to develop Protect before Account exists and to support a controlled legacy migration if approved.

This is a version 1.0 design contract. Endpoint paths, event schemas, claims, error codes and exact token lifetimes must be finalized in an OpenAPI/AsyncAPI or equivalent machine-readable specification before production implementation.

## 2. Non-negotiable integration principles

- The durable identity key is the immutable pair `(iss, sub)`.
- Email address, phone number, username, display name and device ID are not durable identity keys.
- Wanky Account owns canonical account identity, profile data and account lifecycle.
- Wanky Protect owns authentication factors/authenticators, security sessions, token issuance/revocation, assurance context and security events.
- A product owns its business records and resource-level authorization facts.
- No product or browser client can choose its own trusted user ID, account status, role, assurance level or security claims.
- Product clients integrate through OIDC/OAuth or an explicitly documented service-to-service contract; they do not read Protect's database directly.
- All server-to-server lifecycle calls/events are authenticated, authorized, versioned, idempotent and auditable.

## 3. System responsibilities

| Data or capability | System of record | Consumers |
|---|---|---|
| Canonical account ID / `sub` mapping | Wanky Account | Protect and products |
| Name, profile image, locale and contact details | Wanky Account | Products; Protect only when strictly needed |
| Account status (pending, active, suspended, disabled, deleted) | Wanky Account | Protect and products |
| Password/passkey/security-key authenticators | Wanky Protect or its selected credential provider | Protect only; products never query credential records |
| MFA enrollment and authentication assurance | Wanky Protect | Products via standard claims/context |
| Security sessions and refresh-token families | Wanky Protect | User account/security UI through approved APIs; products consume tokens |
| OAuth client registration and allowed redirects/scopes | Wanky Protect | Registered product clients |
| Global security policy and central security grants | Wanky Protect | Product clients/resource servers |
| Product roles, subscriptions and membership facts | Account/entitlement source as agreed | Protect may evaluate trusted grants; product still checks business rules |
| Product resource ownership and business state | Product system | Product API and, where required, trusted policy context |

## 4. Canonical subject contract

### 4.1 Identifier format

Wanky Account must create or assign a stable, opaque subject identifier. A UUID is acceptable as an implementation candidate, but the specific identifier format is an open implementation choice. The key contract is immutability and non-reuse.

The external identity is:

```json
{
  "iss": "https://account.wanky.example",
  "sub": "opaque-stable-subject-id"
}
```

The `.example` issuer above is illustrative only. The production issuer URL must be selected, owned, TLS-protected and kept stable. The `sub` must not contain email, phone number or other directly identifying data.

### 4.2 Subject status

The following lifecycle values are proposed:

- `pending` — account created but not yet eligible for normal access;
- `active` — account may authenticate subject to Protect security policy;
- `suspended` — access blocked pending review or resolution;
- `disabled` — account intentionally disabled;
- `deleted` — tombstoned/deprovisioned; identifier is never reissued.

Only Wanky Account may authoritatively change canonical account status. Protect maintains a minimal projection to enforce it and revokes affected sessions/tokens when notified.

### 4.3 Profile attributes

Protect must not require the full Wanky Account profile to authenticate a subject. When a product needs profile data, it should use an approved Account API or a carefully scoped OIDC UserInfo claim request. Tokens must not become a dumping ground for profile fields.

## 5. Account-to-Protect lifecycle interface

### 5.1 Required operations

Wanky Account must be able to:

1. Provision a subject in Protect.
2. Change the subject's lifecycle status.
3. Notify Protect of an identifier or contact-channel change that affects security.
4. Request security-session revocation as part of a user-initiated account security action where appropriate.
5. Reconcile local status with Protect after a failed event delivery or recovery operation.

Protect must be able to:

1. Confirm that a subject reference is known and provisioned.
2. Apply lifecycle status changes idempotently.
3. Revoke the subject's active sessions and refresh-token families on suspension/disablement/deletion.
4. Return the result and correlation/event ID for audit and reconciliation.
5. Expose controlled security status to authorized Account surfaces without revealing secrets or credential material.

### 5.2 Subject provisioning event (illustrative)

```json
{
  "event_id": "8b1f3fca-3b8c-4b6c-9d6a-123456789abc",
  "event_type": "account.subject.provisioned",
  "schema_version": "1.0",
  "occurred_at": "2026-12-11T10:00:00Z",
  "issuer": "wanky-account",
  "data": {
    "subject_id": "opaque-stable-subject-id",
    "account_status": "pending"
  }
}
```

This example deliberately contains no password, passkey private key, raw authentication token, recovery code, full name, email or phone number. The final contract may include a limited verified contact reference if a documented use case requires it, but data minimization is the default.

### 5.3 Status-change event (illustrative)

```json
{
  "event_id": "2f9a946d-a7fc-4de4-9a86-123456789abc",
  "event_type": "account.subject.status_changed",
  "schema_version": "1.0",
  "occurred_at": "2026-12-11T10:05:00Z",
  "issuer": "wanky-account",
  "data": {
    "subject_id": "opaque-stable-subject-id",
    "previous_status": "active",
    "new_status": "suspended",
    "reason_code": "account_review_required"
  }
}
```

Reason codes should be controlled values, not free-form sensitive narratives. Protect should revoke sessions for a blocking status and return an auditable result.

### 5.4 Delivery and consistency semantics

- Events are delivered at least once; consumers must be idempotent.
- Every event has a globally unique `event_id`, event type, schema version, occurrence time and subject key.
- Use an outbox pattern on the producer side and an inbox/deduplication record on the consumer side where applicable.
- Events may arrive late or out of order. Protect must reject stale status versions or reconcile against the Account source of truth.
- Failed events retry with bounded exponential backoff and eventually enter a dead-letter/reconciliation queue.
- Account and Protect must provide a reconciliation path; security must not depend on a single webhook attempt succeeding.
- For high-risk actions, Protect may perform a fresh authoritative status check rather than rely only on a cached projection.

### 5.5 Service-to-service authentication

Use a mutually authenticated or OAuth client-authenticated service channel (final choice open). A service identity must be registered, least-privileged, rotatable and auditable. Validate sender identity, audience, signature or transport authentication, timestamp/replay controls and schema. Never trust an unsigned webhook or a caller-supplied subject status.

## 6. Product client authentication contract

### 6.1 Registration

Each Wanky product client must be explicitly registered with:

- unique `client_id`;
- client type (public/native, browser/BFF, confidential backend or service client);
- allowed grant types and authentication method;
- exact redirect URI allowlist;
- allowed post-logout redirect URI allowlist if used;
- permitted scopes and resource-server audiences;
- environment (development, staging or production);
- owner/contact and lifecycle status.

No wildcard production redirects. Public clients must not contain a client secret. Confidential clients must authenticate using an approved method and store secrets/keys securely.

### 6.2 Interactive user flow

1. Product client redirects the user to Protect's authorization endpoint.
2. Client sends `client_id`, exact `redirect_uri`, `response_type=code`, `scope`, `state`, OIDC `nonce`, PKCE `code_challenge` and `code_challenge_method=S256`.
3. Protect authenticates the subject and evaluates account status, client policy, requested assurance and consent/authorization requirements.
4. Protect returns a short-lived, single-use authorization code to the registered redirect URI.
5. Client exchanges the code using the PKCE verifier and appropriate client authentication.
6. Protect returns an ID token, access token and refresh token only when the grant/client policy allows it.
7. The client validates the response according to OIDC. The product API independently validates the access token for its own audience and required scopes.

### 6.3 Token claims (illustrative only)

```json
{
  "iss": "https://protect.wanky.example",
  "sub": "opaque-stable-subject-id",
  "aud": "ers-api",
  "client_id": "ers-web",
  "scope": "openid profile errands:read errands:create",
  "iat": 1796983200,
  "exp": 1796983800,
  "jti": "unique-token-id",
  "acr": "urn:wanky:loa:2",
  "amr": ["passkey"]
}
```

The issuer, audiences, scope names, claim values and lifetimes are examples and must be finalized before implementation. Do not include an `email` or ERS KYC/risk/role payload by default. Use a UserInfo/API read or a trusted product-domain lookup where that information is actually needed.

### 6.4 Resource-server requirements

Every product API must:

- validate signature and trusted key source;
- validate exact issuer, intended audience, expiry and token type;
- enforce required scope and client restrictions;
- reject absent or invalid subject identifiers;
- perform product-level resource ownership/business authorization on every protected object operation;
- use current policy or revocation checks for operations where token staleness is unacceptable;
- never use request-body or URL values as proof of the caller's identity;
- avoid logging bearer tokens or sensitive claims.

## 7. Security context and authorization contract

### 7.1 Minimal principal

A resource server may construct a trusted request context after validating the access token. The minimum global shape is conceptually:

```ts
interface WankyPrincipal {
  issuer: string;
  subjectId: string;
  clientId: string;
  audience: string;
  scopes: string[];
  sessionId?: string;
  authenticatedAt?: string;
  assuranceLevel?: string;
  authenticationMethods?: string[];
}
```

This context is produced by the trusted token validator/Protect integration, not by client-supplied JSON. Product-specific data such as ERS `runnerId`, `kycVerified`, `errandOwnerId` or business risk state belongs in the relevant product service or an explicitly trusted domain assertion—not in the universal principal by default.

### 7.2 Authorization decision request (conceptual)

A product may ask Protect to evaluate a central policy using:

- principal `(iss, sub)`;
- client and audience;
- action/scope;
- resource type and non-sensitive resource context;
- authentication assurance and session age;
- registered device/risk signals if available.

Protect may answer `allow`, `deny` or `step_up_required`, with a policy/version reference and a bounded reason code. The product remains responsible for supplying authoritative resource context and enforcing its own business invariants.

### 7.3 Deny by default

Missing, malformed, stale or untrusted policy attributes must not result in an implicit allow. Policy changes must be versioned and audited.

## 8. Session and account lifecycle semantics

| Account event | Protect action | Product expectation |
|---|---|---|
| Subject provisioned as `pending` | Create minimal subject record; deny normal login until activation policy permits | Do not treat a pending account as active |
| Subject becomes `active` | Update status projection; allow authentication subject to policy | User may enter eligible products |
| Subject becomes `suspended` | Block new authentication; revoke active sessions/refresh-token families | APIs deny access based on status/revocation strategy |
| Subject becomes `disabled` | Block authentication and revoke sessions | Product access is disabled |
| Subject becomes `deleted` | Tombstone subject; revoke sessions and grants; retain only legally/operationally required security records | Product handles its own data-retention/deletion workflow |
| User changes email/contact | Protect invalidates or re-verifies affected contact authenticator/claim according to policy | Product updates the contact through Account |
| User completes account recovery | Protect records the recovery and may revoke old authenticators/sessions | Account receives only the approved non-secret status event |

The exact behaviour for legally required retention, account restoration and data deletion needs privacy/legal review before production.

## 9. Temporary development and legacy adapter

### 9.1 Development adapter before Account exists

Protect can be developed with seeded non-production subjects and a local identity adapter. Test subjects must be clearly marked, isolated from production, and incapable of being promoted to real users without an explicit provisioning workflow.

### 9.2 ERS legacy identity adapter

Historical ERS code used Supabase Auth to validate a token and then loaded the corresponding application profile. If selected for a pilot, treat this as a temporary adapter:

- validate the Supabase token server-side;
- map the immutable legacy auth user ID to a Wanky subject through a reviewed mapping table;
- do not map users by email string alone;
- do not move or extract password hashes unless a reviewed, supported migration path exists;
- do not copy ERS KYC or risk data into the global Protect principal;
- maintain a rollback/cutover plan and preserve the current ERS login path until the migration is tested and approved.

If credentials cannot be migrated safely, require a fresh authentication/enrollment process rather than attempting to reverse or copy password material.

### 9.3 Cutover to Wanky Account

When Account exists:

1. Agree on the issuer and immutable subject mapping.
2. Run a dry-run identity reconciliation using stable identifiers.
3. Resolve duplicates and unlinked identities before users are moved.
4. Provision Account subjects into Protect idempotently.
5. Test status propagation, session revocation and recovery.
6. Pilot with a controlled group and monitor authentication failures and account-linking anomalies.
7. Migrate product clients one at a time with rollback capability.
8. Retire the legacy adapter only after explicit acceptance and a defined rollback window.

## 10. Versioning and compatibility

- Version REST APIs under `/v1` or a documented equivalent.
- Version event schemas independently using `schema_version`.
- Never change `sub` semantics or token claim meanings silently.
- Maintain backward-compatible additions where possible; breaking changes require a migration plan and deprecation window.
- Publish test fixtures and conformance tests for each supported client SDK.
- Record supported protocol/features and provider limitations in a compatibility matrix.

## 11. Error model (illustrative)

Use stable machine-readable codes and safe human-readable messages. Do not leak whether a specific email or phone number exists.

| Code | Meaning |
|---|---|
| `invalid_request` | Missing or malformed protocol request |
| `invalid_client` | Client is unknown, disabled or failed client authentication |
| `invalid_grant` | Code/refresh token is invalid, expired, reused or otherwise unusable |
| `invalid_token` | Resource server received an invalid/expired token |
| `insufficient_scope` | Token does not carry the required scope |
| `account_inactive` | Subject is pending, suspended, disabled or deleted under the lifecycle contract |
| `step_up_required` | Stronger/recent authentication is required |
| `security_service_unavailable` | Required Protect dependency is unavailable; sensitive access must fail closed |

The final protocol responses must follow OAuth/OIDC requirements where those standards define the error format.

## 12. Contract conformance tests

At minimum, create automated tests for:

- stable `iss` + `sub` mapping and no email-based subject identity;
- duplicate and out-of-order lifecycle event handling;
- suspended/disabled/deleted subjects cannot obtain new sessions;
- status change causes refresh-family/session revocation within the agreed bound;
- exact redirect URI matching and PKCE enforcement;
- invalid issuer, audience, signature, expiry and token type are rejected;
- missing/insufficient scope is denied;
- an authenticated user cannot access another user's product resource;
- a client cannot elevate itself by changing profile metadata or token claims;
- refresh-token rotation and reuse detection behave correctly;
- Account/Protect outage behaviour follows fail-safe policy;
- logs and error responses contain no credentials or bearer tokens;
- recovery events trigger the correct notifications and session/credential actions.

## 13. Open contract decisions

| ID | Decision | Must be resolved by |
|---|---|---|
| IC-01 | Final production issuer URL and `sub` generation/ownership | Before Account integration |
| IC-02 | Account-to-Protect transport: synchronous API, event bus/webhook or both | Before lifecycle integration |
| IC-03 | Canonical account status vocabulary and status-transition rules | Before subject provisioning API freeze |
| IC-04 | Access-token format, audiences, claims and lifetimes | Before resource-server SDK freeze |
| IC-05 | Scopes and product-client naming convention | Before first client registration |
| IC-06 | Session revocation propagation target | Before pilot acceptance |
| IC-07 | Email verification ownership/claim propagation | Before registration UX |
| IC-08 | ERS legacy identity mapping and cutover method | Before ERS pilot |
| IC-09 | Account recovery authority, proof requirements and operator roles | Before production |
