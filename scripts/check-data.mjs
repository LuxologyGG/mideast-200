// Content checks run in CI before every build.
import {U1A} from '../src/content/u1a.js';
import {U1B} from '../src/content/u1b.js';
import {U1Q} from '../src/content/u1q.js';
import {IDS_U1, TEST1_ORDER} from '../src/content/ids-u1.js';
import {IDS_U2, TEST2_ORDER, U2Q, U2_LESSONS} from '../src/content/u2.js';
import {U2_EXTRA} from '../src/content/u2-extra.js';
import {CLASS_META, SECTION_META, TESTS, UNITS} from '../src/content/schedule.js';
import {CHRONO_U1, CHRONO_U2} from '../src/content/chronology.js';
import {PLACES, QUIZ, SAME_AS} from '../src/content/places.js';
import {GEO} from '../src/generated/geo.js';
import {IDS_LATE, LATE_LESSONS, LATE_Q} from '../src/content/late.js';
import {CHRONO_FINAL, COMMON_MISTAKES, CONNECTIONS, FINAL_DROPPED, FINAL_GUIDE, FINAL_NAMES, FINAL_NEW, FINAL_ORDER, THEMES} from '../src/content/final.js';
import {DAYS, FINAL_AT, FINAL_END, stepsFor} from '../src/content/plan.js';
import {REGION_COLS, REGION_ERAS, REGION_OF} from '../src/content/regions.js';
import {films} from '../src/content/films.js';
import {review1} from '../src/content/review1.js';
import {review2} from '../src/content/review2.js';
import {review3, reviewPeriods} from '../src/content/review3.js';

const errors = [];
const fail = m => errors.push(m);

const IDS = {...IDS_U1, ...IDS_U2, ...IDS_LATE};
for (const k of FINAL_ORDER) {
  const r = REGION_OF[k];
  if (!r) fail(`Region map is missing ${k}`);
  else if (!REGION_ERAS[r[0]] || !REGION_COLS[r[1]] || !r[2]) fail(`Region map entry for ${k} is malformed`);
}
for (const e of REGION_ERAS) for (const id of e.periods) if (!CHRONO_FINAL.some(p => p.id === id)) fail(`Region row ${e.label}: unknown period ${id}`);
for (const t of THEMES) for (const [a, b] of t.pairs) if (!IDS[a] || !IDS[b]) fail(`Theme ${t.key}: unknown pair term`);
const lessons = {...U1A, ...U1B};
for (const n of Object.keys(U2_EXTRA)) lessons[n] = {...U2_EXTRA[n], beats: U2_LESSONS[n]?.beats || []};
for (const n of Object.keys(LATE_LESSONS)) lessons[n] = LATE_LESSONS[n];

for (let n = 1; n <= 27; n++) {
  const m = CLASS_META[n];
  if (!m) {fail(`Class ${n} missing from schedule`); continue;}
  if (!/^2026-\d\d-\d\d$/.test(m.date) || !m.title) fail(`Class ${n} needs a date and title`);
  const L = lessons[n];
  if (m.status === 'posted') {
    if (!L || !L.beats.length) fail(`Class ${n} is posted but has no lesson`);
    if (!L?.src?.length) fail(`Class ${n} lesson has no source tag`);
    if (!L?.summary) fail(`Class ${n} has no summary`);
  }
  for (const [i, b] of (L?.beats || []).entries()) {
    if (!b.h || !b.p?.length) fail(`Class ${n} part ${i + 1} is empty`);
    for (const [ic, tx] of b.p || []) if (!ic || !tx) fail(`Class ${n} part ${i + 1} has a bad point`);
    for (const [p] of b.map?.pins || []) if (!PLACES[p] || !(GEO.places[p] || GEO.places[SAME_AS[p]])) fail(`Class ${n}: unknown place ${p}`);
    for (const pair of b.map?.arrows || []) for (const p of pair) if (!PLACES[p]) fail(`Class ${n}: unknown arrow place ${p}`);
    if (b.id && !IDS[b.id]) fail(`Class ${n}: unknown short ID ${b.id}`);
    if (b.visual?.type === 'timeline' && b.visual.events.some(e => typeof e.y !== 'number')) fail(`Class ${n}: timeline year not a number`);
  }
  for (const t of L?.terms || []) if (!t.t || !t.d || !t.src) fail(`Class ${n}: term missing text or source`);
  for (const s of L?.sources || []) if (!s.name || !s.note) fail(`Class ${n}: source missing name or note`);
}

