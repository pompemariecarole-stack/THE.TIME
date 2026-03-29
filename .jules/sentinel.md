## 2025-03-29 - Initial Security Baseline
**Vulnerability:** Lack of basic security infrastructure (no .gitignore, no dependency auditing).
**Learning:** Even a documentation-only repository should have a security baseline to prevent accidental secret leaks and enable future security scanning.
**Prevention:** Establish a standard security-focused .gitignore and a package.json for pnpm audit as the first step in any new repository.
