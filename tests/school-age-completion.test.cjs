'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const readme = fs.readFileSync(path.join(root, 'README.md'), 'utf8');
const changelog = fs.readFileSync(path.join(root, 'CHANGELOG.md'), 'utf8');
const checklist = fs.readFileSync(path.join(root, 'docs', 'RELEASE_CHECKLIST.md'), 'utf8');
const guide = fs.readFileSync(path.join(root, 'docs', 'USER_GUIDE.md'), 'utf8');
const marker = html.lastIndexOf('/* LIFEVERSE AGE-18 SCHOOL COMPLETION v29 */');
assert.ok(marker >= 0, 'Expected the age-18 school completion update');
const update = html.slice(marker, html.indexOf('</script>', marker));

test('regular school is marked complete at age 18 while education remains separate', () => {
  assert.match(update, /const SCHOOL_END_AGE\s*=\s*18/);
  assert.match(update, /🎓 No Longer in School/);
  assert.match(update, /You finished regular school at age/);
  assert.match(update, /University and other education options remain separate/);
  assert.match(update, /function\s*\(\)\s*\{\s*const result=originalSchoolRender/);
});

test('completed School page preserves read-only classmate, teacher and school-memory records', () => {
  assert.match(update, /Former classmates/);
  assert.match(update, /Former teachers/);
  assert.match(update, /School memories/);
  assert.match(update, /S\.schoolLife&&Array\.isArray\(S\.schoolLife\.log\)/);
});

test('all regular school interactions are blocked after graduation', () => {
  for (const action of ['talkClassmate','studyWithClassmate','talkTeacher','disrespectTeacher','fightClassmate','schoolStudy','schoolProject','joinSchoolClub','schoolEvent']) {
    assert.ok(update.includes("'" + action + "'"), 'Expected an age gate for ' + action);
  }
  assert.match(update, /schoolActionNames\.forEach/);
  assert.match(html, /if\(S\.age>=18\)\{popup\('🏫 School Sports'/);
});

test('School+ becomes read-only and blocks subject and club actions at age 18', () => {
  assert.match(update, /window\.V7/);
  assert.match(update, /\['subject','club'\]/);
  assert.match(update, /Archived School\+ record/);
  assert.match(guide, /School and School\+ pages show/);
});

test('visible version, README and changelog stay aligned for this release', () => {
  const version = html.match(/LIFEVERSE v(\d+) • Ultimate Expansion/);
  assert.ok(version, 'Expected a visible LifeVerse version');
  assert.equal(Number(version[1]), 29, 'This update must bump the app version to v29');
  assert.ok(readme.includes('LIFEVERSE v' + version[1] + ' · Ultimate Expansion'));
  assert.ok(changelog.split('\n').includes('## v' + version[1] + ' — 2026-12-30'));
  assert.match(checklist, /visible application version for every release\/update/i);
});

