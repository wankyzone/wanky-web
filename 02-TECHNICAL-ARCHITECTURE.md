# Wanky Protect — Technical Architecture v1.0

**Status:** Proposed architecture for founder and engineering review  
**Version:** 1.0  
**Date:** 11 December 2026  
**Related:** [Product Charter](./01-PRODUCT-CHARTER.md) · [Identity Integration Contract](./03-IDENTITY-INTEGRATION-CONTRACT.md) · [Development Roadmap](./04-DEVELOPMENT-ROADMAP.md)

---

## 1. Architecture objective

Design a central security platform that can authenticate principals, issue and validate security assertions, evaluate access policies, manage security sessions, integrate with product resource servers, and create an auditable security record.

The architecture must preserve this ownership split:

- **Wanky Account:** canonical account identity, profile, contact data and account lifecycle.
- **Wanky Protect:** authenticators/credential security, authentication, authorization policy, tokens, sessions, device security signals and security events.
- **Wanky products:** product data, business workflows, domain roles and resource ownership facts.

Protect must be usable before Wanky Account is implemented. During Protect development, use seeded test subjects or a replaceable development/legacy identity adapter. Do not turn the temporary adapter into the permanent identity authority.

## 2. Historical implementation context

Older ERS engineering notes show a `services/api/modules/protect` prototype. It verified a Bearer token through Supabase Auth (`auth.getUser`), fetched an ERS application profile, and attached fields such as user ID, email, role, KYC status, PIN status, risk score and capabilities to request context. The code also contained role-based authorization middleware and Socket.IO authentication integration.

This is useful proof-of-concept experience, but it is **not** the centralized Wanky Protect architecture. It is coupled to ERS profiles and Supabase Auth, and the old `req.user` shape mixes global identity/security context with ERS business attributes. The new platform must separate those concerns. The current ERS repository must be audited before deciding what code, if any, should be reused.

## 3. Logical architecture

```mermaid
flowchart TB
  subgraph Clients[Wanky product clients]
    WEB[Wanky Web]
    ERS[ERS applications]
    CLASS[Wanky Classroom]
    CLOUD[Wanky Cloud]
    AI[Wanky AI]
  end

  subgraph Protect[Wanky Protect]
    EDGE[OIDC / OAuth protocol edge]
    AUTH[Authentication orchestration]
    CRED[Credential and authenticator adapters]
    SESS[Session and token lifecycle]
    POLICY[Authorization and policy engine]
    DEVICE[Device and risk signals]
    ADMIN[Admin control plane]
    AUDIT[Security events and audit]
    CLIENTREG[Product client registry]
  end

  subgraph Shared[Shared dependencies]
    DB[(Security data store)]
    KMS[Key management / KMS]
    NOTIFY[Notification provider adapter]
    OBS[Metrics, logs and traces]
  end

  ACCOUNT[Future Wanky Account]
  LEGACY[Legacy identity adapter / ERS Supabase Auth]
  API[Product APIs / resource servers]

  Clients --> EDGE
  EDGE --> AUTH
  AUTH --> CRED
  AUTH --> SESS
  AUTH --> DEVICE
  EDGE --> CLIENTREG
  POLICY --> SESS
  ADMIN --> CLIENTREG
  ADMIN --> POLICY
  Protect --> DB
  SESS --> KMS
  AUTH --> NOTIFY
  AUDIT --> OBS
  Protect --> AUDIT
  Clients --> API
  API --> POLICY
  API --> SESS
  ACCOUNT <--> Protect
  LEGACY -. temporary migration adapter .-> AUTH
```

The diagram shows logical boundaries, not a requirement to deploy each box as a separate service.

## 4. Proposed deployment approach

### 4.1 Start as a modular platform, not a fleet of microservices

**Recommendation:** begin with a modular monolith or a small number of deployable components with strict module boundaries. A single TypeScript service can host the protocol endpoints, authentication orchestration, token/session operations, authorization API and administration API initially. Separate worker processes can handle notification delivery, event processing and scheduled security tasks if needed.

Do not create independent microservices for every feature before load, isolation, scaling or team ownership justifies them. Security-critical modules must have explicit interfaces and tests even if they share a process.

### 4.2 Logical deployment zones

