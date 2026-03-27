## 2025-03-27 - Security Baseline Establishment
**Vulnerability:** Risk of accidental secret exposure (e.g., .env, .key files) and lack of automated dependency auditing in a new repository.
**Learning:** Even documentation-only or early-stage repositories require a foundational security baseline (.gitignore and package.json) to prevent data leaks and enable security tooling like `pnpm audit`.
**Prevention:** Always initialize new repositories with a comprehensive .gitignore targeting secrets/environment files and a package.json with auditing scripts.
