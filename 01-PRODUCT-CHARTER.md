# Wanky Protect — Product Charter v1.0

**Status:** Foundational draft for founder review  
**Version:** 1.0  
**Date:** 11 December 2026  
**Product owner:** Wanky Technologies

---

## 1. Executive summary

Wanky Protect is the security and protection layer for the Wanky ecosystem. It provides shared security capabilities so that Wanky products do not each invent their own authentication, authorization, session handling, device controls, security monitoring and recovery processes.

The agreed product sequence is:

1. Build Wanky Protect as the security foundation.
2. Build Wanky Account as the canonical identity and account-management product.
3. Integrate Wanky Account and the wider Wanky products with Wanky Protect through documented, versioned interfaces.

This sequence is intended to prevent Wanky Account from becoming a second, competing security system. It does **not** mean Wanky Protect should own users' profile data or become the system of record for every product's business permissions and data.

**Positioning statement:** Wanky Protect provides the security controls that establish, evaluate, enforce and audit access across Wanky products.

## 2. Vision

A Wanky ecosystem in which every product relies on a consistent, centrally governed security foundation, while retaining ownership of its own product data and business rules.

## 3. Mission

Build and operate a dependable security platform that protects Wanky users, product services and company operations through strong authentication, explicit authorization, resilient session and credential management, policy enforcement, threat signals, auditability and safe recovery.

## 4. Founding problem

Wanky Protect has two related problem areas:

### 4.1 Ecosystem security fragmentation

Without a shared security layer, individual products can implement different login flows, authorization rules, token lifecycles, session-revocation behaviour, device controls, admin protections and audit practices. This creates inconsistent security and multiplies the work required to maintain and improve it.

### 4.2 Operational single points of failure

Earlier Wanky engineering notes record an account-recovery disruption associated with loss of access to a SIM-dependent primary account. That experience exposed how company-critical systems can become dependent on one personal identity, one phone number or one recovery route.

Wanky Protect must address operational continuity as well as end-user login security. The platform's administrative access, break-glass procedures, key custody and recovery processes must not depend on one person, one device or one telecom account.

## 5. Product outcomes

Wanky Protect should deliver these outcomes over time:

1. **Consistent authentication:** a product can delegate authentication to a shared, standards-based security service.
2. **Consistent authorization:** product APIs can obtain reliable security decisions using explicit scopes, policies and trusted context.
3. **Credential and authenticator protection:** users can enroll, manage, replace and revoke authenticators safely.
4. **Session control:** users and authorized administrators can inspect and revoke sessions, with predictable expiry and recovery behaviour.
5. **Device-aware security:** supported products can use registered-device and risk signals without relying on invasive fingerprinting as an identity proof.
6. **Auditable enforcement:** important authentication, authorization, administrative and recovery actions produce protected security events.
7. **Operational resilience:** privileged access and emergency recovery have multiple independently protected paths.
8. **Reusable integration:** Wanky products integrate through stable, versioned APIs, SDKs and protocol contracts.

## 6. Target users and stakeholders

| User or stakeholder | Need | Wanky Protect value |
|---|---|---|
| End user | Sign in and protect access to Wanky products | Reliable authentication, MFA/passkeys, session visibility and recovery |
| Product engineer | Integrate product APIs with central security | OIDC/OAuth, SDKs, middleware, JWKS and documented contracts |
| Product owner | Control which users and services may access product capabilities | Central policy controls plus product-owned resource authorization |
| Security administrator | Manage security posture and respond to incidents | Admin console/API, policy management, events and session controls |
| Incident responder | Understand and contain suspicious activity | Correlated audit events, revocation and documented response procedures |
| Wanky platform operator | Keep identity and access services available | Resilience, key management, backups, monitoring and recovery |

## 7. Product boundaries and ownership

These boundaries are foundational and must remain explicit.