1. **Public protocol edge:** TLS-only OIDC/OAuth endpoints; strict rate limits; request-size limits; no administrative functionality.
2. **Authenticated runtime services:** token processing, session handling, policy evaluation and client authentication.
3. **Private control plane:** admin APIs and future admin console; strong admin MFA, restrictive network/access controls and complete audit trail.
4. **Data zone:** private security database, cache/queue where required, audit store and backups.
5. **Key custody zone:** signing-key operations through a KMS/HSM-capable service or a vetted managed equivalent. Private signing material must not be stored as ordinary database rows or committed to Git.
6. **Integration zone:** Wanky Account, product resource servers, notification adapters and temporary legacy identity adapters.

Development, test, staging and production must be isolated. Each environment needs separate issuer identifiers, client registrations, databases, secrets, signing keys and redirect URI allowlists.

## 5. Core modules

| Module | Responsibility | Explicitly does not own |
|---|---|---|
| Protocol server | OIDC discovery, authorize, token, JWKS, userinfo and supported logout/revocation endpoints | Product business logic |
| Authentication orchestrator | Selects authentication method, validates challenges, performs step-up and returns assurance context | Canonical user profile |
| Authenticator adapter | Integrates password/passkey/TOTP/security-key or managed provider capabilities | Raw biometric material from user devices |
| Credential lifecycle | Enrollment, replacement, recovery, disablement and authenticator metadata | Account profile or business membership |
| Session service | Creates, rotates, expires, lists and revokes sessions and refresh-token families | Product shopping-cart or application state |
| Token service | Issues/validates tokens, manages keys/JWKS and token revocation strategy | Long-lived secrets in product clients |
| Client registry | Registers trusted Wanky products, redirect URIs, allowed scopes, audiences and client authentication methods | Self-service arbitrary client registration in production |
| Authorization engine | Evaluates scopes, coarse roles, policies, contextual attributes and deny decisions | Product-specific resource facts it cannot authoritatively know |
| Device/risk module | Maintains supported device trust records and bounded risk signals | Invasive device fingerprinting as a substitute for authentication |
| Security event module | Records authentication, session, policy, key, admin and recovery events | General application analytics |
| Admin control plane | Manages clients, policies, privileged operators, key metadata and incident actions | Unauthenticated public access |
| Integration adapters | Connects Account, legacy IdP, product APIs and notification providers | Permanent ownership of external source data |

## 6. Identity and subject model

### 6.1 Canonical identifier

Use an immutable, opaque subject identifier from Wanky Account when available. Identity is represented by the pair:

`(issuer, subject)`

The OIDC `sub` value must be stable and opaque. Do not use email address, phone number, username or display name as the subject key. Those attributes can change and should not be relied upon for account linking.

Before Account exists, the development identity adapter supplies test subject IDs. For an ERS pilot, a legacy adapter may map the immutable legacy identity ID to the Wanky subject identifier through an explicit mapping. Do not silently auto-link accounts because two email strings happen to match.

### 6.2 Subject projection in Protect

Protect may keep a minimal subject projection for security decisions:

- issuer and subject identifier;
- provisioned state and account-status projection;
- creation/update timestamps and contract version;
- security-specific flags or assurance metadata required for enforcement.

Do not copy the full Account profile into Protect. Store only the minimum attributes needed for an authentication or policy decision, and document their source and freshness.

### 6.3 Status handling

Account is authoritative for account lifecycle. Protect consumes status changes and keeps a revocable local projection. Suggested states are `pending`, `active`, `suspended`, `disabled` and `deleted`. A deleted subject identifier must not be reused for a different human.

For a sensitive action, stale or unavailable account status must not be interpreted as active by default. Define a freshness limit and fail-closed behaviour during the detailed design.

## 7. Authentication architecture

### 7.1 Protocol direction

**Proposed:** use OpenID Connect for user authentication and OAuth 2.0 for delegated/API access. Use Authorization Code Flow with PKCE (`S256`) for supported interactive clients. Use exact redirect URI matching and explicit client registration. Do not implement the Implicit Flow or Resource Owner Password Credentials grant.

As of the standards review for this document, OAuth 2.0 Security Best Current Practice is published as RFC 9700. OAuth 2.1 remained an active Internet-Draft (draft-17, updated 30 October 2026), not a finalized RFC; do not make product compatibility depend on draft-only text without recording that decision.

