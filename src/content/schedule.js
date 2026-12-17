// Course structure from the MIDEAST 200 syllabus, the unit and final study guides, and the Canvas class pages.
// Guiding questions are paraphrased (qsrc says from where). Readings are citations only: read them in full on Canvas.

export const CANVAS_URL = 'https://canvas.umich.edu/';
export const COURSE = {
  code: 'MIDEAST 200',
  title: 'Introduction to the Middle East: Issues in Race and Ethnicity',
  weights: [['Lecture participation', '25%'], ['Discussion section', '20%'], ['Map quiz', '5%'], ['Two unit tests', '30%'], ['Final exam', '20%']]
};

export const UNITS = [
  {n: 1, title: 'The Ancient Middle East', span: 'Neolithic to Late Antiquity', classes: [1, 12], test: 'unit-1', sections: [1, 6],
    blurb: 'Defining the region and its categories, then early farming, writing and states, the empires of Mesopotamia, Egypt, Nubia and Iran, and the religions of the Hellenistic and Sasanian worlds.'},
  {n: 2, title: 'Medieval and Early Modern', span: 'About 450 to 1700 CE', classes: [13, 21], test: 'unit-2', sections: [7, 11],
    blurb: 'Armenia between empires, the Believers’ movement and the caliphates, Turkic and Mongol rule, Sufi networks, and the Safavid and Ottoman empires.'},
  {n: 3, title: 'Colonialism and Its Legacies', span: 'About 1700 to the present', classes: [22, 27], test: 'final', sections: [12, 13],
    blurb: 'Napoleon in Egypt and modern Orientalism, Greek independence and nationalism, Ottoman reform and World War I, the mandates and Palestine, Atatürk’s Turkey and Pahlavi Iran, Nasser and the Cold War, the Iranian Revolution and the Gulf Wars.'}
];

export const PARTS = [
  {id: 'I', title: 'Orientation', classes: [1, 3]},
  {id: 'II', title: 'Inequality and the Early State', classes: [4, 9]},
  {id: 'III', title: 'Empire and Religion', classes: [10, 14]},
  {id: 'IV', title: 'Navigating Difference', classes: [15, 21]},
  {id: 'V', title: 'Colonialism and Its Legacies', classes: [22, 27]}
];

