## 2026-03-26 - Reliable Markdown Navigation
**Learning:** Emojis in Markdown headers (e.g., ## 🌟 Introduction) are often stripped by renderers when generating anchor slugs. Using the emoji in the Table of Contents link (e.g., [# 🌟 Introduction](#-introduction)) will break navigation on most platforms like GitHub.
**Action:** Always use clean slugs in Table of Contents links that exclude emojis, even if the header itself contains them (e.g., [Introduction](#introduction) for ## 🌟 Introduction).