### 7.2 Interactive flow

```mermaid
sequenceDiagram
  participant U as User
  participant C as Wanky client
  participant P as Wanky Protect
  participant A as Wanky Account
  participant R as Product API

  U->>C: Open product / sign in
  C->>P: Authorization request + PKCE challenge + state + nonce
  P->>A: Resolve subject status (or trusted local projection)
  P->>U: Authenticate with enrolled authenticator
  U->>P: Complete passkey/password + required MFA
  P->>P: Evaluate client, assurance and security policy
  P-->>C: Authorization code
  C->>P: Exchange code + PKCE verifier
  P-->>C: ID token + access token (+ rotated refresh token if allowed)
  C->>R: API request with access token
  R->>R: Validate issuer, audience, signature, expiry and scope
  R->>P: Optional policy/introspection/revocation check for high-risk action
  R-->>C: Authorized response or deny
```

### 7.3 Authentication methods

- **Preferred direction:** passkeys/WebAuthn and hardware security keys for phishing-resistant authentication, especially for administrators and high-risk actions.
- **Fallback:** choose the initial fallback method only after usability, recovery and threat review. Passwords, if supported, require a vetted credential implementation, strong rate limits and a modern password-hashing scheme. MFA may use an authenticator app or another supported factor.
- **Email verification:** verification establishes control of a contact channel; it is not equivalent to phishing-resistant MFA.
- **SMS:** do not rely on SMS as the sole high-assurance or privileged-account factor. If it is allowed as a recovery or low-risk fallback, document its limitations and add compensating controls.
- **Recovery:** use controlled recovery with notification, audit, cooling-off or step-up controls appropriate to risk. Recovery must not be weaker than normal authentication in a way that makes MFA bypass trivial.

### 7.4 Step-up authentication

Products may request a stronger authentication context for sensitive actions. Protect evaluates the requested assurance, recent authentication time and allowed authentication methods. A successful step-up should be represented through standard OIDC/OAuth assurance claims or a documented security context, not through an undocumented product-specific boolean.

## 8. Authorization architecture

### 8.1 Two layers of authorization

1. **Central security authorization (Protect):** Is this subject/client allowed to use this product/API scope under the applicable security policy? Is the session active? Is the required assurance level met? Is the account active? Is the client trusted?
2. **Product resource authorization (product):** Does this subject own or have access to this specific record or business operation? For example, ERS must still verify that a client may view a particular errand or that a runner may act on an assigned errand.

A valid token or broad scope does not replace object-level and business-rule authorization inside the product API.

### 8.2 Policy model

**Proposed:** combine role-based grants for coarse product/admin roles with attribute/context-based policy inputs for decisions such as client, action, resource classification, session assurance, device state and risk state.

Policy requirements:

- deny by default;
- explicit allow rules only;
- no trust in client-supplied roles, KYC status, risk scores or account status;
- versioned, reviewable and testable policy changes;
- an audit event for material policy changes and administrative overrides;
- separation of policy author, reviewer and deployer for high-impact policies where practical;
- a clear timeout/fail-closed strategy for required external attributes.

Do not embed broad mutable permission lists in long-lived tokens when immediate permission revocation is required. Keep tokens minimal and define how stale grants are invalidated.

## 9. Token and session architecture

### 9.1 Token types

- **ID token:** tells the registered OIDC client about the authenticated subject; its `aud` is the client ID. It is not an API authorization token.
- **Access token:** grants bounded access to a specific resource-server audience and scopes.
- **Refresh token:** enables an eligible client to obtain a new access token under a managed session/refresh-token family.
- **Service token:** represents an authenticated backend client using an explicitly registered machine-to-machine grant and narrowly limited scopes.

### 9.2 Claims and validation

Access tokens should contain only required claims. A proposed baseline is `iss`, `sub`, `aud`, `exp`, `iat`, `jti`, client identity and narrowly scoped authorization claims. Use assurance/authentication-method claims only when supported and validated. Do not treat `email`, display name, KYC fields, ERS role or arbitrary client metadata as globally trusted access claims.

Every resource server must validate, at minimum:

