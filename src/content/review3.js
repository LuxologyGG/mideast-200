// Question → lesson part (zero-based), directly relevant film clip, topic.
// A null clip keeps the review on the notes that address the question.
export const review3 = {
  q22a: [4, 'napoleon', 'Napoleon’s invasion of Egypt'],
  q22b: [4, 'napoleon', 'Napoleon’s invasion of Egypt'],
  q22c: [1, 'capitulations', 'Ottoman frontier treaties'],
  q22d: [2, 'capitulations', 'Ottoman capitulations'],
  q22e: [6, 'napoleon', 'The capture of the Rosetta Stone'],
  q22f: [6, null, 'The scripts on the Rosetta Stone'],
  q22g: [5, null, 'Al-Jabarti’s account of the invasion'],

  q23a: [5, 'isles', 'The Greek War of Independence'],
  q23b: [4, null, 'Philhellenism in architecture'],
  q23c: [4, 'isles', 'Byron and philhellenism'],
  q23d: [9, null, 'Financing the Suez Canal'],
  q23e: [6, null, 'Independence movements in the Balkans'],
  q23f: [8, null, 'Muhammad Ali’s reforms in Egypt'],
  q23g: [10, null, 'Egypt and European intervention'],

  q24a: [8, 'sykes', 'The Sykes-Picot Agreement'],
  q24b: [8, 'mcmahon', 'Britain and the Arab Revolt'],
  q24c: [4, 'armenian', 'Turkish nationalism before World War I'],
  q24d: [2, 'tanzimat', 'The Tanzimat reforms'],
  q24e: [9, 'sykes', 'British and French mandates'],
  q24f: [8, 'balfour', 'The Balfour Declaration'],
  q24g: [4, null, 'Abdülhamid II and the constitution'],

  q25a: [0, null, 'The treaties of Sèvres and Lausanne'],
  q25b: [2, 'partition', 'Greece and Turkey at Lausanne'],
  q25c: [3, 'aryan', 'Language and race in Europe'],
  q25d: [7, null, 'British immigration policy in 1939'],
  q25e: [8, 'partition', 'UN proposals for Palestine'],
  q25f: [9, null, 'Iraqi Jews and Zionism'],
  q25g: [6, null, 'Refugee policy under the British Mandate'],

  q26a: [4, 'nasser', 'The Free Officers and Nasser'],
  q26b: [6, 'nasser', 'The Suez Crisis'],
  q26c: [6, 'nasser', 'The Suez Crisis'],
  q26d: [7, null, 'Territory in the June 1967 War'],
  q26e: [2, null, 'The Nakba'],
  q26f: [5, null, 'The United Arab Republic'],
  q26g: [9, null, 'Pan-Arab politics in Syria and Iraq'],

  q27a: [2, null, 'Reza Shah and national identity'],
  q27b: [4, null, 'Mossadegh and Iranian oil'],
  q27c: [5, null, 'The Shah’s 1971 celebration'],
  q27d: [6, 'iranrev', 'The revolutionary coalition in Iran'],
  q27e: [7, 'iranrev', 'Iran’s revolutionary ideology'],
  q27f: [8, null, 'The Iran-Iraq War'],
  q27g: [9, null, 'The origins of the Gulf War']
};

// Anchor each period in its own class, using only clips whose timeline
// displays that period's exam dates. Class 24's wartime films predate the
// Mandate Period, so its review opens the lesson on the mandates.
export const reviewPeriods = {
  'f-uruk': [7, 'uruk_vase'],
  'f-old-kingdom': [3, 'khufu'],
  'f-old-babylonian': [5, 'hammurabi'],
  'f-new-kingdom': [7, 'amarna'],
  'f-napatan': [4, 'kush'],
  'f-neo-assyrian': [1, 'banquet'],
  'f-achaemenid': [2, 'persepolis'],
  'f-hellenistic': [4, 'hellenism'],
  'f-sasanian': [4, 'investiture'],
  'f-umma': [5, 'umma_doc'],
  'f-umayyad': [4, 'mawla'],
  'f-abbasid': [4, 'shuubiyya'],
  'f-fatimid': [3, 'nasir'],
  'f-seljuk': [4, 'bow'],
  'f-mongol': [2, 'silk'],
  'f-safavid': [3, 'coffee'],
  'f-ottoman': [0, 'suleiman'],
  'f-mandate': [9, null],
  'f-cold-war': [3, 'nasser']
};
