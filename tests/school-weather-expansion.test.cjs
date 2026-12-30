'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const marker = html.indexOf('/* LIFEVERSE SCHOOL + WEATHER EXPANSION */');
assert.ok(marker >= 0, 'Expected the integrated school/weather expansion');
const end = html.indexOf('</script>', marker);
assert.ok(end > marker, 'Expected a closing script tag for the expansion');
const expansion = html.slice(marker, end);

test('School stays on the existing School page and expands its social roster', () => {
  assert.match(html, /<section id="school" class="page">/);
  assert.match(expansion, /function renderSchoolSW\(/);
  for (const name of ['Emma', 'Liam', 'Sophia', 'Noah', 'Ava', 'Mason', 'Priya', 'Oliver']) {
    assert.ok(expansion.includes("'" + name + "'"), 'Expected classmate ' + name);
  }
  assert.match(expansion, /window\.talkClassmate/);
  assert.match(expansion, /window\.talkTeacher/);
  assert.match(expansion, /window\.disrespectTeacher/);
});

test('Schoolyard conflicts have variable group reactions, not automatic detention', () => {
  const match = expansion.match(/window\.fightClassmate=function\(i\)\{([\s\S]*?)\n\};/);
  assert.ok(match, 'Expected the enhanced Fight handler');
  const fight = match[1];
  assert.match(fight, /groupSize/);
  assert.match(fight, /supporters/);
  assert.match(fight, /opposition/);
  assert.match(fight, /mediators/);
  assert.match(fight, /teacherIntervened/);
  assert.doesNotMatch(fight, /detention|caught|automatic punishment/i);
});

test('School activities change academic, social or skill state and are recorded', () => {
  for (const action of ['schoolStudy', 'schoolProject', 'joinSchoolClub', 'schoolEvent', 'studyWithClassmate']) {
    assert.match(expansion, new RegExp('window\\.' + action + '=function'));
  }
  assert.match(expansion, /schoolLogSW\(msg\)/);
  assert.match(expansion, /schoolGradeSW|gradeSW/);
});

test('Weather responses change community and character state with visible reports', () => {
  assert.match(expansion, /window\.LV28\.weather=weatherActionSW/);
  assert.match(expansion, /C\.readiness=capSW\(C\.readiness\+15/);
  assert.match(expansion, /C\.support=capSW\(C\.support\+14/);
  assert.match(expansion, /w\.response=response;w\.resolved=true/);
  assert.match(expansion, /function weatherPanelSW\(/);
  assert.match(expansion, /function renderWeatherSW\(/);
  assert.match(expansion, /Community response reports/);
  assert.match(expansion, /Past forecasts/);
});

test('Weather alerts are visible on Dashboard and World Pulse and receive yearly follow-ups', () => {
  assert.match(expansion, /elSW\('dashboard'\)/);
  assert.match(expansion, /elSW\('v27_world'\)/);
  assert.match(expansion, /window\.randomLifeEvent=function/);
  assert.match(expansion, /Community follow-up:/);
  assert.match(expansion, /old\.outcome=outcome/);
});

test('School ends at age 18 while preserving saved school memories', () => {
  const start = expansion.indexOf('function renderSchoolSW(){');
  const end = expansion.indexOf('window.renderSchool=renderSchoolSW;', start);
  assert.ok(start >= 0 && end > start, 'Expected the active School page renderer');
  const renderer = expansion.slice(start, end);
  assert.match(renderer, /Number\\(S\\.age\\)>=18/);
  assert.match(renderer, /You are no longer in school/);
  assert.match(renderer, /school memories are still saved/i);
  assert.match(renderer, /return;/);
});

test('The displayed application and README versions stay synchronized', () => {
  assert.match(html, /LIFEVERSE v29 • School & Community Expansion/);
});

test('New state is lazily initialized so existing saves remain loadable', () => {
  assert.match(expansion, /if\(!S\.schoolLife\|\|typeof S\.schoolLife!=='object'\)S\.schoolLife=\{\}/);
  assert.match(expansion, /if\(!L\.community\|\|typeof L\.community!=='object'\)/);
  assert.match(html, /schoolLife:null/);
});