- expected issuer;
- exact intended audience;
- allowed signature algorithms and signature against a trusted key set;
- expiry and applicable not-before/issued-at constraints;
- token type and client context where required;
- required scopes/permissions;
- account/session revocation or current security policy where the action's risk requires it.

Never accept an unsigned token, select keys from an untrusted token header, or accept an arbitrary issuer/audience.

### 9.3 Lifetime and revocation

Set access-token lifetime, refresh-token lifetime, idle timeout and absolute session lifetime through a documented risk policy. A short-lived access token reduces exposure but does not by itself provide immediate revocation. Decide whether APIs need introspection, a revocation cache, versioned grants, very short token lifetimes or another revocation mechanism.

Refresh tokens should be protected, rotated when used, bound to an eligible client/session and monitored for reuse. Reuse detection should revoke the affected token family and create an incident/security event.

### 9.4 Client storage

- Browser clients should prefer a backend-for-frontend/session-cookie pattern where suitable, using `Secure`, `HttpOnly`, appropriate `SameSite`, CSRF protection and strict origin controls.
- Native clients should store refresh credentials only in platform-protected storage such as iOS Keychain or Android Keystore-backed storage.
- Do not store long-lived bearer credentials in browser `localStorage` as the default production design.
- Never expose client secrets or private signing keys in browser/mobile applications.

## 10. Proposed security data model

The following is a logical model, not an approved SQL schema. Normalize, index, partition and retention-design it only after the provider/hosting decisions and threat model are completed.

| Entity | Purpose | Sensitive-data rule |
|---|---|---|
| `subjects` | Minimal reference to `(issuer, sub)` and lifecycle projection | No full profile mirror |
| `authenticators` | Passkey/security-key identifiers, provider references, status and timestamps | Keep private key material on authenticators or with vetted provider; no private key in DB |
| `authenticator_challenges` | Short-lived challenge and ceremony state | Single-use, expiry-bound, not reusable as credentials |
| `sessions` | Security session metadata, client, device reference, assurance and revocation state | No raw access/refresh token values |
| `refresh_token_families` | Rotation, reuse detection and family revocation metadata | Store only a safe hash/representation of secrets where local storage is required |
| `oauth_clients` | Product client registration and allowed grants/scopes | Client secret hashes or external secret references; no client secret in source control |
| `redirect_uris` | Exact registered redirect URI allowlist | No wildcard production redirect patterns |
| `scopes` and `policies` | Security permissions and policy definitions/versions | Version and audit changes |
| `policy_assignments` | Approved subject/client/service grants | Record authoritative source and effective dates |
| `signing_key_metadata` | Key IDs, algorithms, lifecycle and KMS references | Private key remains in KMS/HSM-capable custody |
| `security_events` | Append-oriented authentication, policy, session, recovery and admin events | Redact secrets and minimize PII |
| `device_records` | Explicitly registered devices and trust state | Avoid excessive fingerprinting; provide retention and revocation |
| `integration_outbox` | Reliable delivery of lifecycle/security events | Idempotent event IDs; no secrets in payload |

Possible supporting entities include consent records, service accounts, recovery cases, risk signals, rate-limit counters and client secret versions. They are not all required for the first build.

## 11. Key management and secrets

- Use a managed KMS/HSM-capable service or an independently reviewed key-management solution for production signing operations.
- Keep private key material out of Git, logs, database dumps and developer workstations.
- Publish only public verification keys through JWKS.
- Support key IDs (`kid`), overlapping key rotation windows, emergency key revocation and documented recovery.
- Separate signing keys by environment and purpose.
- Rotate product client credentials and service credentials; define owners and expiry.
- Store application secrets in a dedicated secret manager, not in source code or committed `.env` files.
- Test key rotation and disaster recovery before production.

## 12. Device trust and risk signals

Device trust should be based on explicit registration and security evidence where supported, not on opaque fingerprinting as a substitute for user identity. Signals may include authenticator-bound keys, recently used device state, anomalous login patterns, IP/network changes and rate-limit behaviour.

Risk scoring must be explainable enough to support review and incident response. In v1, risk may trigger additional authentication, notification, temporary restriction or human review. Do not make irreversible or high-impact automated decisions solely from an unvalidated opaque score.

## 13. Security events, audit and observability

Record events such as:

