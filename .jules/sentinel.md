# Sentinel's Journal

## 2026-05-12 - Security Baseline: .gitignore and Disclosure Policy
**Vulnerability:** Accidental exposure of secrets and lack of a secure reporting channel.
**Learning:** In documentation-only states, security hygiene starts with preventing secret leaks via .gitignore and establishing a responsible disclosure policy in the README. Avoiding broad .env* wildcards ensures .env.example remains visible for developers while protecting sensitive local variants.
**Prevention:** Always implement a specific .gitignore and a 'Sécurité' section in the project's primary interface (README) from the start.
