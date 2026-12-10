# MIDEAST 200 study guide (Fall 2026)

**Live site:** https://luxologygg.github.io/mideast-200/

An unofficial, self-paced study aid for MIDEAST 200: Introduction to the Middle East (University of Michigan, Fall 2026). It is not reviewed by the instructors and is not a substitute for the readings, lectures or discussion sections. Course files and readings are on Canvas.

## What is on the site

- **Units → Classes → Sections → Tests**, in syllabus order. Every class page has its lesson (plain-language parts with maps, photos and diagrams), key terms with Arabic or Persian script, primary sources, the study-guide short IDs from that class, a 5-question practice check, and the syllabus reading list as citations only.
- **Tests:** Map Quiz (study, find, name and a 10-minute timed test on the 30 course locations), Unit Test 1 and Unit Test 2 (practice tests in each study guide's section order, short-ID practice for every listed term with the 2/2/1 rubric, chronology drills), and the Final Exam, built from the study guide finalized on Dec 10, 2026: exam logistics, a full-format practice exam (20 true/false, 20 multiple choice, 10 periods, 4 of 6 short IDs, 1 of 2 essay themes), all 66 short IDs with the 13 new ones flagged, the 19-period chronology, thematic essay practice with self-checks, and the terms grouped by class with connections.
- **Study tools:** glossary, chronology (study-guide periods, reference timelines, dated events), map of every pinned place, flashcards with spaced review, and a review page of missed items.
- All 27 classes have lessons. Titles and readings for Classes 21–27 follow the Canvas class pages, which updated the syllabus when the schedule shifted.

Progress is saved only in each visitor's browser (localStorage). Old links (`#unit2`, `#map`, `#timeline`, `#cards`, `#short`, `#exam`, `#weak`, `#images`) redirect to their new pages.

## Sources

Built from the course's own materials: the syllabus and Canvas class pages, lecture slides and class roadmaps, the two unit test study guides, the final exam study guide and Final Exam page, and section handouts. Lessons paraphrase the slides; no slide images or slide text are copied, and readings are not summarized. Every lesson, term, short ID and question is tagged with the class and file it came from. Basemap: Natural Earth (public domain). Photos: Wikipedia and Wikimedia Commons, credited on the page.

## Development

```sh
npm install
npm run dev
npm run check:data   # content checks (run in CI)
npm run build
node scripts/build-basemap.mjs   # regenerate src/generated/geo.js from Natural Earth
```

Content lives in `src/content/` (one module per unit, `late.js` for Classes 21–27, `final.js` for the final exam, plus `schedule.js`, `chronology.js` and `places.js`). Pushing to `main` builds and deploys with GitHub Actions.