- authentication success/failure and MFA/step-up outcomes;
- authenticator enrollment, replacement, removal and recovery;
- session creation, refresh, expiry, revocation and reuse detection;
- authorization allow/deny decisions where audit is required;
- client registration and redirect/scope changes;
- policy changes and privileged administration;
- signing-key lifecycle events;
- Account subject provisioning, suspension, restoration and deletion;
- incident and emergency-access actions.

Every security event should have a stable event ID, timestamp, event type, outcome, actor/subject reference where known, client, correlation ID and a bounded redacted context. Do not log passwords, raw bearer tokens, refresh tokens, OTPs, recovery codes, private keys or full credential payloads.

Define retention, access, export, deletion and tamper-resistance controls. Audit readers should be separately permissioned from ordinary product operators.

## 14. Threat model baseline

| Threat | Example | Required control direction |
|---|---|---|
| Credential stuffing | Automated reuse of leaked passwords | Rate limits, breached-password screening if passwords are used, risk controls, passkeys/MFA |
| Phishing / adversary-in-the-middle | Attacker captures credentials or codes | Prefer WebAuthn/passkeys and phishing-resistant admin MFA; avoid weak fallback paths |
| Token theft/replay | Access or refresh token is stolen | Short exposure window, refresh rotation/reuse detection, protected storage, optional sender-constrained tokens for higher-risk clients |
| Redirect/code interception | Authorization code or response is intercepted | Authorization Code + PKCE, exact redirect URI matching, state/nonce and correct client validation |
| Account takeover through recovery | Attacker exploits email/SMS or support recovery | Strong recovery proof, notifications, audit, risk-based delay/step-up, independent recovery options |
| Privilege escalation | Client supplies `role=admin` or product trusts a mutable claim | Server-side authoritative grants, deny-by-default policy evaluation, no role from client metadata |
| Broken object-level authorization | User changes an ID to access another user's resource | Product API checks object ownership and business rules on every sensitive resource access |
| Malicious client registration | Attacker adds a redirect URI or broad scope | Restricted admin access, exact allowlists, dual review for high-impact changes, full audit |
| Admin compromise | One administrator changes policies or keys | Phishing-resistant MFA, least privilege, separate admin roles, break-glass alerts and separation of duties |
| Signing-key compromise | Attacker forges tokens | KMS/HSM, access controls, rotation, emergency key revocation and incident runbook |
| Service outage / dependency failure | Identity provider, DB or notification service unavailable | Graceful dependency handling, no fail-open on high-risk decisions, tested backups and recovery |
| Event-log tampering | Attacker deletes evidence | Append-oriented storage, restricted writers, retention controls and independent backups |
| Operational lockout | Founder loses one SIM, device or mailbox | Multiple protected admin paths, hardware security keys, recovery codes stored offline, named recovery process and tested break-glass account |
| API abuse / resource exhaustion | Attackers trigger costly OTP or policy requests | Per-client and per-subject rate limits, quotas, abuse detection and cost controls |

This is a starter threat model, not a formal security assessment. Update it after deployment topology, authentication provider and data classification are selected.

## 15. Availability, recovery and operational security

- Separate platform operator roles from user/account roles.
- Maintain at least two independently recoverable privileged access paths before production; neither should depend on the same SIM, device or mailbox.
- Use hardware-backed phishing-resistant authenticators for privileged administration where supported.
- Create a break-glass procedure with limited scope, time-bound use, strong notification and mandatory post-use review.
- Store emergency recovery material offline in controlled custody; do not store it only in the system it is meant to recover.
- Test backup restoration, signing-key rotation/recovery, database recovery and admin lockout scenarios.
- Keep an owner and response playbook for identity-provider outages, KMS outages, suspected key compromise, data exposure and abuse spikes.
- Define availability, recovery time objective (RTO) and recovery point objective (RPO) before production. Do not claim an SLA until measured and approved.

## 16. API surface (proposed)

The exact endpoint paths and versions must be finalized in an API specification before implementation. The logical surface is:

### OIDC/OAuth protocol endpoints

- `/.well-known/openid-configuration`
- `/.well-known/jwks.json`
- `/oauth2/authorize`
- `/oauth2/token`
- `/oauth2/revoke`
- `/oauth2/introspect` (only if the selected token strategy requires it)
- `/userinfo`
- `/connect/logout` or a documented OIDC logout mechanism

