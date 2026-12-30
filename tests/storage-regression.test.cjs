'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');

test('save, load, and export paths remain present', () => {
  for (const name of ['saveGame', 'loadGame', 'exportGame']) {
    assert.match(html, new RegExp(`function\\s+${name}\\s*\\(`), `Missing ${name}`);
  }
  assert.match(html, /localStorage\.(?:getItem|setItem)/);
  assert.match(html, /LIFEVERSE_V6_SLOT_/);
  assert.match(html, /LIFEVERSE_CORRUPT_BACKUP/);
});

test('save and load controls remain wired into the interface', () => {
  assert.match(html, /onclick=["']saveGame\(\)["']/i);
  assert.match(html, /onclick=["']loadGame\(\)["']/i);
});
