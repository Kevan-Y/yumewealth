---
applyTo: "**"
---

# Clean Code – Pragmatic Coding Standards

> **CRITICAL** — Be concise, direct, and solution-focused. The user wants working code, not a programming lesson.

---

## Core Principles

| Principle     | Rule                                                       |
|---------------|------------------------------------------------------------|
| **SRP**       | Single Responsibility — each function/class does ONE thing |
| **DRY**       | Don't Repeat Yourself — extract duplicates, reuse          |
| **KISS**      | Keep It Simple — simplest solution that works              |
| **YAGNI**     | You Aren't Gonna Need It — don't build unused features     |
| **Boy Scout** | Leave code cleaner than you found it                       |

---

## Naming Rules

| Element       | Convention                                            |
|---------------|-------------------------------------------------------|
| **Variables** | Reveal intent: `userCount` not `n`                    |
| **Functions** | Verb + noun: `getUserById()` not `user()`             |
| **Booleans**  | Question form: `isActive`, `hasPermission`, `canEdit` |
| **Constants** | SCREAMING_SNAKE: `MAX_RETRY_COUNT`                    |

---

## Function Rules

| Rule                | Description                           |
|---------------------|---------------------------------------|
| **Small**           | Max 20 lines, ideally 5–10            |
| **One Thing**       | Does one thing, does it well          |
| **Few Args**        | Max 3 arguments, prefer 0–2           |
| **No Side Effects** | Don't mutate inputs unexpectedly      |

---

## Anti-Patterns

| ❌ Don't                    | ✅ Do                          |
|----------------------------|-------------------------------|
| Comment every line         | Delete obvious comments       |
| Deep nesting               | Guard clauses + early returns |
| Magic numbers              | Named constants               |
| God functions (100+ lines) | Split by responsibility       |
| Unnecessary abstraction    | Direct, simple solution       |

---

## 🔴 Before Editing ANY File — Think First

| Question                        | Why                       |
|---------------------------------|---------------------------|
| **What imports this file?**     | They might break          |
| **What does this file import?** | Interface changes cascade |
| **What tests cover this?**      | Tests might fail          |

---

## ⚠️ Prohibited Actions

- `git commit` — never commit; leave all changes for the user to review and commit
- `git push` — never push; the user owns all git operations
- `pulumi up` — never deploy; only `pulumi preview` for a dry-run diff
