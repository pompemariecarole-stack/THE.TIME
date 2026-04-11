# Sentinel's Journal

This journal contains CRITICAL security learnings from working on THE.TIME.

## 2025-05-14 - Security Baseline Established
**Vulnerability:** Risk of accidental exposure of secrets and sensitive metadata due to missing `.gitignore`.
**Learning:** Even documentation-only repositories need a security baseline to prevent accidental leaks during early development.
**Prevention:** Implement a standard security-focused `.gitignore` as a first step in any new repository.
