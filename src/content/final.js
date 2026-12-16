// The final exam, from the finalized study guide (posted on Canvas Dec 10, 2026), the Final Exam
// assignment page, and the Class 24–27 slides. Tips are paraphrased; the guide's wording is not copied.

export const FINAL_GUIDE = {
  posted: '2026-12-10',
  firstPosted: '2026-12-03',
  status: 'The Class 27 slides say the finalized guide has no major changes from the Dec 3 version.',
  changes: [
    '“Free Officers of Egypt” was replaced by “Gamal Abdel Nasser.”',
    'The essay theme “Orientalism and Euro-American colonialism” was replaced by “Legitimacy (political and religious).”'
  ],
  logistics: [
    ['When', 'Thursday, December 17, 4:00–6:00 pm'],
    ['Where', 'UMMA Auditorium, the usual lecture room'],
    ['Bring', 'Pens or pencils: the exam is handwritten'],
    ['Time', 'About 80 minutes of work, with the full 120 minutes allowed'],
    ['Accommodations', 'Extra time or a low-distraction room: use the sign-up link on the Final Exam assignment page on Canvas'],
    ['Review', 'Thematic review in discussion section on Friday, December 11']
  ],
  extraCredit: 'Optional extra credit worth up to 3 points on the final: go to an event advertised in class, take a photo of yourself there, and hand-write a 250–300 word reflection tying it to class themes. It is due when the exam starts. Details are on Canvas.',
  format: [
    ['True / false', '20 questions', 20],
    ['Multiple choice', '20 questions', 20],
    ['Chronology', '10 periods', 20],
    ['Short IDs', 'write 4 of 6, 5 points each', 20],
    ['Thematic essay', '1 of 2 themes, about 2–3 paragraphs', 20]
  ],
  howToStudy: [
    'Lead with the short IDs. For each term, know when and where (or a definition), details from lecture and the readings, and why it matters for the class.',
    'Tie every term to its class number, then go back to that class’s slides, roadmap and readings.',
    'Sort the terms by period, as in the timeline exercise from section.',
    'Link terms to each other so details and significance carry across. The guide’s own examples: Rumi with the khanaqah, Alexander with Hellenism.',
    'For the essay themes, decide which specific terms show each theme.',
    'Use flashcards. The guide suggests Anki; this site has a flashcards page too.'
  ],
  significance: [
    'Find the class where the term first came up.',
    'Check that class’s roadmap for a definition. Roadmap definitions flag what the instructors consider most important.',
    'Reread that day’s guiding questions.',
    'Explain how the term helps answer one of them. That answer is your significance line.'
  ],
  essay: [
    'About three paragraphs, 20 points. You get two of the ten themes and write on one.',
    'Intro: define the theme and say why it matters for the class. Set up your compare-contrast.',
    'Two examples from different historical moments, ideally more than 100 years apart (some modern concepts work over a shorter span). Explain the commonalities, if there are any, and the differences in how the theme appears.',
    'Use terms from the Short ID section as your examples.',
    'Conclusion: state the main point of your comparison in 1–2 sentences, as its own short paragraph or at the end of example 2. If you are stuck, start with “These examples demonstrate how…”.',
    'This structure comes from the instructors’ Dec 14 Canvas announcement, “thematic short essay clarification.”'
  ]
};

// Mistakes the instructors flagged after Unit Test 2 (Class 24 slides).
export const COMMON_MISTAKES = [
  {cls: 19, text: 'Sufi networks were a major channel for spreading Sunni Islam in the medieval period: true, even though Shi‘i Sufi orders existed too.'},
  {cls: 17, text: 'Fatimid rulers claimed to be both imam and mahdi.'},
  {cls: 18, text: 'The Seljuks were active founders of madrasas.'},
  {cls: 16, text: 'The Shu‘ubiyya debates were not simply Arabs against non-Arabs. Ibn Qutayba and Bashshar were both of Persian descent; elites argued over the relative prestige of groups by language, lineage and way of life.'},
  {cls: 18, text: 'The Turk-Tajik relationship was about more than getting along or dividing up jobs.'}
];

