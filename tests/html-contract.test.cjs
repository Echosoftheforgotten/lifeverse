'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');

test('LifeVerse provides a valid HTML document shell', () => {
  assert.match(html, /<!doctype html>/i);
  assert.match(html, /<html\b[^>]*lang=["']en["']/i);
  assert.match(html, /<meta\s+charset=["']utf-8["']/i);
  assert.match(html, /<meta\s+name=["']viewport["']/i);
  assert.match(html, /<title>\s*LIFEVERSE\s*<\/title>/i);
  assert.match(html, /<header\b/i);
  assert.match(html, /<main\b/i);
  assert.match(html, /<aside\b/i);
  assert.doesNotMatch(html, /\}\s*\.\s*<\/style>/i, 'stylesheet must not end with an isolated selector token');
});
