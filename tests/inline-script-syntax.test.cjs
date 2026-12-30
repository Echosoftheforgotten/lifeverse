'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const path = require('node:path');
const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const scripts = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)];

test('every inline script parses as classic JavaScript', () => {
  assert.ok(scripts.length > 0, 'Expected inline application scripts');
  for (let index = 0; index < scripts.length; index++) {
    assert.doesNotMatch(scripts[index][1], /\bsrc\s*=/i, 'External script tags are not inline script blocks');
    assert.doesNotThrow(
      () => new vm.Script(scripts[index][2], { filename: `index.html:inline-script-${index + 1}` }),
      `Inline script ${index + 1} must parse`
    );
  }
});
