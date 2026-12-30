'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');

test('School has its own navigation destination and classmates/teachers panels', () => {
  assert.match(html, /onclick=["']showPage\('school',this\)["']/i);
  assert.match(html, /<section\s+id=["']school["']\s+class=["']page["']/i);
  assert.match(html, /id=["']schoolStatus["']/i);
  assert.match(html, /id=["']classmates["']/i);
  assert.match(html, /id=["']teachers["']/i);
});

test('the main render function renders School independently from Education', () => {
  const start = html.indexOf('function render(){');
  const end = html.indexOf('function saveGame(){', start);
  assert.ok(start >= 0 && end > start, 'Expected to find the main render function');
  const render = html.slice(start, end);

  assert.match(render, /if\s*\(\s*LV_ACTIVE\(["']education["']\)\s*\)\s*renderUniversities\(\)\s*;/);
  assert.match(render, /if\s*\(\s*LV_ACTIVE\(["']school["']\)\s*\)\s*renderSchool\(\)\s*;/);
  assert.doesNotMatch(
    render,
    /if\s*\(\s*LV_ACTIVE\(["']education["']\)\s*\)\s*\{\s*renderUniversities\(\)\s*;\s*renderSchool\(\)/,
    'School must not depend on the Education page being active'
  );
});

test('School still initializes and displays classmate and teacher interactions', () => {
  assert.match(html, /function\s+renderSchool\s*\(/);
  assert.match(html, /S\.classmates\s*=\s*\[/);
  assert.match(html, /S\.teachers\s*=\s*\[/);
  assert.match(html, /talkClassmate\(\$\{i\}\)/);
  assert.match(html, /talkTeacher\(\$\{i\}\)/);
});
