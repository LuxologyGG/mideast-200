// Field Notes. Each start frame belongs to its complete 30 fps unit film.
// The corresponding lesson part is zero-based. Balfour shares "Three promises,
// one land" with McMahon in Class 24, which has no separate Balfour part.
const base = 'https://mideast200-field-notes-2026.vercel.app/';

function film(unit, title, seconds, revision, rows) {
  const media = base + 'unit' + unit;
  const chapters = rows.map(([frame, cls, beat, key, title, when, place], i) => ({
    key, title, class: cls, beat, when, place,
    start: frame / 30,
    end: rows[i + 1] ? rows[i + 1][0] / 30 : seconds
  }));
  return {
    unit, title, seconds, chapters, revision,
    src: media + '.mp4?v=' + revision,
    track: media + '.vtt?v=' + revision,
    poster: base + 'cover' + unit + '.webp'
  };
}

export const films = {
  1: film(1, "Who gets remembered?", 702.667, 'a3da8228deb010f43a4d374c61725ccae650b86cb2353b28f3dca90ba4fbd106', [
    [0, 4, 2, "catal", "Çatalhöyük", "About 9000–7400 BCE", "Anatolia"],
    [732, 4, 9, "bowls", "Beveled-rim bowls", "From about 3500 BCE", "Mesopotamia and neighboring regions"],
    [1462, 4, 10, "uruk_vase", "Uruk vase", "About 3200–3000 BCE", "Uruk (Warka), southern Iraq"],
    [2180, 4, 8, "bulla", "Bullae and tokens", "About 3100 BCE", "Southern Iraq and Iran"],
    [2911, 7, 3, "khufu", "Khufu’s Great Pyramid", "About 2589–2566 BCE", "Giza, Egypt"],
    [3654, 5, 6, "sedentary", "Sedentary vs. mobile populations", "Around 2000 BCE · The Marriage of Martu around 1800 BCE", "Mesopotamia"],
    [4385, 6, 5, "hammurabi", "Hammurabi’s stele", "Around 1750 BCE · Reign 1792–1750 BCE", "Babylon, Mesopotamia"],
    [5128, 9, 2, "kerma", "Kerma elite tomb", "About 1600–1500 BCE", "Kerma, capital of Kush · Nubia"],
    [5833, 7, 7, "amarna", "Amarna", "Around the 1350s BCE", "Amarna, Egypt"],
    [6556, 7, 6, "aten", "Plaque showing Akhenaten and Nefertiti under the Aten", "About 1352–1336 BCE", "Amarna, Egypt"],
    [7287, 8, 4, "banquet", "Ashurnasirpal II’s Banquet Stele", "Mid-800s BCE", "Kalhu (Nimrud) in northern Iraq"],
    [8064, 8, 5, "reliefs", "Throne room and courtyard reliefs of Ashurnasirpal II", "About 850 BCE", "Kalhu (Nimrud), Assyria"],
    [8824, 8, 10, "obelisk", "Shalmaneser III’s Black Obelisk", "About 830 BCE", "Kalhu (Nimrud), Assyria"],
    [9555, 9, 4, "kush", "Kush / Nubia", "Egypt’s 25th Dynasty · about 720–664 BCE", "Middle Nile · Sudan"],
    [10357, 10, 5, "cylinder", "Cyrus Cylinder", "About 539 BCE · Just before 530 BCE", "Babylon"],
    [11100, 10, 6, "isaiah", "Isaiah 44–45", "Late sixth century BCE", "Babylonia"],
    [11860, 10, 10, "persepolis", "Persepolis reliefs", "From about 500 BCE", "Fars, Iran"],
    [12603, 11, 1, "alexander", "Alexander “the Great”", "356–323 BCE · Conquest of Persia 334–330 BCE", "Persia to India"],
    [13410, 11, 6, "hellenism", "Hellenism", "After Alexander · 330–30 BCE", "Babylon and Seleucia"],
    [14153, 11, 5, "herakles", "Seleucid statue of Herakles-Bahram", "Parthian period · Hellenistic kingdoms end 30 BCE", "Seleucia-on-the-Tigris, Iraq"],
    [14959, 8, 7, "dss", "Dead Sea Scrolls", "About 200 BCE–100 CE", "Caves above the Dead Sea"],
    [15702, 11, 10, "galatians", "Paul’s Letter to the Galatians", "Before 70 CE · Split begins after 70 CE", "Debate in Roman Jerusalem"],
    [16420, 12, 9, "investiture", "Investiture of Ardashir I", "After 224 CE", "Naqsh-e Rostam, near Persepolis"],
    [17178, 12, 8, "karnamag", "Account of the Deeds of Ardashir", "Around the 500s CE", "Iran"],
    [17921, 12, 13, "bowls_magic", "Magic Bowls", "500s–700s CE", "Mesopotamia"],
    [18639, 3, 2, "race", "Race and ethnicity", "From the 1400s CE", "Europe and the United States"],
    [19436, 6, 0, "orientalism", "Orientalism", "1978 CE · Edward Said’s critique", "Asia and the Middle East"],
    [20262, 3, 6, "hinge", "Racial hinge and racial loophole", "1978 CE onward · Cases in 1908–1923 CE", "United States"],
  ]),
  2: film(2, "Who belongs?", 673.4, 'df2c1330712744f939af755cf771a4635658bcadcdbf45db17306d2183f7a061', [
    [0, 13, 2, "vardan", "Battle of Avarayr · The War of Vardan", "451 CE", "Armenia"],
    [845, 14, 3, "hanif", "Hanif", "400s–600s CE", "Arabia, near Mecca"],
    [1659, 14, 5, "umma_doc", "Umma Document", "After the Hijra in 622 CE", "Medina (Yathrib)"],
    [2461, 15, 2, "garrison", "Garrison towns", "634–644 CE", "Fustat, Egypt · Basra and Kufa, Iraq"],
    [3310, 16, 0, "shia", "Shi‘at ‘Ali (the “party of Ali”)", "656–661 CE", "Kufa, Iraq"],
    [4147, 15, 3, "mawla", "Mawla", "From 661 CE", "Khurasan"],
    [4912, 16, 3, "mahdi", "Mahdi", "After 680 CE", "Karbala"],
    [5719, 15, 6, "dome", "Dome of the Rock", "691–692 CE", "Temple Mount, Jerusalem"],
    [6559, 15, 5, "coins", "Umayyad coin reform", "Around 694 CE", "Damascus"],
    [7394, 16, 7, "shuubiyya", "Shu‘ubiyya debates", "700s–800s CE", "Abbasid Iraq"],
    [8240, 16, 6, "mamluk", "Mamluk", "From the 800s CE", "Abbasid Iraq"],
    [9035, 18, 3, "shahnameh", "Shahnameh", "Around 900–1010 CE", "Khurasan"],
    [9853, 17, 5, "nasir", "Nasir-i Khusraw in Cairo", "11th century CE", "Fatimid Cairo, Egypt"],
    [10643, 18, 4, "bow", "Mobile armies", "11th century CE", "Merv, Central Asia"],
    [11363, 18, 5, "turktajik", "Turk-Tajik relationship", "1077 CE", "Seljuk Iran"],
    [12153, 18, 6, "madrasa", "Madrasa", "11th century CE", "Seljuk Iran"],
    [12943, 17, 8, "geniza", "Cairo Geniza", "Letter from 1103 CE", "Ben Ezra Synagogue, Fustat"],
    [13733, 17, 6, "aqmar", "Al-Aqmar mosque", "Early 12th century CE", "Fatimid Cairo, Egypt"],
    [14498, 17, 7, "benjamin", "Benjamin of Tudela’s Travels", "12th century CE", "Cairo, Egypt"],
    [15300, 19, 6, "sufism", "Sufism", "Spread in the 12th century CE", "Iran"],
    [16120, 19, 8, "khanaqah", "Khanaqah", "12th century CE", "Iran"],
    [16922, 19, 5, "rumi", "Rumi", "1273 CE", "Konya, Anatolia"],
    [17712, 19, 3, "silk", "Silk Road", "Peak around 1250–1350 CE", "Eurasia"],
    [18526, 21, 5, "suleiman", "Suleiman’s royal tiara and letter to the King of France", "1526 and 1538 CE", "Ottoman Empire and France"],
    [19388, 20, 7, "coffee", "Coffeehouse", "Around 1650 CE", "Isfahan, Iran"],
  ]),
  3: film(3, "Who makes the rules?", 444.167, '408e88358ff1f091f549d51dcacd1a55187351aa89b1363b6e53a72b420d855c', [
    [0, 22, 2, "capitulations", "Capitulations", "After 1699 CE", "Ottoman Empire"],
    [1017, 23, 0, "nationalism", "Nationalism", "c. 1790–1840 CE", "France"],
    [2025, 22, 4, "napoleon", "Napoleon’s invasion of Egypt", "1798–1801 CE", "Egypt, Ottoman Empire"],
    [3020, 23, 4, "isles", "“The Isles of Greece” by Lord Byron", "1819 CE", "Greece"],
    [4015, 24, 2, "tanzimat", "Tanzimat reforms", "c. 1839–1876 CE", "Ottoman Empire"],
    [5010, 25, 3, "aryan", "Antisemitism and the Aryan myth", "1800s CE", "Europe"],
    [6046, 24, 6, "armenian", "Armenian genocide", "1915–1917 CE", "Ottoman Anatolia"],
    [7225, 24, 8, "mcmahon", "McMahon–Hussein Correspondence", "1915 CE", "Mecca, Arabia"],
    [8232, 24, 9, "sykes", "Sykes-Picot Agreement", "1916 CE", "Ottoman Arab provinces"],
    [9202, 24, 8, "balfour", "Balfour Declaration", "1917 CE", "Ottoman Palestine"],
    [10184, 25, 2, "partition", "Partition and population exchange", "1923–1948 CE", "Lausanne, Greece, Turkey and Palestine"],
    [11247, 26, 4, "nasser", "Gamal Abdel Nasser", "1952–1970 CE", "Egypt"],
    [12280, 27, 6, "iranrev", "Iranian Revolution", "1978–1979 CE", "Iran"],
  ]),
};

// Group after calculating bounds. Adjacent clips in a class may be far apart
// in the unit film, and the two introductory classes have no dedicated clips.
export const classClips = Object.fromEntries(Array.from({length: 27}, (_, i) => [i + 1, []]));
for (const {chapters} of Object.values(films)) {
  for (const clip of chapters) classClips[clip.class].push(clip);
}
