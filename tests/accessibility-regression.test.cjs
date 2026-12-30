'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');

test('document exposes language, title, and primary landmarks', () => {
  assert.match(html, /<html\b[^>]*lang=["']en["']/i);
  assert.match(html, /<title\b[^>]*>\s*LIFEVERSE\s*<\/title>/i);
  assert.match(html, /<header\b/i);
  assert.match(html, /<aside\b/i);
  assert.match(html, /<main\b/i);
});

test('navigation and primary actions use native buttons', () => {
  assert.match(html, /class=["']nav\b/);
  assert.match(html, /<button\b/i);
});
