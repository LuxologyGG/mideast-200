// Recommendations are derived from the same saved practice records as drills.
// Looking at a note or playing a clip never changes a score.
import {CHRONO_FINAL, FINAL_ORDER, IDS, qById} from '../content';
import {classClips} from '../content/films';
import {review1} from '../content/review1';
import {review2} from '../content/review2';
import {review3, reviewPeriods} from '../content/review3';
import {isWeak} from './store';

const links = {...review1, ...review2, ...review3};
const clipFor = (cls, key) => classClips[cls]?.find(c => c.key === key) ?? null;

export function questionTarget(id) {
  if (typeof id !== 'string' || !Object.hasOwn(links, id)) return null;
  const {cls} = qById[id];
  const [beat, chapter, label] = links[id];
  // One scene may cover different concepts, even within the same lesson part.
  return {key: `q:${cls}:${beat}:${chapter || ''}:${label}`, cls, label, beat, clip: clipFor(cls, chapter), period: null};
}

export function idTarget(key) {
  if (!FINAL_ORDER.includes(key) || IDS[key].pending) return null;
  const {cls, name} = IDS[key];
  const clip = clipFor(cls, key);
  return {key: 'id:' + key, cls, label: name, beat: clip.beat, clip, period: null};
}

export function periodTarget(id) {
  const period = CHRONO_FINAL.find(p => p.id === id);
  if (!period) return null;
  const [beat, chapter] = reviewPeriods[id];
  return {key: 'dates:' + id, cls: period.cls, label: period.name, beat, clip: clipFor(period.cls, chapter), period};
}

const amount = (n, noun, plural = noun + 's') => `${n} ${n === 1 ? noun : plural}`;
const validCount = n => Number.isSafeInteger(n) && n >= 0;
const ranked = (a, b) => b.priority - a.priority || b.lastSeen - a.lastSeen || a.cls - b.cls;
const weight = items => {
  const scores = items.map(item => item.priority);
  return (Math.max(...scores) + scores.reduce((a, b) => a + b, 0)) / 2;
};

// Repeated misses add evidence, but a long practice history has diminishing
// returns. A first successful retry lowers priority before the second clears it.
function attempts(rec) {
  const streak = rec.streak ?? (rec.last ? 1 : 0);
  const r = rec.r ?? streak, w = rec.w ?? 0;
  if (![r, w, streak].every(validCount) || !r && !w) return null;
  const rate = (w + 1) / (r + w + 2);
  const priority = isWeak(rec) ? (1 + Math.log2(1 + w) + rate) * (streak ? .5 : 1) : 0;
  return {w, n: r + w, streak, priority};
}

function idScore(rec) {
  const score = rec.score ?? rec.best;
  if (!validCount(score) || score > 5 || rec.n === 0) return null;
  return {score, priority: score < 4 ? 5.5 - score : 0};
}

function summarize(items) {
  items.sort(ranked);
  const topic = {...items[0].target, questionIds: [], idKeys: [], periodIds: [],
    count: items.length, priority: weight(items), lastSeen: Math.max(...items.map(i => i.lastSeen))};
  const evidence = [];
  let misses = 0, tries = 0;
  for (const item of items) {
    topic[item.field].push(item.id);
    if (item.field === 'idKeys') evidence.push(`Short ID ${item.score}/5`);
    else {misses += item.w; tries += item.n;}
  }
  if (tries) {
    const prefix = topic.period ? 'Dates · ' : '';
    evidence.unshift(prefix + amount(misses, 'miss', 'misses') + ' in ' + amount(tries, 'try', 'tries'));
    if (items.length === 1 && items[0].streak === 1) evidence.push('1 more correct to clear');
  }
  return {...topic, reason: evidence.join(' · ')};
}

export function focusFor(prog) {
  const byTopic = new Map(), attempted = new Map();
  let itemCount = 0;
  function add(records, targetFor, measure, field) {
    for (const [id, rec] of Object.entries(records ?? {})) {
      const target = targetFor(id);
      if (!target || !rec || typeof rec !== 'object' || Array.isArray(rec)) continue;
      const evidence = measure(rec);
      if (!evidence) continue;
      attempted.set(target.cls, (attempted.get(target.cls) || 0) + 1);
      if (!evidence.priority) continue;
      let key = target.key;
      // Fold an ID into an exact question match only if the scene and note
      // identify one concept unambiguously. Date practice stays independent.
      if (field === 'idKeys') {
        const matches = [...byTopic.values()].filter(([q]) => q.field === 'questionIds' &&
          q.target.clip === target.clip && q.target.beat === target.beat);
        if (matches.length === 1) key = matches[0][0].target.key;
      }
      if (!byTopic.has(key)) byTopic.set(key, []);
      byTopic.get(key).push({id, field, target, ...evidence, lastSeen: validCount(rec.at) ? rec.at : 0});
      itemCount++;
    }
  }
  add(prog?.q, questionTarget, attempts, 'questionIds');
  add(prog?.ids, idTarget, idScore, 'idKeys');
  add(prog?.chrono, periodTarget, attempts, 'periodIds');

  const topics = [...byTopic.values()].map(summarize).sort(ranked);
  const byClass = new Map();
  for (const topic of topics) {
    if (!byClass.has(topic.cls)) byClass.set(topic.cls, []);
    byClass.get(topic.cls).push(topic);
  }
  const classes = [...byClass].map(([cls, group]) => {
    const count = group.reduce((sum, t) => sum + t.count, 0);
    // Give the strongest gap full weight, then account for breadth and
    // temper the result for classes with more successful practice.
    const priority = weight(group) * (1 + (count + 1) / (attempted.get(cls) + 2));
    const reason = [['questionIds', 'question'], ['idKeys', 'short ID'], ['periodIds', 'period']]
      .map(([field, label]) => {
        const n = group.reduce((sum, t) => sum + t[field].length, 0);
        return n ? amount(n, label) : null;
      }).filter(Boolean).join(' · ');
    return {cls, topics: group, count, priority, reason, lastSeen: Math.max(...group.map(t => t.lastSeen))};
  }).sort(ranked);
  return {topics, classes, itemCount};
}
