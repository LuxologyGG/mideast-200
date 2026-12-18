// Applies instructors' text edits to the page without touching React's tree: it only ever changes
// the value of existing text nodes, and puts the original back when an edit is removed.
// An edit is keyed by the original text, so it follows that text wherever it appears on the site.
const SKIP = 'script,style,textarea,input,select,option,svg,kbd,[data-cms-ui],[data-cms-key],[data-cms-skip]';
export const norm = s => (s || '').replace(/\s+/g, ' ').trim();
export const editable = s => {const n = norm(s); return n.length >= 2 && n.length <= 1500 && /\p{L}/u.test(n) ? n : null;};

const recs = new WeakMap(); // text node -> {orig, applied}
let overrides = {};
let observer = null;
let root = null;

export const skipped = node => {const el = node.parentElement; return !el || !!el.closest(SKIP);};
export const originalOf = node => recs.get(node)?.orig ?? node.nodeValue;
export const keyOf = node => {const n = editable(originalOf(node)); return n ? 't:' + n : null;};

function apply(node) {
  if (skipped(node)) return;
  let rec = recs.get(node);
  if (!rec) {rec = {orig: node.nodeValue, applied: null}; recs.set(node, rec);}
  const n = editable(rec.orig);
  const value = n ? overrides['t:' + n] : undefined;
  if (value != null) {
    const v = rec.orig.match(/^\s*/)[0] + value + rec.orig.match(/\s*$/)[0];
    if (node.nodeValue !== v) {rec.applied = v; node.nodeValue = v;}
  } else if (rec.applied != null) {
    if (node.nodeValue === rec.applied) node.nodeValue = rec.orig;
    rec.applied = null;
  }
}

function walk(start) {
  if (start.nodeType === 3) {apply(start); return;}
  if (start.nodeType !== 1) return;
  const w = document.createTreeWalker(start, NodeFilter.SHOW_TEXT);
  for (let n = w.nextNode(); n; n = w.nextNode()) apply(n);
}

function onMutations(list) {
  for (const m of list) {
    if (m.type === 'characterData') {
      const node = m.target, rec = recs.get(node);
      if (rec && node.nodeValue === rec.applied) continue; // our own change
      if (rec) {rec.orig = node.nodeValue; rec.applied = null;} // the page changed it: new original
      apply(node);
    } else m.addedNodes.forEach(walk);
  }
}

export function applyOverrides(next, el) {
  overrides = next || {};
  root = el || root;
  if (!root) return;
  if (!observer && Object.keys(overrides).some(k => k.startsWith('t:'))) {
    observer = new MutationObserver(onMutations);
    observer.observe(root, {childList: true, subtree: true, characterData: true});
  }
  if (observer) walk(root);
}

// The text node under a click, or else the longest editable text inside what was clicked.
export function caretNode(x, y) {
  try {
    if (document.caretPositionFromPoint) return document.caretPositionFromPoint(x, y)?.offsetNode || null;
    if (document.caretRangeFromPoint) return document.caretRangeFromPoint(x, y)?.startContainer || null;
  } catch { /* ignore */ }
  return null;
}

export function textAt(x, y, target) {
  const node = caretNode(x, y);
  if (node && node.nodeType === 3 && target.contains(node) && !skipped(node) && keyOf(node)) return node;
  let best = null, bestLen = 0;
  const w = document.createTreeWalker(target, NodeFilter.SHOW_TEXT);
  for (let n = w.nextNode(); n; n = w.nextNode()) {
    if (skipped(n) || !keyOf(n)) continue;
    const len = norm(originalOf(n)).length;
    if (len > bestLen) {best = n; bestLen = len;}
  }
  return best;
}

export function countOnPage(key) {
  if (!root) return 0;
  let c = 0;
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  for (let n = w.nextNode(); n; n = w.nextNode()) if (!skipped(n) && keyOf(n) === key) c++;
  return c;
}
