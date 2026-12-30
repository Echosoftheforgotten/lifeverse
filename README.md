# LifeVerse

**Copyright (c) 2026 LifeVerse. All rights reserved.**

**LIFEVERSE v29 · Ultimate Expansion**

LifeVerse is a browser-based life simulation. It lets players create a character and progress through a simulated life with activities such as education, work, relationships, family, money, goals, events, and long-term legacy systems. Regular school runs from age 5 through 17 and is marked complete at age 18; university and other education options remain separate.

## Run LifeVerse

The application is a self-contained HTML page.

1. Open `index.html` in a current desktop or mobile browser.
2. Use the start screen to create a character.
3. Navigate through the in-game sections to explore the simulation.
4. Use the in-game Save and Load controls to preserve or restore a game.

No Node.js installation, package manager, database, or build step is required to play the current version. Node.js 22 or later is only needed to run the repository regression tests.

## Saves and browser storage

LifeVerse stores game state in browser-managed local storage. This means saves belong to the browser profile and origin in which they were created. They are not automatically synchronized between devices, browsers, profiles, or different hosting origins.

Browser data can be cleared or become unavailable because of storage limits or privacy settings. Use the in-game export/backup option where available before clearing site data or moving to another browser.

## Project structure

- `index.html` — complete application page, styling, simulation logic, and UI.
- `.github/ISSUE_TEMPLATE/` — structured bug and feature reports.
- `.github/workflows/ci.yml` — automated source and regression checks.
- `docs/` — user, architecture, privacy, testing, and release guidance.
- `tests/` — dependency-free Node.js checks.

## Development and tests

The application is intentionally kept as a single HTML file. Make focused edits, preserve the existing save format, and test the affected gameplay path in a browser.

Run all automated checks from the repository root:

```bash
node --test tests/*.test.cjs
```

GitHub Actions runs the suite on Node.js 22 and 24 for pushes and pull requests. Automated checks are not a substitute for testing the game in a real browser.

## Policies and support

- [Accessibility](ACCESSIBILITY.md)
- [Code of Conduct](CODE_OF_CONDUCT.md)
- [Contributing](CONTRIBUTING.md)
- [Security](SECURITY.md)
- [License and permissions](LICENSE)
- [Documentation index](docs/README.md)
- [Release notes](CHANGELOG.md)

Use public issues for ordinary bugs and feature ideas. Never publish private save data or credentials. Report potential security vulnerabilities privately through the repository's GitHub Security reporting channel.
