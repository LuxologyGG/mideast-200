# MIDEAST 200 study space

**Live site:** https://mideast-200.vercel.app/

A self-paced study aid for MIDEAST 200 (University of Michigan), organized by exam. It is not a substitute for the readings, lectures or discussion sections. Course files and readings are on Canvas.

## What is on the site

- **Exams (home):** one page each for Exam 1 (Unit 1), Exam 2 (Unit 2), Exam 3 (Unit 3) and the cumulative final: what is on it, the classes in order, the short IDs and periods, and practice. Exam dates and rooms are instructor-editable. The final page holds the seven-day plan: seven study days, one at a time. Days 1–2 teach Classes 22–27 part by part, with emoji points, maps, pictures and diagrams, then a five-question check per class that keeps bringing misses back. Days 3–4 are fast passes through Units 1 and 2 (Classes 1–21), one screen per class with three questions. Every study day ends with a retest of earlier misses and a mini test in the final's format. Day 5 is a full practice exam, day 6 drills only what you missed, day 7 is a ten-minute skim before the exam.
- **Classes:** all 27 lessons on their own, with key terms (Arabic and Persian script), primary sources, guiding questions and the reading list as citations only.
- **Short IDs:** the 66 terms on the final guide (13 new ones marked), grouped by class, with the four-part model answer and a writer that self-scores with the 2/1/1/1 rubric.
- **Timeline:** the 19 final periods on one axis, a type-the-dates drill (within 50 years before 1750, the guide's years after) and a put-in-order game.
- **Flashcards:** terms and periods with spaced review and swipe on phones.
- **Essay:** draw two of the ten themes, write against a clock, check it against the guide's instructions.
- **Practice exam:** the full final format (20 true/false, 20 multiple choice, 10 periods, 4 of 6 short IDs, 1 of 2 essay themes), graded, with every miss explained.
- **Weak spots:** missed questions until each is right twice in a row, low short-ID scores, missed periods, weakest classes.

Progress is saved only in each visitor's browser (localStorage). Links from earlier versions (`#unit2`, `#/test/final`, `#/unit/…`, `#/section/…`, `#/chronology`, `#/flashcards`, `#/review`) redirect to their new pages.

## Sources

Built from the course's own materials: the syllabus and Canvas class pages, lecture slides and class roadmaps, the two unit test study guides, the final exam study guide and the Final Exam page. Lessons paraphrase the slides; no slide images or slide text are copied, and readings are not summarized. Every lesson, term, short ID and question is tagged with the class and file it came from. Basemap: Natural Earth (public domain). Pictures load from Wikipedia with a link to their page.

## Development

```sh
npm install
npm run dev
npm run check:data   # content and plan checks (run in CI)
npm run build
node scripts/build-basemap.mjs   # regenerate src/generated/geo.js from Natural Earth
```

Content lives in `src/content/` (one module per unit, `late.js` for Classes 21–27, `final.js` for the final, `plan.js` for the seven-day plan, plus `schedule.js`, `chronology.js` and `places.js`). Design tokens are in `TOKENS.md`, component sources in `COMPONENTS.md`. Pushing to `main` builds and deploys on Vercel (`vercel.json` runs the data check before the build). The GitHub Pages workflow still runs on push but stays blocked while the account's Actions billing is on hold.