// The 66 terms in the order of the finalized guide. The first 50 are "artifacts, people, places",
// the last 16 "concepts and topics".
export const FINAL_ORDER = [
  'karnamag', 'aqmar', 'alexander', 'amarna', 'armenian', 'banquet', 'balfour', 'vardan', 'benjamin', 'bowls',
  'bulla', 'geniza', 'capitulations', 'catal', 'coffee', 'bow', 'cylinder', 'dss', 'dome', 'nasser',
  'hammurabi', 'hanif', 'investiture', 'iranrev', 'isaiah', 'isles', 'kerma', 'khanaqah', 'khufu', 'kush',
  'madrasa', 'bowls_magic', 'mcmahon', 'napoleon', 'nasir', 'galatians', 'persepolis', 'aten', 'rumi', 'herakles',
  'shahnameh', 'obelisk', 'shuubiyya', 'suleiman', 'sykes', 'tanzimat', 'reliefs', 'coins', 'umma_doc', 'uruk_vase',
  'aryan', 'garrison', 'hellenism', 'mahdi', 'mamluk', 'mawla', 'nationalism', 'orientalism', 'partition', 'race',
  'hinge', 'sedentary', 'shia', 'silk', 'sufism', 'turktajik'
];
export const FINAL_GROUPS = [[0, 'Artifacts, people, places'], [50, 'Concepts and topics']];
// Bold on the guide: new for the final.
export const FINAL_NEW = ['armenian', 'balfour', 'capitulations', 'nasser', 'iranrev', 'isles', 'mcmahon', 'napoleon', 'sykes', 'tanzimat', 'aryan', 'nationalism', 'partition'];
// On the unit test guides but dropped from the final.
export const FINAL_DROPPED = ['bible', 'christianity', 'judaism', 'zoro'];
// Names as the final guide spells them, where the unit guides differed.
export const FINAL_NAMES = {
  bulla: 'Bullae and tokens', persepolis: 'Persepolis reliefs', herakles: 'Seleucid statue of Herakles-Bahram',
  sedentary: 'Sedentary vs. mobile populations', race: 'Race and ethnicity', aqmar: 'Al-Aqmar mosque',
  vardan: 'Battle of Avarayr, a.k.a. “The War of Vardan” (as narrated by Yegishé)', benjamin: 'Benjamin of Tudela’s Travels',
  coffee: 'Coffeehouse', garrison: 'Garrison towns', mawla: 'Mawla (“client”)',
  turktajik: 'Turk-Tajik relationship (a.k.a. “People of the Pen and People of the Sword”)',
  shia: 'Shi‘at ‘Ali (the “party of Ali”)', shuubiyya: 'Shu‘ubiyya debates', umma_doc: 'Umma document', khanaqah: 'Khanaqah (“Sufi lodge”)'
};