### Protect management and integration APIs

- `/v1/clients` — approved client registration and lifecycle (restricted admin/control plane)
- `/v1/policies` — policy read/change and versioning (restricted)
- `/v1/sessions` and `/v1/sessions/{session_id}` — session view/revocation for authorized callers
- `/v1/subjects/{subject_id}/status` — internal lifecycle projection/update, never public self-service
- `/v1/security-events` — filtered audit/event access for authorized operators
- `/v1/devices` — device registration and revocation where supported
- `/v1/service-clients` — machine-to-machine client management (restricted)

Do not expose the management API on the same public surface or with the same permissions as ordinary user protocol endpoints without explicit network and authorization controls.

## 17. Standards and security verification baseline

These are authoritative references and design benchmarks; citing them does not mean Wanky Protect is certified or compliant.

| Reference | Use in Wanky Protect |
|---|---|
| [NIST SP 800-63-4 Digital Identity Guidelines](https://www.nist.gov/publications/nist-sp-800-63-4-digital-identity-guidelines) and [SP 800-63B-4](https://csrc.nist.gov/pubs/sp/800/63/b/4/final) | Authentication assurance, authenticator lifecycle, enrollment and recovery design |
| [IETF RFC 9700 — OAuth 2.0 Security Best Current Practice](https://datatracker.ietf.org/doc/html/rfc9700) | Current OAuth security practices and deprecated insecure patterns |
| [OpenID Connect Core 1.0, errata set 2](https://openid.net/specs/openid-connect-core-1_0.html) | Federated authentication, ID tokens, claims and Authorization Code Flow |
| [W3C WebAuthn Level 3 Recommendation (25 August 2026)](https://www.w3.org/TR/webauthn-3/) | Passkeys and public-key authenticator ceremonies |
| [IETF RFC 9449 — DPoP](https://datatracker.ietf.org/doc/html/rfc9449) | Optional sender-constrained token protection for clients where supported |
| [OWASP ASVS 5.0.0](https://asvs.owasp.org/) | Security control requirements and verification checklist |
| [OWASP API Security Top 10 2023](https://owasp.org/www-project-api-security/) | API-specific threat coverage including broken object/function authorization, authentication and resource consumption |

OAuth 2.1 status note: the IETF Datatracker showed `draft-ietf-oauth-v2-1-17` as an active Internet-Draft updated 30 October 2026. Treat RFC 9700 and finalized protocol specifications as the stable normative baseline; follow OAuth 2.1 progress and review before adopting its eventual final version.

## 18. Open technical architecture decisions

| ID | Decision | Options to evaluate | Gate |
|---|---|---|---|
| ADR-001 | Authentication engine strategy | Adopt a mature provider; self-host a mature identity server; build only Wanky-specific orchestration around a provider; custom credential engine only with strong justification | Before credential implementation |
| ADR-002 | Primary data/storage platform | Managed Postgres/Supabase or another managed Postgres; hosting and backup requirements | Before schema baseline |
| ADR-003 | Access-token format | Signed JWT with short lifetime and revocation strategy; opaque token with introspection; carefully scoped hybrid | Before token API freeze |
| ADR-004 | Authorization model | RBAC + ABAC/policy engine; policy language and ownership | Before permissions implementation |
| ADR-005 | First authenticator set | Passkeys, hardware security keys, password fallback, TOTP or provider-supported alternatives | Before authentication UX |
| ADR-006 | Key custody | Cloud KMS/HSM-capable service, key algorithms and rotation procedure | Before production signing |
| ADR-007 | Security event retention | Event classes, retention periods, deletion rules, access and cost | Before production logging |
| ADR-008 | Hosting and isolation | Wanky Cloud hosting vs managed platform; public/private control-plane boundaries | Before deployment design |
| ADR-009 | First pilot identity source | Development fixtures, legacy ERS Supabase Auth adapter, then Wanky Account | Before pilot |
| ADR-010 | External customer tenancy | Internal Wanky product clients only vs future external tenants | Before data model freeze |

## 19. Architecture decision record requirements

Each approved decision should record: ID, date, status, context, decision, alternatives considered, security/privacy consequences, migration/rollback implications and affected contract versions. Do not silently convert a proposal in this document into an implementation requirement.
