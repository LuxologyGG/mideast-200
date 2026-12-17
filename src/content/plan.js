// The seven-day walkthrough for the final. Days are in order, but any day can be done at any time.
// Unit 3 comes first because it has not been on a test yet and holds most of the new terms.

const range = (a, b) => Array.from({length: b - a + 1}, (_, i) => a + i);

export const DAYS = [
  {n: 1, label: 'Day 1', kind: 'learn', classes: [22, 23, 24], title: 'Classes 22–24', sub: 'Napoleon, Greece, World War I', mins: 70,
    intro: 'New material first. Learn each class one part at a time, lock it in with five questions, then take a short test in the final’s format.'},
  {n: 2, label: 'Day 2', kind: 'learn', classes: [25, 26, 27], title: 'Classes 25–27', sub: 'Mandates, Nasser, Iran', mins: 75,
    intro: 'The rest of Unit 3, then a retest on anything you missed yesterday.'},
  {n: 3, label: 'Day 3', kind: 'express', classes: range(1, 12), title: 'Unit 1 fast pass', sub: 'Classes 1–12', mins: 60,
    intro: 'You already studied this for Test 1, so each class is a one-screen review: the main points, the terms on the final, three quick questions.'},
  {n: 4, label: 'Day 4', kind: 'express', classes: range(13, 21), title: 'Unit 2 fast pass', sub: 'Classes 13–21', mins: 55,
    intro: 'Same fast pass for Unit 2, then a retest that mixes in everything you have missed so far.'},
  {n: 5, label: 'Day 5', kind: 'full', title: 'Practice exam', sub: 'All 5 sections, timed', mins: 90,
    intro: 'A dress rehearsal in the real format: true/false, multiple choice, chronology, four short IDs and one essay. Grade it, then read every miss.'},
  {n: 6, label: 'Day 6', kind: 'weak', title: 'Weak spots only', sub: 'No new material', mins: 45,
    intro: 'Only what you have missed: questions until you get each right twice in a row, your lowest short IDs, the periods you missed, and a five-minute essay outline.'},
  {n: 7, label: 'Day 7: right before the exam', kind: 'skim', title: '10-minute skim', sub: 'Right before the exam', mins: 10,
    intro: 'Read the chain of periods, the one-line IDs and your weak spots, then go.'}
];

export const dayByN = Object.fromEntries(DAYS.map(d => [d.n, d]));

export function stepsFor(day) {
  if (day.kind === 'learn') return [{kind: 'plan', label: 'Plan'}, ...day.classes.map(c => ({kind: 'learn', cls: c, label: `Class ${c}`})), {kind: 'retest', label: 'Retest'}, {kind: 'test', label: 'Mini test'}, {kind: 'end', label: 'Done'}];
  if (day.kind === 'express') return [{kind: 'plan', label: 'Plan'}, ...day.classes.map(c => ({kind: 'express', cls: c, label: `${c}`})), {kind: 'retest', label: 'Retest'}, {kind: 'test', label: 'Mini test'}, {kind: 'end', label: 'Done'}];
  if (day.kind === 'full') return [{kind: 'plan', label: 'Plan'}, {kind: 'full', label: 'Practice exam'}, {kind: 'end', label: 'Done'}];
  if (day.kind === 'weak') return [{kind: 'plan', label: 'Plan'}, {kind: 'weakq', label: 'Missed questions'}, {kind: 'weakid', label: 'Short IDs'}, {kind: 'weakchrono', label: 'Periods'}, {kind: 'outline', label: 'Essay plan'}, {kind: 'end', label: 'Done'}];
  return [{kind: 'skim', label: 'Skim'}];
}
