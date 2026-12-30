# Testing

## Automated checks

Install Node.js 22 or later. From the repository root, run:

```bash
node --test tests/*.test.cjs
```

The tests use Node's built-in test runner and do not require npm dependencies. They check the HTML shell, parse every inline JavaScript block, verify selected persistence contracts, check basic accessibility structure, and validate documentation links.

GitHub Actions runs the same suite on Node.js 22 and 24.

## Manual checks

For a meaningful gameplay change, open `index.html` and test the affected feature in a real browser. Include save/load checks for any state change and keyboard/zoom checks for UI changes.

Automated tests cannot prove that every simulation path or browser integration works.