// Chronology list from the finalized guide. Before 1750, answers within 50 years count.
export const CHRONO_FINAL = [
  {id: 'f-uruk', name: 'The Uruk Period (Mesopotamia)', start: -4000, end: -3000, cls: 4, hook: 'The first cities, and the first writing at Uruk, used for keeping accounts.'},
  {id: 'f-old-kingdom', name: 'Old Kingdom, Egypt', start: -2600, end: -2100, cls: 7, hook: 'The age of the great pyramids, such as Khufu’s at Giza.'},
  {id: 'f-old-babylonian', name: 'Old Babylonian Period (Mesopotamia)', start: -2000, end: -1600, cls: 6, hook: 'Hammurabi rules from Babylon and sets up his stele.'},
  {id: 'f-new-kingdom', name: 'New Kingdom, Egypt', start: -1550, end: -1100, cls: 7, hook: 'Egypt’s imperial age: Akhenaten’s city at Amarna, and Egyptian rule over Nubia.'},
  {id: 'f-napatan', name: 'Early and Middle Napatan Period, Sudan', start: -1100, end: -650, cls: 9, hook: 'Kush is strong at Napata and later contests the southern Levant with Assyria.'},
  {id: 'f-neo-assyrian', name: 'Neo-Assyrian Period', start: -900, end: -610, cls: 8, hook: 'Assyria rules a diverse empire from palaces such as Ashurnasirpal II’s at Nimrud.'},
  {id: 'f-achaemenid', name: 'Achaemenid Period', start: -530, end: -330, cls: 10, hook: 'Cyrus takes Babylon, and kings build Persepolis.'},
  {id: 'f-hellenistic', name: 'Hellenistic Kingdoms', start: -330, end: -30, cls: 11, hook: 'After Alexander, the Seleucids rule from cities such as Seleucia on the Tigris.'},
  {id: 'f-sasanian', name: 'Sasanian Dynasty', start: 225, end: 650, cls: 12, hook: 'Ardashir’s dynasty rules Iran until the Believers’ conquests.'},
  {id: 'f-umma', name: 'Umma Period', start: 622, end: 661, cls: 14, hook: 'From the Hijra in 622 to the death of Ali in 661.'},
  {id: 'f-umayyad', name: 'Umayyad Caliphate', start: 661, end: 750, cls: 15, hook: 'Begins as Ali dies (661), ends with the Abbasid revolution (750).'},
  {id: 'f-abbasid', name: 'Abbasid Caliphate (heyday)', start: 750, end: 950, cls: 16, hook: 'From the revolution in 750 to the start of the “Shi‘i century” around 950.'},
  {id: 'f-fatimid', name: 'Fatimid Caliphate', start: 950, end: 1175, cls: 17, hook: 'Take Egypt in 969 and found Cairo. The dynasty ends in 1171.'},
  {id: 'f-seljuk', name: 'Seljuk Empire', start: 1050, end: 1200, cls: 18, hook: 'Take power in 1040 and win at Manzikert in 1071.'},
  {id: 'f-mongol', name: 'Mongol + Ilkhan Khans', start: 1250, end: 1400, cls: 19, hook: 'Hülegü sacks Baghdad in 1258. Ilkhanid rule lasts to about 1400.'},
  {id: 'f-safavid', name: 'Safavid Empire', start: 1500, end: 1750, cls: 20, hook: 'Shah Isma‘il founds the empire in 1501. It ends in 1736.'},
  {id: 'f-ottoman', name: 'Ottoman Empire', start: 1300, end: 1918, cls: 21, hook: 'From a small frontier principality around 1300 to defeat in World War I.'},
  {id: 'f-mandate', name: 'Mandate Period (most of the Middle East under European colonial rule)', start: 1920, end: 1950, cls: 24, hook: 'The League of Nations hands the Ottoman Arab lands to Britain (Palestine, Transjordan, Iraq) and France (Syria, Lebanon).'},
  {id: 'f-cold-war', name: 'Cold War Era', start: 1950, end: 1990, cls: 26, hook: 'US–Soviet rivalry shapes the region, from Nasser and Suez to the 1953 coup in Iran, until the Soviet Union falls.'}
].map(p => ({...p, rule: 'final'}));