const qs = [...U1Q, ...U2Q, ...LATE_Q];
const seen = new Set();
for (const q of qs) {
  if (seen.has(q.id)) fail(`Duplicate question id ${q.id}`);
  seen.add(q.id);
  if (!CLASS_META[q.cls] || CLASS_META[q.cls].status !== 'posted') fail(`${q.id}: class ${q.cls} is not posted`);
  if (!q.prompt || !q.why) fail(`${q.id}: missing prompt or explanation`);
  if (q.type === 'tf' && typeof q.answer !== 'boolean') fail(`${q.id}: true/false answer must be boolean`);
  if (q.type === 'mc' && !(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < (q.options || []).length)) fail(`${q.id}: answer index out of range`);
  if (!['tf', 'mc'].includes(q.type)) fail(`${q.id}: unknown type`);
}
for (let n = 1; n <= 27; n++) if (CLASS_META[n].status === 'posted' && qs.filter(q => q.cls === n).length < 5) fail(`Class ${n} has fewer than 5 questions`);
for (let n = 1; n <= 27; n++) if (CLASS_META[n].status !== 'posted') fail(`Class ${n} is still pending`);

for (const [order, ids, label] of [[TEST1_ORDER, IDS_U1, 'Test 1'], [TEST2_ORDER, IDS_U2, 'Test 2']]) {
  if (new Set(order).size !== Object.keys(ids).length || order.some(k => !ids[k])) fail(`${label} ID order does not match its IDs`);
}
for (const [k, v] of Object.entries(IDS)) {
  const done = IDS_LATE[k] || v;
  if (!(done.intro && done.d1 && done.d2 && done.sig && done.name && done.cls)) fail(`ID ${k} is incomplete`);
  if (done.pending) fail(`ID ${k} is still pending`);
  if (!CLASS_META[done.cls]) fail(`ID ${k} points to unknown class ${done.cls}`);
}
if (TEST1_ORDER.length !== 32 || TEST2_ORDER.length !== 25) fail('Study guide ID counts changed (expected 32 and 25)');
if (FINAL_ORDER.length !== 66 || new Set(FINAL_ORDER).size !== 66) fail('Final exam ID list must have 66 unique terms');
for (const k of FINAL_ORDER) if (!IDS[k]) fail(`Final term ${k} has no model ID`);
if (FINAL_NEW.length !== 13 || FINAL_NEW.some(k => !FINAL_ORDER.includes(k))) fail('Final exam must flag 13 new terms, all on the list');
for (const k of FINAL_DROPPED) if (FINAL_ORDER.includes(k) || !IDS[k]) fail(`Dropped term ${k} is misfiled`);
if ([...TEST1_ORDER, ...TEST2_ORDER].filter(k => !FINAL_DROPPED.includes(k)).some(k => !FINAL_ORDER.includes(k))) fail('A unit-guide term is missing from the final list');
for (const k of Object.keys(FINAL_NAMES)) if (!IDS[k]) fail(`Final name for unknown ID ${k}`);
if (THEMES.length !== 10) fail('Final exam must list 10 essay themes');
for (const t of THEMES) {
  if (!t.key || !t.name || !t.angle || t.pairs.length < 2) fail(`Theme ${t.name} is incomplete`);
  for (const k of [...t.use, ...t.pairs.flatMap(p => p.slice(0, 2))]) if (!FINAL_ORDER.includes(k)) fail(`Theme ${t.name} suggests ${k}, which is not on the final`);
}
for (const [a, b, why] of CONNECTIONS) if (!FINAL_ORDER.includes(a) || !FINAL_ORDER.includes(b) || !why) fail(`Bad connection ${a}–${b}`);
for (const m of COMMON_MISTAKES) if (!CLASS_META[m.cls] || !m.text) fail('Bad common-mistake entry');
if (FINAL_GUIDE.format.reduce((a, f) => a + f[2], 0) !== 100) fail('Final exam sections must total 100 points');

for (const p of [...CHRONO_U1, ...CHRONO_U2]) if (!(p.start < p.end) || !p.name || !p.hook) fail(`Period ${p.id} is malformed`);
for (const p of CHRONO_FINAL) if (!(p.start < p.end) || !p.name || !p.hook || !CLASS_META[p.cls]) fail(`Final period ${p.id} is malformed`);
if (CHRONO_U1.length !== 12 || CHRONO_U2.length !== 9 || CHRONO_FINAL.length !== 19) fail('Chronology counts changed (expected 12, 9 and 19)');
if (QUIZ.length !== 30) fail('Map Quiz must have 30 locations');
for (const q of QUIZ) if (!GEO.quiz[q.id]) fail(`Map Quiz location ${q.id} has no map position`);
for (const s of SECTION_META) for (const c of s.classes) if (!CLASS_META[c]) fail(`Section ${s.n} links unknown class ${c}`);
for (const u of UNITS) if (!TESTS[u.test]) fail(`Unit ${u.n} test missing`);