// status: 'posted' when the slides are in the course files, 'pending' otherwise.
export const CLASS_META = {
  1: {title: 'Welcome and Orientation', status: 'posted',
    questions: ['What is Middle East Studies?'], readings: [], primary: []},
  2: {title: 'Mapping the Middle East: Geography, Language, and Culture', status: 'posted',
    questions: ['What does the label “Middle East” actually mean?', 'How do culture, politics and language shape where the region’s borders are drawn?'],
    readings: ['Crouzet 2022, introduction, pp. 3–14', 'Antrim 2018, introduction, pp. 9–13, 15'], primary: []},
  3: {title: 'Race and Gender: Problems with Biology', status: 'posted',
    questions: ['How does this class define race and ethnicity, and how does race-making connect to other inequalities such as gender and religion?', 'How have these categories been applied to people from the MENA region in the US, and what problems does that create?'],
    readings: ['MES 200 Principles of Engagement', 'Gannon 2016, Scientific American blog post', 'Maghbouleh 2017, pp. 14–30, 35–39'], primary: []},
  4: {title: 'Agriculture, Writing, and the Early State', status: 'posted',
    questions: ['What did scholars first get wrong about how plants and animals were domesticated?', 'When did writing appear in ancient Iraq, and what was it used for?'],
    readings: ['Scott 2017, pp. 1–27'], primary: ['Uruk Vase (Iraq Museum 19606)', 'Beveled-rim bowls (UM Museum of Anthropological Archaeology)', 'Bulla (ISAC Museum D.15969)', 'Proto-cuneiform tablet (Met 1988.433.1)']},
  5: {title: 'Race before Race I: Mesopotamia', status: 'posted',
    questions: ['How have modern ideas of race been projected onto Mesopotamian sources?', 'How did Mesopotamian ways of marking outsiders resemble modern race, and how did they differ?'],
    readings: ['Collins 2021, pp. 39–46, 56–58', 'Bahrani 2006'], primary: ['The Marriage of Martu']},
  6: {title: 'Religion, Law, and Orientalism: Interpreting Hammurabi’s “Law Code”', status: 'posted',
    questions: ['What is Orientalism, and how did reading Hammurabi’s stele too literally feed Orientalist assumptions?', 'How does the stele present ideal justice, and should it be read as “law” at all?'],
    readings: ['Said, “My Thesis”', 'Said 1998, video (dir. Sut Jhally)', 'Van De Mieroop 2005, ch. 8'], primary: ['Stele of Hammurabi (Louvre SB 8)', 'Laws of Hammurabi (tr. Roth)']},
  7: {title: 'Ancient Egypt: Kingship and its Complications', guest: 'Prof. Katherine Davis', status: 'posted',
    questions: ['How did living and working conditions for laborers and administrators differ between the two Egyptian case studies?', 'Does knowing about the non-royal people behind building projects change how you see those monuments and their role?'],
    readings: ['Lehner 1997, pp. 6–19', 'Kemp 2012, pp. 17–21'], primary: []},
  8: {title: 'It’s a Small World: Diversity and the Assyrian Empire (900–600 BCE)', status: 'posted',
    questions: ['How did the Assyrian empire build an image of universal rule?', 'How has racialization shaped modern reconstructions of Assyria?'],
    readings: ['Bahrani 2014, pp. 115–44', 'Feldman, TED-Ed video'], primary: ['Throne room reliefs of Ashurnasirpal II', 'Black Obelisk of Shalmaneser III']},
  9: {title: 'Ancient Nubia: Destabilizing “Center” and “Periphery”', guest: 'Prof. Geoff Emberling', status: 'posted',
    questions: ['Why has the study of Nubia been pushed to the margins?', 'How did Nubia take part in, and shape, the connected world of Egypt, the Middle East and the Mediterranean?'],
    readings: ['Emberling 2019, pp. 1–15', 'TED-Ed 2021 video'], primary: []},
  10: {title: 'The Achaemenid Era: The Cyrus Cylinder, the Hebrew Bible, and the Notion of Sacral Kingship', status: 'posted',
    questions: ['Where do the Achaemenids continue Assyrian practice in royal ideology, architecture and administration?', 'How has racialization produced clashing images of Cyrus: messiah, enemy of the “West,” founder of human rights, national patriarch?'],
    readings: ['Waters 2022, pp. 1–10, 92–97'], primary: ['Cyrus Cylinder (tr. Finkel)', 'Isaiah 44:24–45:5', 'Getty, Persepolis Reimagined (online exhibit)']},
  11: {title: 'Early Judaisms and Christianities in the Hellenistic Middle East', status: 'posted',
    questions: ['Why do Seleucia on the Tigris and Roman Palestine undercut a clean split between “East” and “West”?', 'At what point, and why, did followers of Jesus start treating their movement as separate from other Jewish groups?'],
    readings: ['Kelsey Museum video', 'Messina and Versluys 2022, pp. 193–99', 'Greenspahn 2018, pp. 1–5'], primary: ['Statue of Herakles-Verethraghna (Iraq Museum 100178)', 'Paul’s Letter to the Galatians']},
  12: {title: 'Zoroastrianism and Religious Diversity in the Sasanian Period', status: 'posted',
    questions: ['Where did Zoroastrianism sit in the religious world of Late Antiquity (about 300–600 CE)?', 'How does Zoroastrianism complicate the usual story of where Judaism, Christianity and Islam came from?'],
    readings: ['Foster and Foster 2009, pp. 168–190'], primary: ['Account of the Deeds of Ardashir (tr. Zeke Kassock)', 'Reliefs at Naqsh-e Rostam']},
  13: {title: 'Armenians Between Rome and Persia', guest: 'Prof. Michael Pifer', status: 'posted',
    questions: ['What tensions did Armenian identity work through as Armenia became Christian?', 'How are those tensions remembered and used today?'],
    readings: ['Yeghishé, pp. 243–266'], primary: ['War Gods comic, “The War of Vardan”']},
  14: {title: 'The Qur’an and the Believers’ Movement in its Late Antique Context', status: 'posted',
    questions: ['How does the new Islamic polity fit into the wider world of Late Antiquity?'],
    readings: ['Bashir 2023, introduction', 'Donner 2010, selected pages'], primary: ['The Umma Document']},
  15: {title: 'Declaiming Difference: The Umayyads, Arabness, and Islam', status: 'posted',
    questions: ['How did the meanings of “Arab” and “Islam” change during this period?'],
    readings: ['Donner 2010, pp. 194–220', 'Heba Mostafa, video'], primary: ['Umayyad coins']},
  16: {title: 'Race before Race II: Abbasid Iraq', status: 'posted',
    questions: ['What tensions over identity and belonging appeared as Islam grew to include a larger, more varied population?', 'What standards did groups use to claim status, and how do they relate to race, lineage, creed and way of life?'],
    readings: ['Kennedy 1981, pp. 35–45'], primary: ['Three Abbasid Views on Difference']},
  17: {title: 'Fatimid Egypt: Rethinking Sects and Minorities', status: 'posted',
    questions: ['How did the Fatimid caliph-imams display their authority through buildings and ceremony?', 'What goes wrong when we read those practices only in terms of sect?'],
    readings: ['Baker 2019, pp. 1–5, 37–46, 88', 'Pruitt, video on al-Aqmar'], primary: ['Nasir-i Khusraw, travelogue (tr. Thackston)', 'Benjamin of Tudela, travels (tr. Adler)', 'Princeton Geniza Project']},
  18: {title: 'Turks, Tajiks, and the Institutionalization of Islam', status: 'posted',
    questions: ['What political changes came in the 1000s and 1100s, and what role did Turkic peoples have in them?', 'How did Khurasan’s Muslim Iranians, the “Tajiks,” work their heritage into Islamic frameworks to meet this new order?'],
    readings: ['Ansari 2014, pp. 46–64'], primary: ['Ferdowsi, Shahnameh: The First Kings (tr. Dick Davis)']},
  19: {title: 'More Than Just Silk: Networks of Knowledge in the Mongol Period', status: 'posted',
    questions: ['What did Sufi orders do in society?', 'How does Rumi describe the Sufi path?'],
    readings: ['Green 2012, pp. 71–91, 103–109'], primary: ['Two poems by Rumi (tr. Franklin Lewis)']},
  20: {title: 'Social Life and Urbanity in Safavid Iran', status: 'posted',
    questions: ['What were the main institutions of city life in the early modern period?', 'How did they help people form new senses of space, time and society?'],
    readings: ['Emami 2024, pp. 185–208'], primary: ['Safavid paintings', 'Optional: Ashiq, “Guide for Strolling in Isfahan” (tr. Emami)']},
  21: {title: 'The New Rome, the New Caliphate: The Ottomans and Universal Empire', status: 'posted', qsrc: 'slides',
    questions: ['How did the Ottomans claim legitimacy before rival powers and their own elites?', 'How did they build and “package” their empire over the centuries?'],
    readings: ['Necipoğlu 1991, “Conclusion: The Topkapı and Other Palatine Traditions,” in Architecture, Ceremonial, and Power, pp. 242–250 only'],
    primary: ['Video: Emine Fetvacı, “Ottoman Illustrated Histories” (Khamseen, 2020)', 'Agostino Veneziano’s engraving of Süleyman I in a four-tiered helmet-crown', 'Süleyman I’s letter to Francis I of France']},
  22: {title: 'Napoleon in Egypt', status: 'posted', qsrc: 'roadmap',
    questions: ['What global changes in the 1600s and 1700s affected Middle Eastern states and societies, and how?', 'Why did France invade Egypt, and how was the invasion justified?', 'How did the invasion shape the European study of the Middle East?'],
    readings: ['Cleveland and Bunton 2016, “The Loss of Ottoman Superiority,” pp. 46–48', 'Tignor 1993, pp. 2–14'], primary: ['al-Jabartī’s Chronicle (in Tignor 1993), pp. 24–30']},
  23: {title: 'How Greece Became the West: Orientalism, Philhellenism, and International Politics', status: 'posted', qsrc: 'roadmap',
    questions: ['How are European imperialism and the rise of nationalism in the Eastern Mediterranean connected?', 'What did political and intellectual figures do to resist or roll back European dominance in the region?'],
    readings: ['Kotsonis 2025, pp. 1–7', 'Cleveland and Bunton 2016, “The Beginnings of the Era of Transformation,” pp. 61–73, 89–92'], primary: ['Byron, “The Isles of Greece”', 'Statue of Theodoros Kolokotronis (from the Kotsonis reading)']},
  24: {title: 'Divide and Conquer: Colonialism and Nationalism (Part 1)', status: 'posted', qsrc: 'roadmap',
    questions: ['How did the Ottomans try to build a national identity of their own?', 'What happens when a multi-ethnic empire, with its own internal hierarchies, gives way to a nation-state model of one nation, one land, one language?', 'Why did British and French officials stir up tension between the groups they ruled, and how did that shape independence movements?'],
    readings: ['Cleveland and Bunton 2016, “The Arab Struggle for Independence,” pp. 206–219'], primary: ['Balfour Declaration', 'Sykes-Picot Agreement (with map)', 'Letter from Henry McMahon to Sharif Hussein of Mecca, 24 October 1915']},
  25: {title: 'Divide and Conquer: Colonialism and Nationalism (Part 2)', status: 'posted', qsrc: 'roadmap',
    questions: ['How did Europe’s imagined racial split between “Aryans” and “Semites” shape how new states were founded and held together, about 1900–1950?', 'How does the conflict in Israel/Palestine resemble other national conflicts that followed colonial rule?'],
    readings: ['Optional: Cleveland, A History of the Modern Middle East, ch. 10, “Authoritarian Reform in Turkey and Iran”', 'Optional: Cleveland, A History of the Modern Middle East, ch. 13, “The Palestine Mandate and the Birth of the State of Israel”'], primary: []},
  26: {title: 'Two Anti-Colonial Revolutions: Egypt (1952) and Iran (1978)', status: 'posted', qsrc: 'slides',
    questions: ['How did British colonialism together with Zionist nationalism affect Palestinian communities?', 'How did Nasser and Khomeini put anti-imperial feeling and rhetoric to work?', 'How were their plans for a Middle East free of colonial rule different?'],
    readings: ['Amin, Fortna and Frierson, eds., The Modern Middle East: A Sourcebook for History (2006), pp. 73–84, 273–83'], primary: ['Nasser, “Egypt’s Liberation” (1953)', 'Ali Shariati, Approaches to the Understanding of Islam (1968)']},
  27: {title: 'The Islamic Revolution and American Empire', status: 'posted', qsrc: 'slides',
    questions: ['Continued from Class 26: how did Nasser and Khomeini each use anti-imperial anger, and how did their goals differ?', 'How did American involvement with the region’s revolutionary governments change across the 1990s and early 2000s, especially after the Soviet collapse?', 'What pieces of Iraq’s and Mesopotamia’s past come back in The Iraqi Nights and The Book of Collateral Damage, and why does that matter?'],
    readings: ['Cleveland and Bunton 2016, ch. 25, “America’s Troubled Moment,” pp. 519–524'], primary: ['Dunya Mikhail, “The Iraqi Nights”', 'Sinan Antoon, The Book of Collateral Damage (excerpts)']}
};