// Essay themes from the finalized guide. "Angle", "use" and "pairs" are this site's suggestions,
// built from the course materials; they are not from the instructors.
export const THEMES = [
  {key: 'race', name: 'Race and ethnicity',
    angle: 'The course treats both as social categories that change over time. Ask how groups were marked and ranked in each period, and how modern ideas of race were read back into the past.',
    use: ['race', 'hinge', 'sedentary', 'reliefs', 'kush', 'shuubiyya', 'mawla', 'aryan', 'orientalism'],
    pairs: [['shuubiyya', 'aryan', 'Abbasid elites argued over the prestige of lineage and language (800s CE) without modern pseudo-scientific race. The 19th-century Aryan myth turned language families into races.'],
      ['sedentary', 'hinge', 'Mesopotamians drew their main line of difference by lifestyle, settled or mobile. Modern US law classifies MENA people as white even when lived experience differs.']]},
  {key: 'sedentary', name: 'Sedentary vs. mobile populations',
    angle: 'Settled farmers, cities and states on one side, herders, nomads and mobile armies on the other: how each was imagined, and how states tried to govern or settle the mobile.',
    use: ['sedentary', 'catal', 'bow', 'garrison', 'turktajik', 'silk', 'mamluk'],
    pairs: [['sedentary', 'bow', 'Mesopotamian sources stereotype mobile pastoralists as outsiders (ancient Iraq). Mobile Turkic cavalry with the composite bow conquered settled lands and then partnered with their elites (1000s CE).'],
      ['garrison', 'turktajik', 'Conquering Arab tribes were settled in garrison towns (600s CE). Turkic warriors and Persian bureaucrats split military and administrative power (1000s CE). Reza Shah later forced Iran’s mobile groups to settle (1930s).']]},
  {key: 'universal', name: 'Universal empire',
    angle: 'Empires that claimed to rule the whole world and its many peoples, and the art, titles and rituals they used to say so.',
    use: ['reliefs', 'banquet', 'cylinder', 'persepolis', 'alexander', 'investiture', 'coins', 'suleiman'],
    pairs: [['reliefs', 'suleiman', 'Assyrian palace art showed tribute from many peoples (about 850 BCE). Suleiman claimed every title from Roman caesar to Persian shah (1500s CE).'],
      ['cylinder', 'coins', 'Cyrus presented himself as chosen to rule Babylon (539 BCE). Abd al-Malik’s coins stamped Islam and Umayyad rule across the empire (about 694 CE).']]},
  {key: 'exchange', name: 'Cultural and religious exchange and/or shared practices',
    angle: 'Ideas, objects, rituals and people moving across borders and between communities, which breaks down neat lines between East and West or between religions.',
    use: ['hellenism', 'herakles', 'bowls_magic', 'geniza', 'benjamin', 'nasir', 'silk', 'coffee', 'rumi'],
    pairs: [['herakles', 'bowls_magic', 'A Hellenistic god adapted for a local cult at Seleucia (Hellenistic and Parthian era). Incantation bowls used across religions in late Sasanian Iraq (500s–700s CE).'],
      ['geniza', 'coffee', 'Jewish merchants in Fatimid Cairo wrote Arabic in Hebrew script and traded from the Mediterranean to India (1000s–1100s). Coffee reached Iran by way of Yemen’s Sufis, and Isfahan’s coffeehouses mixed music and Shahnameh storytelling (about 1650).']]},
  {key: 'adaptation', name: 'Adaptation of past tradition',
    angle: 'Rulers and communities reusing an older past, real or imagined, to claim legitimacy or identity in their own time.',
    use: ['cylinder', 'karnamag', 'investiture', 'dome', 'shahnameh', 'isles', 'iranrev', 'nationalism'],
    pairs: [['karnamag', 'shahnameh', 'Sasanian writers tied Ardashir to the Achaemenids (late Sasanian period). The Shahnameh carried Iranian kingship into the Islamic era, and Reza Shah recast it as the national epic (1930s).'],
      ['cylinder', 'iranrev', 'The Shah made the Cyrus Cylinder the logo of his 1971 celebration of ancient kingship. The 1979 revolution looked instead to the early Umma.']]},
  {key: 'religion', name: 'Formation of new religious groups',
    angle: 'How religious communities formed and drew their boundaries slowly, often out of shared traditions, rather than appearing fully formed.',
    use: ['dss', 'isaiah', 'galatians', 'hanif', 'umma_doc', 'shia', 'mahdi', 'sufism', 'khanaqah'],
    pairs: [['galatians', 'umma_doc', 'Paul’s letter shows Jesus’s followers debating whether to stay Jewish (before 70 CE). The Umma document shows an inter-religious coalition at Medina (622 CE).'],
      ['dss', 'shia', 'At Qumran, books that became “biblical” sat alongside other writings, so the canon and the group’s boundaries were not yet fixed (about 200 BCE–100 CE). Ali’s partisans hardened into a “sect” only over centuries after the civil wars of 656–661.']]},
  {key: 'unfreedom', name: 'Unfreedom (various forms and manifestations)',
    angle: 'The many kinds of bound and coerced status the course traced, from labor owed to the state to enslaved soldiers, and how they changed.',
    use: ['khufu', 'amarna', 'mawla', 'mamluk'],
    pairs: [['khufu', 'mamluk', 'An organized, unequal labor force built the Great Pyramid (Old Kingdom). Enslaved soldiers trained for command served Islamic states from the Abbasids to the Ottomans, whose devshirme supplied the Janissaries.'],
      ['mawla', 'mamluk', 'Captives and converts joined Arab tribes as clients (600s–700s CE). The Mamluk Sultanate (1250–1516) ran a whole state on enslaved soldiers.']]},
  {key: 'language', name: 'Language and identity',
    angle: 'How language marked who belonged, from scripts and court languages to modern campaigns to make one language national.',
    use: ['vardan', 'coins', 'shuubiyya', 'turktajik', 'shahnameh', 'nationalism', 'aryan'],
    pairs: [['coins', 'shuubiyya', 'Abd al-Malik put Arabic on coins (690s CE). Abbasid elites debated Arab and Persian prestige, in Arabic (800s).'],
      ['shahnameh', 'nationalism', 'Ferdowsi wrote Iran’s epic in Persian (about 1000 CE). Reza Shah made Persian the only school language and purged Arabic loanwords (1930s).']]},
  {key: 'nationalism', name: 'Nationalism',
    angle: 'A modern idea, one people with one language and land, that the course contrasts with earlier empires and earlier ways of belonging.',
    use: ['nationalism', 'isles', 'tanzimat', 'armenian', 'partition', 'nasser', 'iranrev', 'vardan', 'suleiman'],
    pairs: [['suleiman', 'partition', 'A universal empire ruling many peoples as distinct communities (1500s). Twentieth-century partitions and population exchanges “unmixed” peoples to make uniform nation-states, from Lausanne (1923) to Palestine (1947–48).'],
      ['vardan', 'isles', 'An Armenian story from 451 CE retold to define modern Armenian identity. Philhellenes reimagined ancient Greece to make Greece “the West” (1819).']]},
  {key: 'legitimacy', name: 'Legitimacy (political and religious)',
    angle: 'How rulers and movements justified their power: gods and justice, descent, sacred buildings, titles, and revolutionary religion.',
    use: ['hammurabi', 'cylinder', 'investiture', 'karnamag', 'dome', 'coins', 'aqmar', 'mahdi', 'suleiman', 'iranrev', 'nasser'],
    pairs: [['investiture', 'suleiman', 'A Sasanian king shown receiving rule from the divine (after 224 CE). Suleiman claimed titles from every tradition (1500s).'],
      ['aqmar', 'iranrev', 'Fatimid caliph-imams displayed authority through buildings (1100s). The 1979 revolution rested authority on a revolutionary reading of Shi‘ism.']]}
];

