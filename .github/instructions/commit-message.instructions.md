---
applyTo: "**"
---

# Commit Message Convention

## Format

```
<emoji> <type>[(<scope>)][!]: <short description>

[optional body]

[optional footer(s)]
```

## Types & SemVer Correlation

| Type       | When to use                                      | SemVer |
|------------|--------------------------------------------------|--------|
| `feat`     | New feature                                      | MINOR  |
| `fix`      | Bug fix                                          | PATCH  |
| `refactor` | Code change that is not a fix or feature         | —      |
| `chore`    | Maintenance, tooling, config, dependencies       | —      |
| `docs`     | Documentation only                               | —      |
| `test`     | Adding or updating tests                         | —      |
| `perf`     | Performance improvement                          | PATCH  |
| `style`    | Formatting, naming, whitespace (no logic change) | —      |
| `ci`       | CI/CD pipeline changes                           | —      |
| `infra`    | Infrastructure / Pulumi changes                  | —      |

## Emojis

| Emoji | Meaning             | Common type          |
|-------|---------------------|----------------------|
| ✨     | New feature         | `feat`               |
| 🐛    | Bug fix             | `fix`                |
| ♻️    | Refactor            | `refactor`           |
| 🔧    | Config / tooling    | `chore`              |
| 📦    | Dependency update   | `chore` / `build`    |
| 📝    | Documentation       | `docs`               |
| ✅     | Tests               | `test`               |
| ⚡     | Performance         | `perf`               |
| 💄    | Style / UI polish   | `style`              |
| 🚀    | Deployment / CI     | `ci`                 |
| 🏗️   | Infrastructure      | `infra`              |
| 💥    | Breaking change     | any + `!`            |

## Scope

| Scope   | Description                    |
|---------|--------------------------------|
| `app`   | Frontend (`app/`)              |
| `core`  | Backend Lambda (`services/core/`) |
| `api`   | API Gateway (`services/api/`)  |
| `sdk`   | Shared SDK (`packages/sdk/`)   |
| `deps`  | Dependency updates             |
| `ci`    | CI/CD workflows                |

## Rules

- **Emoji**: REQUIRED — must be the very first character
- **Subject line**: max 72 characters, imperative mood, no period at the end
- **No** `git commit` from agents — leave all commits to the user