export const SECTION_META = [
  {n: 1, activity: 'Pluralism Playdeck', classes: [1, 2]},
  {n: 2, activity: 'Writing in cuneiform', classes: [3, 4]},
  {n: 3, activity: 'Write your own law code', test: 'map-quiz', classes: [5, 6]},
  {n: 4, activity: 'Building timelines', classes: [7, 8]},
  {n: 5, activity: 'Dating biblical texts', classes: [9, 10]},
  {n: 6, activity: 'Unit Test 1 review', test: 'unit-1', classes: [11, 12], handout: true},
  {n: 7, activity: 'The Umma Document', classes: [13, 14]},
  {n: 8, activity: 'Umayyad-era coins', classes: [15]},
  {n: 9, activity: 'Visit to the Kelsey Museum', classes: [16, 17]},
  {n: 10, activity: 'Illustrate or perform a scene from the Shahnameh', classes: [18, 19]},
  {n: 11, activity: 'Trip to Hatcher Library Special Collections', classes: [20, 21]},
  {n: 12, activity: 'Review', test: 'final', classes: [24, 25]},
  {n: 13, activity: 'Thematic review for the final exam', test: 'final', classes: [26, 27]}
];

export const TESTS = {
  'map-quiz': {key: 'map-quiz', name: 'Map Quiz', weight: '5%', classes: [2],
    format: ['30 locations from the course list, labeled on a blank map', '10 minutes'],
    src: ['Course location list (IDs.pdf)', 'Syllabus']},
  'unit-1': {key: 'unit-1', name: 'Unit Test 1', weight: 'Unit tests together: 30%', classes: [1, 12],
    format: ['Section 1: true / false', 'Section 2: chronology, give the dates of each period', 'Section 3: multiple choice', 'Section 4: write 2 short IDs from 4 options'],
    order: ['tf', 'chrono', 'mc', 'sid'], minutes: 30, src: ['Test 1 study guide']},
  'unit-2': {key: 'unit-2', name: 'Unit Test 2', weight: 'Unit tests together: 30%', classes: [13, 21],
    format: ['Sections 1 and 2: true / false and multiple choice', 'Section 3: chronology, counted right within 50 years', 'Section 4: short IDs of 3–4 sentences'],
    order: ['tf', 'mc', 'chrono', 'sid'], minutes: 30, src: ['Test 2 study guide'],
    note: 'The study guide does not say how many IDs you write. Practice tests here use 2 of 4, the Test 1 format.'},
  'final': {key: 'final', name: 'Final Exam', weight: '20%', classes: [1, 27],
    format: ['True / false: 20 questions (20 pts)', 'Multiple choice: 20 questions (20 pts)', 'Chronology: 10 periods (20 pts)', 'Short IDs: write 4 of 6, 5 pts each (20 pts)', 'Thematic essay: 1 of 2 themes, about 2–3 paragraphs (20 pts)'],
    order: ['tf', 'mc', 'chrono', 'sid', 'essay'], minutes: 80, src: ['Final exam study guide', 'Final Exam page on Canvas']}
};
