# Contributing

Thanks for helping improve LifeVerse.

## Before making a change

1. Check existing issues and discussions for related work.
2. Keep changes focused and explain the player-facing reason.
3. Preserve compatibility with existing save data unless a migration is included.
4. Avoid adding dependencies or converting the single-file app to a build system without a clear need.

## Validation

Use Node.js 22 or later and run:

```bash
node --test tests/*.test.cjs
```

Then open `index.html` in a browser and test the affected gameplay path. For save-related changes, test creating, saving, loading, and exporting a game when that feature is available.

## Pull requests

Include a summary, reproduction or validation steps, screenshots only when useful, and notes about save compatibility, accessibility, and browser support. Never include private saves, personal data, or secrets.