// A review link must land on a real lesson part and, if supplied, a scene
// from the same class. A period can also stand alone on its dates and hook.
const clips = new Map();
const validPart = (cls, beat) => Number.isInteger(beat) && !!lessons[cls]?.beats[beat];
for (const film of Object.values(films)) {
  const unit = UNITS.find(u => u.n === film.unit);
  for (const c of film.chapters) {
    if (clips.has(c.key)) fail(`Duplicate chapter ${c.key}`);
    if (!FINAL_ORDER.includes(c.key) || IDS[c.key]?.cls !== c.class) fail(`Chapter ${c.key} does not match its short ID`);
    if (!unit || c.class < unit.classes[0] || c.class > unit.classes[1] ||
        !validPart(c.class, c.beat) || !(c.start >= 0 && c.start < c.end && c.end <= film.seconds))
      fail(`Invalid chapter ${c.key} in Unit ${film.unit}`);
    clips.set(c.key, c);
  }
}
for (const key of FINAL_ORDER) if (!clips.has(key)) fail(`Missing chapter for ${key}`);

function checkReview(rows, source, dates) {
  const links = new Map();
  for (const [id, row] of rows) {
    if (links.has(id)) fail(`Duplicate review for ${id}`);
    if (!source.some(item => item.id === id)) fail(`Unknown review target ${id}`);
    links.set(id, row);
  }
  for (const {id, cls} of source) {
    const row = links.get(id);
    if (!Array.isArray(row) || row.length !== (dates ? 2 : 3)) {fail(`Missing or malformed review for ${id}`); continue;}
    const [beat, key, label] = row;
    if (!(dates && beat === null) && !validPart(cls, beat)) fail(`${id}: invalid Class ${cls} lesson part`);
    if (key !== null && clips.get(key)?.class !== cls) fail(`${id}: invalid Class ${cls} chapter ${key}`);
    if (!dates && (typeof label !== 'string' || !label.trim())) fail(`${id}: empty review topic`);
  }
}
checkReview([review1, review2, review3].flatMap(Object.entries), qs, false);
checkReview(Object.entries(reviewPeriods), CHRONO_FINAL, true);

// The final plan: seven days, every class exactly once, dates in order, before the exam.
if (DAYS.length !== 7) fail('The final plan must have 7 days');
const planned = DAYS.flatMap(d => d.classes || []);
for (let n = 1; n <= 27; n++) if (planned.filter(c => c === n).length !== 1) fail(`Class ${n} must appear exactly once in the final plan`);
for (let i = 1; i < DAYS.length; i++) if (Date.parse(DAYS[i].start) < Date.parse(DAYS[i - 1].start)) fail(`Day ${DAYS[i].n} starts before day ${DAYS[i - 1].n}`);
if (!(Date.parse(FINAL_AT) < Date.parse(FINAL_END)) || DAYS.some(d => Date.parse(d.start) >= Date.parse(FINAL_AT))) fail('Plan days must start before the exam');
for (const d of DAYS) if (!stepsFor(d).length) fail(`Day ${d.n} has no steps`);

// Text written for one student, or style slips, must not ship.
const banned = [/\bcamron\b/i, /\bnotion\b(?!\s+of)/i, /\bcram/i, /sick[- ]day/i, /your (own )?notes/i, /\bfill in after\b/i, /—/];
const walk = (v, path) => {
  if (typeof v === 'string') {for (const re of banned) if (re.test(v)) fail(`${path}: contains ${re}`);}
  else if (Array.isArray(v)) v.forEach((x, i) => walk(x, `${path}[${i}]`));
  else if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) walk(x, `${path}.${k}`);
};
walk({U1A, U1B, U1Q, IDS_U1, IDS_U2, U2Q, U2_LESSONS, U2_EXTRA, CLASS_META, SECTION_META, TESTS, UNITS, CHRONO_U1, CHRONO_U2, QUIZ, LATE_LESSONS, LATE_Q, IDS_LATE, CHRONO_FINAL, THEMES, CONNECTIONS, COMMON_MISTAKES, FINAL_GUIDE, FINAL_NAMES, DAYS}, 'content');

if (errors.length) {console.error(errors.join('\n')); console.error(`\n${errors.length} problem(s)`); process.exit(1);}
console.log(`Content OK: 27 classes, ${Object.values(lessons).reduce((a, l) => a + l.beats.length, 0)} lesson parts, ${qs.length} questions, ${Object.keys(IDS).length} short IDs (${FINAL_ORDER.length} on the final, ${FINAL_NEW.length} new), ${CHRONO_U1.length + CHRONO_U2.length} unit periods + ${CHRONO_FINAL.length} final periods, ${THEMES.length} essay themes, ${Object.keys(PLACES).length} places, ${QUIZ.length} quiz locations, ${DAYS.length}-day final plan.`);