| Domain | Wanky Protect owns | Another system owns |
|---|---|---|
| Canonical account identity | A secure reference to the subject and required security projection | **Wanky Account:** canonical account ID, profile, contact details and account lifecycle |
| Authentication | Authentication orchestration, credentials/authenticators or the selected trusted credential provider, MFA, assurance and authentication events | Wanky Account owns the account record and initiates account lifecycle changes |
| Authorization | Security policies, OAuth scopes, client permissions and security decision enforcement | Each product owns resource data, business rules and resource facts such as whether an ERS user owns an errand |
| Sessions and tokens | Security sessions, refresh-token lifecycle, token issuance, revocation, signing-key lifecycle | Product clients store tokens only in platform-appropriate secure storage and consume them safely |
| Device security | Registered-device security records, trust signals and device/session revocation | Device OS owns hardware-backed keys and platform security mechanisms |
| Threat and audit | Security events, risk signals, policy decisions and security audit records | Product services emit domain events and retain product-specific operational records |
| Product entitlements | Security-side evaluation of trusted product grants presented by an authoritative source | Wanky Account or a future entitlement service owns account-to-product membership and subscription facts |
| KYC and business verification | May consume a trusted verification assertion where relevant to a security decision | ERS or the relevant product owns its KYC workflow and business verification record unless a separate shared verification product is approved |

### 7.1 The defining rule

**Wanky Account knows who the account is. Wanky Protect determines whether a principal has authenticated and whether the requested access is permitted under security policy. The consuming product remains responsible for its business-domain authorization.**

Authentication and authorization must not be collapsed into a single boolean. A valid login does not automatically authorize access to every product, API or resource.

## 8. Proposed v1 product scope

The v1 scope is a first internal-ready security platform, not a full commercial identity-and-access-management service for external organizations.

### 8.1 Core capabilities

- OIDC/OAuth-based authentication and federation for registered Wanky product clients.
- Authorization Code Flow with PKCE for supported interactive clients.
- A vetted authentication engine/provider or an explicitly approved credential implementation; this provider decision remains open.
- Initial authenticator support selected after provider evaluation. Passkeys/WebAuthn are the preferred phishing-resistant direction; a safe fallback and account recovery path must also be designed.
- Multi-factor and step-up authentication for sensitive actions and privileged operations.
- Token issuance, validation, refresh, revocation and signing-key rotation.
- Session listing, per-session revocation and revoke-all capability.
- Product client registry with exact redirect URI allowlists, scopes and environment separation.
- Coarse-grained RBAC and context-aware authorization policy evaluation.
- Security event and audit trail for material security and administrative actions.
- Service-to-service authentication for trusted Wanky backend clients.
- Admin bootstrap, emergency access, recovery and incident-response controls.
- Developer-facing integration guide, API contract and reusable validation middleware/SDK.

### 8.2 Initial internal pilot

The first pilot should be limited to Wanky-controlled products and environments. ERS is a potential early integration because historical ERS engineering work already contains Wanky Protect middleware concepts. That existing code must be audited before it is reused; it is not automatically the target architecture.

A development identity adapter and non-production test subjects will allow Wanky Protect to be built before Wanky Account exists. No production user identity system should be created inside Protect merely to make the development sequence convenient.

## 9. Explicitly out of scope for v1

- Becoming the owner of canonical user profiles, names, addresses, contact data or account lifecycle.
- Rebuilding ERS business authorization, KYC case management, runner verification, payments or errand ownership rules.
- Building a general-purpose public identity provider for unrelated third-party companies.
- Full enterprise workforce IAM, HR provisioning and complex organization administration.
- Full SIEM, endpoint detection and response, antivirus or network-security appliances.
- Automated fraud decisions based on opaque or unreviewable risk scores.
- Biometric data collection or storage by Wanky Protect. Passkeys may use local device biometrics through the platform authenticator; the biometric remains on the device/authenticator.
- A bespoke cryptographic protocol or home-grown replacement for established OAuth/OIDC/WebAuthn standards.
- A broad microservices deployment before measurable scale or operational need exists.

## 10. Product principles

