# Release checklist

- [ ] Bump the visible application version for every release/update and keep the README and CHANGELOG version references in sync.
- [ ] Confirm the application version label and release notes.
- [ ] Run `node --test tests/*.test.cjs` on Node.js 22 and 24.
- [ ] Open the page in a current Chromium-based browser and Firefox.
- [ ] Check character creation, navigation, age progression, and representative simulation actions.
- [ ] Test save, load, and export/backup behaviour.
- [ ] Confirm existing saves remain compatible or document the migration.
- [ ] Check keyboard focus, dialogs, and a narrow viewport.
- [ ] Review changed files for credentials, private data, and accidental generated artifacts.
- [ ] Verify the GitHub Pages deployment after publishing.