// Links between terms, for the "build connections" tip. The first two come from the guide.
export const CONNECTIONS = [
  ['rumi', 'khanaqah', 'The guide’s own example: Rumi’s Sufi path and the lodges where masters taught disciples.'],
  ['alexander', 'hellenism', 'The guide’s own example: Alexander’s conquests spread Hellenism as a shared culture.'],
  ['napoleon', 'orientalism', 'The invasion of Egypt marks the birth of modern Orientalism and Egyptology.'],
  ['capitulations', 'tanzimat', 'The Tanzimat tried to end the European leverage over minorities that the capitulations created.'],
  ['mcmahon', 'sykes', 'An Arab kingdom promised in 1915, a secret Anglo-French division in 1916.'],
  ['sykes', 'balfour', 'With McMahon–Hussein, three wartime promises about the same lands.'],
  ['isles', 'hellenism', 'Philhellenes froze Greece in its ancient past, ignoring the later Greek world.'],
  ['nationalism', 'partition', 'One people per land led to population exchanges and partition plans.'],
  ['armenian', 'nationalism', 'The CUP’s Turkish Muslim nation-state turned minorities into targets.'],
  ['nasser', 'iranrev', 'Two anti-colonial revolutions with different visions for a decolonized Middle East.'],
  ['iranrev', 'umma_doc', 'The revolution held up the early Umma as its model society.'],
  ['cylinder', 'aryan', 'The Pahlavi state used Cyrus and pre-Islamic Iran to present a modern “Aryan” nation.'],
  ['shahnameh', 'nationalism', 'Reza Shah recast the Shahnameh as Iran’s national epic.'],
  ['mamluk', 'napoleon', 'France blamed Egypt’s Mamluk rulers to justify invading, and Muhammad Ali massacred the Mamluk elite in 1811.'],
  ['suleiman', 'nationalism', 'Universal empire over many peoples versus the nation-state’s one people.'],
  ['vardan', 'nationalism', 'The War of Vardan keeps being retold to define modern Armenian identity.'],
  ['race', 'aryan', 'Race as a social construction: the Aryan myth turned language families into races.'],
  ['orientalism', 'hammurabi', 'Orientalist literal readings of Hammurabi’s stele (Class 6).']
];
