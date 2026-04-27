# Sentinel's Journal

## 2026-04-27 - Establishing Security Baseline with .gitignore
**Vulnerability:** Risk of accidental exposure of secrets (API keys, credentials) and sensitive metadata due to missing .gitignore.
**Learning:** In early-stage repositories, the absence of a .gitignore is a high-risk security gap as it facilitates the accidental commitment of environment variables and local secrets.
**Prevention:** Always initialize a comprehensive .gitignore covering secrets, dependencies, build artifacts, and OS-specific files as a foundational security measure.