1. **Security by default:** unsafe or ambiguous requests are denied; secure settings are defaults.
2. **Standards before invention:** use well-reviewed protocols and implementations; do not invent token formats or authentication cryptography.
3. **Least privilege:** users, administrators, product clients and service accounts receive only the access needed.
4. **Phishing resistance:** prioritize passkeys/security keys for privileged access and progressively adopt phishing-resistant user authentication.
5. **Identity separation:** Protect references canonical subjects; it does not become the account-profile database.
6. **Product boundary discipline:** central security controls must not erase product ownership of business facts and resource authorization.
7. **Privacy minimization:** collect and retain only security data required for a defined purpose.
8. **Observable decisions:** important allow/deny decisions and security changes are explainable and auditable without logging secrets.
9. **Resilient operations:** no single phone number, mailbox, founder account, hardware key or administrator is the only recovery route.
10. **Modular simplicity:** begin with clear modules and trust boundaries; split services only when required by scale, security isolation or team ownership.
11. **Fail safely:** if an authority required for a high-risk decision is unavailable or stale, do not silently grant access.
12. **Documented decisions:** material changes require ADRs and contract/version updates.

## 11. Security and privacy commitments

- Never store plaintext passwords, access tokens, refresh tokens, recovery codes or private signing keys.
- Never trust client-supplied roles, account states, assurance levels or authorization claims.
- Never use email address as the durable subject identifier.
- Never put secrets, bearer tokens, OTPs, recovery codes or full authentication payloads into logs.
- Require strong protection for administrators, service clients, signing keys and deployment access.
- Make suspension, disablement and session revocation testable and observable.
- Establish retention, deletion and access controls for security events before production.
- Conduct threat modelling and security verification before public or ecosystem-wide launch.

## 12. Success measures

Targets below are proposed measurement categories. Numeric SLOs and thresholds must be agreed after provider selection, workload modelling and the first pilot.

| Dimension | Measure |
|---|---|
| Reliability | Authentication and token-service availability; failure rate by dependency |
| Performance | p50/p95 authorization and token validation latency |
| Security | MFA/passkey adoption, suspicious login rates, credential-stuffing controls and unresolved high-severity findings |
| Revocation | Time from account disablement/session revocation to effective denial across connected APIs |
| Recovery | Successful, audited recovery without reliance on one phone/SIM or one mailbox |
| Integration | Time to integrate a new Wanky product; contract-test pass rate |
| Operations | Mean time to detect and contain a security incident; backup-restore test results |
| Quality | ASVS-mapped verification coverage, automated security-test results and independent review findings |

## 13. Dependencies and assumptions

- Wanky Account will be the canonical identity/account-management product when developed.
- Wanky products must register as clients and identify their resource-server audiences before receiving tokens.
- A trusted identity lifecycle interface is required so Account can provision, suspend, reactivate and deprovision subjects in Protect.
- A notification provider will be needed for selected verification and recovery flows; vendor selection is open.
- A managed key service/KMS or equivalent protected key custody mechanism is required before production signing keys are issued.
- The first release is internal to Wanky products. External customer tenancy and federation requirements are not assumed.
- The roadmap is a phase sequence, not a calendar commitment. The broader ERS delivery priority is not changed by this document alone.

## 14. Open product decisions

| ID | Decision | Why it matters | Required before |
|---|---|---|---|
| PC-01 | Is v1 strictly internal, or does it include selected external partners? | Changes tenant, client-registration and support requirements | Scope freeze |
| PC-02 | Which authentication methods ship in the first pilot? | Determines UX, recovery and provider requirements | Provider selection |
| PC-03 | Which Wanky product is the first pilot client? | Gives the architecture a real integration target | Pilot planning |
| PC-04 | Which admin roles and emergency recovery owners are required? | Prevents operational single points of failure | Before admin access is enabled |
| PC-05 | What security-event retention and privacy policy applies? | Determines storage, cost, access and deletion controls | Before production data |

## 15. Definition of product readiness

Wanky Protect is not ready for ecosystem-wide production merely because a login screen works. It must demonstrate:

- A documented and tested identity/subject contract.
- Standards-conformant OIDC/OAuth flows and secure client registration.
- Reliable authentication, session, token and revocation behaviour.
- Enforced authorization at both function and resource boundaries.
- Secure administrative access, key custody and recovery.
- Audit trails and operational monitoring with secret redaction.
- Threat-model review and security verification with no unresolved critical/high-risk findings accepted without an explicit risk owner and mitigation plan.
- A successful pilot integration and tested failure/recovery procedures.
