// Classes 21–27, written from their slides and roadmaps after they posted (Nov 12 – Dec 10, 2026).
// Everything is paraphrased; no slide text or images are copied. Readings are cited, never summarized.
// Map pins are modern locations. Sensitive history (genocide, expulsion, war) follows the lecture's framing.

export const LATE_LESSONS = {
  21: {
    src: ['Class 21 slides'],
    summary: 'The Ottomans grew from a small frontier principality into a universal empire. Mehmed II claimed Rome’s legacy, Selim I took Egypt and the holy cities, and Suleiman styled himself ruler of the world. Succession rules, a two-tier society, composite law and gunpowder armies held the empire together, and the Janissaries came from the devshirme, another case of elite unfreedom.',
    terms: [
      {t: 'Beylik', d: 'A small Turkic principality. The Ottomans began as one in northwest Anatolia around 1300.', src: 'slides'},
      {t: 'Ghazi', ar: 'غازي', tr: 'ghāzī', d: 'A “warrior for the faith.” Early Ottoman raiders into Byzantine land, after booty and glory.', src: 'slides'},
      {t: 'Gunpowder empires', d: 'A label for the Ottomans, Safavids and Mughals, who built armies around cannons and muskets.', src: 'slides'},
      {t: 'Topkapı Palace', d: 'Mehmed II’s palace in Istanbul, built over the old Byzantine acropolis. Visitors crossed gate after gate to reach a secluded sultan.', src: 'slides'},
      {t: 'Law of fratricide', d: 'Mehmed II made it legal for a new sultan to kill his brothers, justified as preventing civil war.', src: 'slides'},
      {t: 'Reaya', ar: 'رعايا', tr: 're‘âyâ', d: 'The “protected flock”: tax-paying subjects, mostly peasants.', src: 'slides'},
      {t: 'Askeri', ar: 'عسكري', tr: '‘askerî', d: 'The military ruling class, split into men of the sword, men of the pen and men of religious knowledge.', src: 'slides'},
      {t: 'Kanun', ar: 'قانون', tr: 'kānūn', d: 'Royal law, one of four layers of Ottoman law with örf (custom), sharia (religious law) and yasa (Turco-Mongol law).', src: 'slides'},
      {t: 'Janissaries', ar: 'ینی چری', tr: 'yeni çeri', d: 'The “new army” formed in the 1370s: a standing infantry, the first European force to adopt firearms on a large scale.', src: 'slides'},
      {t: 'Devshirme', ar: 'دوشیرمه', tr: 'devşirme', d: '“Gathering”: a levy of adolescent boys from Christian subjects in the Balkans and Anatolia, converted and trained to serve as “slaves of the sultan.”', src: 'slides'}
    ],
    sources: [
      {name: 'Suleiman I’s letter to Francis I of France', when: '1526', where: 'Bibliothèque nationale de France, Supplément turc 1638', note: 'Suleiman lists his titles and conquests, then addresses the French king as ruler of a “province.”'},
      {name: 'Engraving of Suleiman I in a four-tiered ceremonial helmet-crown, by Agostino Veneziano', when: 'Before about 1540, when the artist died', note: 'The image you analyzed in the class activity.'},
      {name: 'Suleiman’s inscription in Moldavia', when: '1538', note: 'He calls himself shah in Baghdad, caesar in Byzantine lands and sultan in Egypt.'},
      {name: 'Chamber of Sacred Relics, Topkapı Palace', where: 'Istanbul', note: 'Said to hold relics of the prophets, including the Prophet Muhammad’s mantle, seal and banner.'}
    ],
    beats: [
      {h: 'From frontier principality to empire', map: {pins: [['Constantinople', 'Constantinople 1453']]}, p: [
        ['🏹', 'Around 1300 the Ottomans are a small Turkic principality (beylik) in northwest Anatolia. Their ghazis raid Byzantine land for booty and glory.'],
        ['🏙️', 'They settle down step by step, taking cities and pushing into the Balkans.'],
        ['🤝', 'Early on they are flexible: marriages and alliances with Byzantine and other Christian elites, and local princes kept on as “guests.”']],
        visual: {type: 'timeline', events: [{y: 1300, t: 'Beylik'}, {y: 1453, t: 'Constantinople'}, {y: 1514, t: 'Safavids beaten'}, {y: 1517, t: 'Egypt'}, {y: 1526, t: 'Letter to Francis'}, {y: 1566, t: 'Suleiman dies'}]}},
      {h: 'Three sultans to know', p: [
        ['💥', 'The Ottomans, Safavids and Mughals are called the “gunpowder empires.”'],
        ['📈', 'From the 1500s the Ottomans count among the Great Powers of Europe.']],
        visual: {type: 'tree', root: 'Building a universal empire', children: [{n: 'Mehmed II', s: 'r. 1451–1481, “the Conqueror”'}, {n: 'Selim I', s: 'r. 1512–1520, “the Grim”'}, {n: 'Suleiman I', s: 'r. 1520–1566, “the Magnificent,” “the Lawgiver”'}]}},
      {h: 'Mehmed II: a new Rome', img: 'Hagia Sophia', p: [
        ['⚔️', 'Mehmed takes Constantinople in 1453 and pulls a patchwork of vassal states into one realm.'],
        ['🏛️', 'His goal is to restore the Roman Empire under new rule. He calls himself Caesar and makes Hagia Sophia an imperial mosque, adding minarets.'],
        ['🏰', 'He builds Topkapı Palace, where a visitor passes through gate after gate before reaching the hidden sultan, a court centered on the ruler.'],
        ['🌐', 'Three kiosks stand for Greek, Persian and Ottoman culture, echoing the Turco-Mongol habit of showing the captured tents of beaten enemies: the world in one palace.']]},
      {h: 'Images of world rule', p: [
        ['🪐', 'The lecture shows the Sasanian king Bahram Gur and his seven portraits: seven days, seven regions of the world, seven planets. Together they map the cosmos as one dominion.'],
        ['📜', 'Other models of universal rule in play: Alexander, Hannibal, Caesar and the kings of the Shahnameh.']]},
      {h: 'Selim I: the Arab lands', map: {pins: [['Cairo', 'Egypt 1517'], ['Mecca', 'Mecca'], ['Medina', 'Medina']]}, p: [
        ['🗡️', 'Selim defeats the Safavids in 1514 and conquers Egypt in 1517.'],
        ['🕋', 'The Ottomans now hold “the Arab lands” and the two holy cities, Mecca and Medina.'],
        ['🧳', 'Topkapı’s Chamber of Sacred Relics is said to keep objects linked to the prophets, from Moses’s staff to the Prophet Muhammad’s banner.']]},
      {h: 'Suleiman: from empire to superpower', id: 'suleiman', img: 'Suleiman the Magnificent', p: [
        ['🌍', 'More conquests make the Ottomans the leading power of the Islamic world.'],
        ['🤝', 'Suleiman allies with France. His rival is the Habsburg Empire of “Christendom,” which allies with Safavid Iran: Catholic universalism against Muslim universalism.'],
        ['👑', 'In his 1526 letter to Francis I he stacks up titles and lands, then calls Francis king of “the province of France.”'],
        ['🎩', 'In class you interpreted an engraving of his four-tiered ceremonial helmet-crown, a visual statement to set beside the letter.']],
        visual: {type: 'tree', root: 'Titles the Ottomans claimed', children: [{n: 'Beg, khaqan', s: 'Turkic and Turco-Mongol'}, {n: 'Sultan, ghazi', s: 'Arabic'}, {n: 'Shah, shahanshah', s: 'Iranian'}, {n: 'Kayzer, imparator', s: 'Roman and Byzantine'}]}},
      {h: 'Holding the empire together', p: [
        ['👑', 'Any son of the sultan could inherit, so brothers fought for the throne. Mehmed II made fratricide legal “for the public good,” to head off civil war.'],
        ['🧩', 'The realm was treated as indivisible, against the usual drift toward splitting up.'],
        ['⚖️', 'Law came in layers: kanun (royal), örf (custom), sharia (religious) and yasa (Turco-Mongol). Kafadar, quoted in class, calls it a bricolage of Islamic, Inner Asian and Byzantine elements.']],
        visual: {type: 'tree', root: 'Ottoman law', children: [{n: 'Kanun', s: 'Royal law'}, {n: 'Örf', s: 'Custom'}, {n: 'Sharia', s: 'Religious law'}, {n: 'Yasa', s: 'Turco-Mongol law'}]}},
      {h: 'A two-tier society', p: [
        ['🌾', 'Below: the reaya, the tax-paying “protected flock,” mostly peasants.'],
        ['⚔️', 'Above: the askeri, the military ruling class, made up of men of the sword, men of the pen and men of religious knowledge.'],
        ['🔗', 'Compare the Turk-Tajik split of Class 18, the people of the sword and the people of the pen.']],
        visual: {type: 'compare', left: {h: 'Askeri (rulers)', items: ['Men of the sword (seyfiyye)', 'Men of the pen (kalemiyye)', 'Men of knowledge (ilmiyye)']}, right: {h: 'Reaya (subjects)', items: ['Pay taxes', 'Mostly peasants']}}},
      {h: 'Gunpowder and the Janissaries', img: 'Janissary', p: [
        ['💣', 'Giant siege guns helped break Constantinople’s very thick Theodosian walls in 1453.'],
        ['🔫', 'The Janissaries (yeni çeri, “new army”), founded in the 1370s, were a standing professional infantry and the first European force to take up firearms on a large scale.']]},
      {h: 'Where did the Janissaries come from?', id: 'mamluk', p: [
        ['⛓️', 'A review of unfreedom: enslaved household and farm labor, corvée labor owed instead of tax, and war captives made into soldiers, plus Islamic statuses like dhimmi, umm walad (an enslaved mother freed when her enslaver dies) and mawla.'],
        ['🛡️', 'Mamluks (“owned”) were enslaved men trained for war and command, used from the Abbasids in the 800s to the Ottomans in the 1800s: no local ties, a check on tribal armies, loyal in theory.'],
        ['🏰', 'The Mamluk Sultanate (1250–1516): Turkic mamluks overthrew the Ayyubids of Egypt and Syria. Bought young men, mostly from Central Asia and the Caucasus, trained in cohorts, studied in a madrasa, converted, were freed and served. The most talented or lucky became sultan.']]},
      {h: 'The devshirme', p: [
        ['🧒', 'The Ottoman version: a periodic levy of adolescent boys from Christian subjects in the Balkans and Anatolia, brought to the capital, converted and trained for the army or government.'],
        ['🎖️', 'The Janissaries came from this levy, and the best rose to the top posts as “slaves of the sultan.”'],
        ['⚠️', 'Elite unfreedom is still enslavement: coercive, resisted locally, and existing alongside chattel slavery.']]}
    ]
  },

  22: {
    src: ['Class 22 slides', 'Class 22 roadmap'],
    summary: 'From 1550 to 1750 the world around the Ottomans changed: Atlantic trade, cheap silver, new European rivals and the first big Ottoman defeats, which brought the capitulations. Napoleon’s invasion of Egypt (1798–1801) was short, but it gave birth to modern Orientalism and Egyptology.',
    terms: [
      {t: 'Colonization', d: 'Many strategies for European control and exploitation of foreign lands and markets. Projects in the Americas, Southeast Asia and India hit Ottoman and Safavid lands directly.', src: 'roadmap'},
      {t: 'Habsburgs', d: 'A European royal family with branches from Austria to Spain, and a chief Ottoman rival from the 1600s to the 1800s.', src: 'roadmap'},
      {t: 'Treaty of Karlowitz (1699)', d: 'The peace that followed a coalition of European powers’ first big win over the Ottomans. It set the 18th-century pattern: Europeans dictating terms, haggling over land, and claiming Ottoman Christians as theirs to protect.', src: 'roadmap'},
      {t: 'Capitulations', d: 'Later treaties that gave foreign merchants economic privileges and extended European claims over Ottoman and Safavid minorities.', src: 'roadmap'},
      {t: 'Industrial Revolution', d: 'From the 1770s it pushed British commerce ahead, undercutting Middle Eastern manufacturing and turning farms toward raw materials and cash crops.', src: 'roadmap'},
      {t: 'French Revolution (1789–99)', d: 'The overthrow of the French monarchy in the name of Enlightenment ideals: secularism, democracy, universal citizenship.', src: 'roadmap'},
      {t: 'Napoleon Bonaparte', d: 'French general who rose to power after the Revolution and invaded Egypt in 1798.', src: 'roadmap'},
      {t: 'Abd al-Rahman al-Jabarti', d: 'Egyptian scholar (1753–1825) of al-Azhar who witnessed the French invasion and wrote an account of it.', src: 'roadmap'},
      {t: 'Rosetta Stone', d: 'A Ptolemaic stele in three scripts, taken by the French in 1799 and captured by the British in 1801. Deciphering it began Egyptology.', src: 'slides'}
    ],
    sources: [
      {name: 'al-Jabarti’s chronicle of the French occupation', when: '1798', where: 'Cairo', note: 'Assigned in translation (Tignor 1993, pp. 24–30). Read it on Canvas.'},
      {name: 'Description of Egypt (Description de l’Égypte)', note: 'The giant survey of Egypt commissioned by Napoleon.'},
      {name: 'Rosetta Stone', when: 'Ptolemaic period', where: 'Found at Rashid (Rosetta); British Museum', note: 'Hieroglyphs, Demotic and Greek on one stone.'}
    ],
    beats: [
      {h: 'A changing world, 1550–1750', p: [
        ['💥', 'The Ottomans, Safavids and Mughals are the age’s “gunpowder empires.”'],
        ['🌊', 'From 1492 Europeans colonize the Americas. The Habsburgs and Russia’s Romanovs (from 1613) become major rivals.'],
        ['📉', 'Inside the Ottoman Empire: population growth, inflation from cheap American silver, trade moving from the Mediterranean to the Atlantic, and power shifting to the provinces.']],
        visual: {type: 'timeline', events: [{y: 1453, t: 'Constantinople'}, {y: 1492, t: 'Americas'}, {y: 1501, t: 'Shah Isma‘il'}, {y: 1520, t: 'Suleiman'}, {y: 1613, t: 'Romanovs'}, {y: 1683, t: 'Vienna'}, {y: 1699, t: 'Karlowitz'}]}},
      {h: 'Defeats on the frontier', map: {pins: [['Karlowitz', 'Karlowitz 1699'], ['Constantinople', 'Istanbul']]}, p: [
        ['⚔️', 'Border wars: Poland (1672), the failed siege of Vienna (1683) and the Treaty of Karlowitz (1699), the first major Ottoman defeat by a European alliance.'],
        ['📜', 'Karlowitz sets the 18th-century pattern: Europeans dictate terms over land outside their reach, haggle over who gets what, and claim Ottoman Christians as their own to protect.']]},
      {h: 'The capitulations', id: 'capitulations', p: [
        ['🏛️', 'An old custom let each religious minority run its own affairs under its own law. Later the same right went to foreign merchant colonies, such as the Italians.'],
        ['🧾', 'Now European powers demand the same privileges for themselves and their co-religionists: France protects Roman Catholics, and Orthodox Christians fall under Russian law and pay taxes to Russia.'],
        ['🎯', 'Ottoman land, people and concessions become prizes in a European competition.']]},
      {h: 'Decentralization and two revolutions', p: [
        ['🧒', 'The devshirme ends, local notables take power, and in Egypt rival Mamluk households run the country.'],
        ['🏭', 'The Industrial Revolution (from the 1770s) floods markets with British goods, undercutting local manufacture and pushing farms toward cash crops.'],
        ['🇫🇷', 'The French Revolution (1789–99) overthrows the monarchy in the name of secular, democratic citizenship. Napoleon rises in its wake.']]},
      {h: 'Napoleon invades Egypt', id: 'napoleon', img: 'Battle of the Pyramids', map: {pins: [['Alexandria', 'Alexandria'], ['Cairo', 'Cairo']], arrows: [['Alexandria', 'Cairo']]}, p: [
        ['🎯', 'With France and Britain at war, France’s goal is to cut Britain off from India.'],
        ['🎭', 'The pretext: rescuing Egypt for his Ottoman “friend,” Sultan Selim III.'],
        ['🚪', 'A British-Ottoman alliance pushes the French out. The occupation lasts only 1798–1801, but its consequences are long.']],
        visual: {type: 'timeline', events: [{y: 1789, t: 'French Revolution'}, {y: 1798, t: 'Invasion'}, {y: 1799, t: 'Stone found'}, {y: 1801, t: 'French out'}, {y: 1822, t: 'Hieroglyphs read'}]}},
      {h: 'Propaganda and an eyewitness', p: [
        ['📣', 'French propaganda pitched the invasion as friendly to Muslims and hostile to Catholics, and blamed the Mamluks for misrule. Property was seized.'],
        ['🖋️', 'Abd al-Rahman al-Jabarti, a scholar at al-Azhar, saw it all and wrote a chronicle, the assigned primary source.'],
        ['🔁', 'Recurring theme: a conqueror says he is freeing people from bad rulers. Where have you seen that before? Think back to Class 10.']]},
      {h: 'The “civilizing mission”', img: 'Rosetta Stone', map: {pins: [['Rosetta', 'Rashid (Rosetta)']]}, p: [
        ['🖨️', 'The French bring a printing press and scholars, who survey the country for the multi-volume Description of Egypt.'],
        ['🗿', 'They take the Rosetta Stone from Rashid. The British army captures it in 1801 and it goes to London.'],
        ['🔤', 'Three scripts (hieroglyphs, Demotic and Greek) let Champollion, with Thomas Young, decipher hieroglyphs in the 1820s.']]},
      {h: 'The birth of modern Orientalism', id: 'orientalism', p: [
        ['📚', 'The troops stay only four years, but they carry Enlightenment politics and science with them, and Egyptology and Orientalism become university fields.'],
        ['🧭', 'Edward Said, quoted in class, defines Orientalism as a Western style of ruling, reshaping and claiming authority over “the Orient.”'],
        ['🧪', 'Unpacking it: direct military force, claims of European cultural superiority that strip Egypt of its own past for “Western civilization,” and “pure” knowledge built inside a colonial project. Even math has a colonial history: the slides show Joseph Fourier.']]}
    ]
  },

  23: {
    src: ['Class 23 slides', 'Class 23 roadmap'],
    summary: 'Nationalism, a new idea from the age of the French Revolution, met philhellenism, Europe’s romance with ancient Greece. The Greek War of Independence (1821–29) set a pattern that broke the Ottoman Balkans into nation-states. Mahmud II and Muhammad Ali answered with reform, but debt brought British rule to Egypt in 1882.',
    terms: [
      {t: 'Nationalism', d: 'The idea that a state’s citizens should share descent, language and culture, forming a “nation.” Modern, but imagined as ancient.', src: 'slides'},
      {t: 'Philhellenism', d: 'Europe’s romantic love of everything Greek, cast as the root of Western civilization. Lord Byron was its best-known voice.', src: 'roadmap'},
      {t: 'Phanariots', d: 'Christian Greek administrators from Constantinople who managed much of the Ottoman Balkans and met ideas of national self-determination.', src: 'slides'},
      {t: 'Filiki Eteria', d: 'The “Society of Friends,” a secret revolutionary society behind the Greek revolt.', src: 'slides'},
      {t: 'Greek War of Independence (1821–29)', d: 'The revolt that turned an Ottoman province into the modern Greek state and set a pattern for later breakaway states.', src: 'roadmap'},
      {t: 'Muhammad Ali (r. 1805–1848)', d: 'Ottoman governor of Egypt who founded a family dynasty and reformed through a closed loop: cash crops, state factories, a conscripted army.', src: 'roadmap'},
      {t: 'Khedive', ar: 'خدیو', tr: 'khedīv', d: 'Viceroy: the title of Egypt’s autonomous rulers from Muhammad Ali’s family, still nominally Ottoman.', src: 'slides'},
      {t: 'Suez Canal (1869)', d: 'A French company held the concession. Egyptians did most of the labor and Egypt carried most of the cost, while France and Britain took the profits.', src: 'roadmap'},
      {t: 'Tanzimat (1839–1876)', ar: 'تنظيمات', tr: 'tanẓīmāt', d: 'Ottoman reforms run by bureaucrats trained in Europe, who layered European-style civil law over the religious communities’ own law.', src: 'roadmap'},
      {t: 'Urabi Revolt (1879–1882)', d: 'Colonel Ahmad Urabi’s attempt to expel British and French influence. It ended with direct British occupation.', src: 'roadmap'}
    ],
    sources: [
      {name: 'Lord Byron, “The Isles of Greece”', when: '1819', note: 'Assigned primary source, read in the class activity. Read it on Canvas.'},
      {name: 'Statue of Theodoros Kolokotronis', note: 'Assigned with the Kotsonis reading. The slides list him among the local warlords of the revolt.'},
      {name: 'Angell Hall, University of Michigan', when: '1924', where: 'Ann Arbor', note: 'A neoclassical building the lecture uses to show philhellenism at home.'}
    ],
    beats: [
      {h: 'What is nationalism?', id: 'nationalism', p: [
        ['💡', 'Nationalism is an idea. It takes shape with the French Revolution and the Romantic movement, about 1790–1840.'],
        ['🧬', 'It says a state’s citizens should share descent, language and culture. That shared package is “the nation.”'],
        ['🕰️', 'Nations are built in the modern era but imagined as primordial and as the natural basis for government.']],
        visual: {type: 'flow', steps: ['Shared descent', 'Shared language', 'Shared culture', '“The nation”']}},
      {h: 'Myth: nations are ancient', myth: true, scene: {type: 'stamp', base: 'Nations are ancient and natural', bad: 'MODERN', good: ['Built since the 1790s', 'Imagined as timeless']}, p: [
        ['🗣️', 'France as an example: in 1789 fewer than half its people spoke official French. Regional languages were targeted from 1794, and in the 1870s most people still had another native tongue.'],
        ['🏫', 'Ethnicity is made: standardize a language through state schools, then call the state natural because everyone speaks it.'],
        ['🚫', 'Belonging still had limits. Religion and racism narrowed who counted as French.']]},
      {h: 'Empire versus nation-state', p: [
        ['🏛️', 'The old imperial model, from the Assyrians and Achaemenids to the Umayyads, Mongols and Ottomans, took tribute from client communities and worked through existing local structures.'],
        ['🔄', 'In the 1800s that model is dropped for a much closer, often confrontational tie between state and individual, and the old autonomous communities become targets for nationalists.']],
        visual: {type: 'compare', left: {h: 'Multi-ethnic empire', items: ['Tribute from client communities', 'Uses existing local administration', 'Communities stay distinct', 'Less friction, less assimilation']}, right: {h: 'Nation-state', items: ['State deals with each individual', 'One people, one language', 'Old communities become targets']}}},
      {h: 'A diverse empire', p: [
        ['🕌', 'The Ottoman Empire was officially Sunni, but its core had large Greek, Slavic and Jewish populations.'],
        ['✡️', 'Sephardic Jews (speaking Ladino, Hebrew and Ottoman), Arabic-speaking Jews in the Levant, Palestine and Iraq, and Orthodox, Catholic (Maronite) and Armenian Christians, among many language groups.'],
        ['🪪', 'Before nationalism people named themselves by religion, family, place or trade. Ethnic identities existed, but nationalism let them be mobilized politically in new ways.']]},
      {h: 'Philhellenism: making Greece “the West”', id: 'isles', img: 'Angell Hall', p: [
        ['🏛️', 'European elites hold up ancient Greece as the model for Western art (neoclassicism) and politics (democracy), backed by the new fields of Classics and archaeology.'],
        ['🧊', 'Like Orientalism, it freezes “Greece” in antiquity as the West’s ancestor, the Self, and dismisses the Greek world of later centuries as fallen, the Other.'],
        ['🏫', 'Examples close to home: the Panthéon in Paris (1790) and U-M’s own Angell Hall (1924).'],
        ['✍️', 'The British Romantic poet Lord Byron writes “The Isles of Greece” in 1819. He later fights with the Greek rebels and dies in their camp in 1824.']]},
      {h: 'The Greek War of Independence (1821–1829)', map: {pins: [['Athens', 'Greece'], ['Constantinople', 'Istanbul']]}, p: [
        ['⚡', 'It is the first Ottoman revolt built on the nation-state idea and the first to carve a new state out of an Ottoman province.'],
        ['🧑‍💼', 'Background: a decentralized empire where Christian Greek administrators, the Phanariots, managed the Balkans and picked up ideas of self-determination and classical Greece.'],
        ['👥', 'Players: philhellenes like Byron, Phanariot elites like the Ypsilantis brothers and the secret Filiki Eteria, and local warlords like Theodoros Kolokotronis.'],
        ['📅', '1821: a peasant revolt over high taxes is taken over by the Ypsilantis with nationalist claims. Western Europe and Russia send money and arms. 1829: the Ottomans concede, and Greece gets a king imported from Europe.']]},
      {h: 'A pattern that repeats', p: [
        ['🗺️', 'More states break away by the same path: Romania in 1829, Serbia in 1830, Bulgaria in 1878.'],
        ['💔', 'Ethnic cleansing arrives with it: massacres of minorities and a breakdown of shared administration and coexistence. Making one nation meant defining another group to remove.'],
        ['🇺🇸', 'A local echo: Ypsilanti, Michigan, is named for Demetrios Ypsilantis.'],
        ['❓', 'A question from class: what is the difference between valuing your heritage and ethnonationalism?']],
        visual: {type: 'flow', steps: ['Local revolt over taxes', 'Nationalist elites take it over', 'European powers step in', 'Treaty: a new nation-state']}},
      {h: 'Ottoman response: Mahmud II', p: [
        ['🗡️', 'After the Greek revolt, Sultan Mahmud II destroys the Janissaries and opens military academies with European instructors, later hotbeds of revolution.'],
        ['🏛️', 'He adds ministries (Interior, Treasury, Foreign Affairs) and a state press, and in 1826 a dress reform puts officials in the fez and frock coat.']]},
      {h: 'Muhammad Ali’s Egypt', img: 'Muhammad Ali of Egypt', p: [
        ['🏴', '1801: an Albanian Ottoman commander sent to secure Egypt after the French leave. 1805: made governor (khedive). 1807: pushes out the British.'],
        ['🗡️', '1811: he massacres the Mamluk elite and begins expanding and modernizing.'],
        ['🔁', 'His plan: a trade surplus from cash crops pays for state factories (shoes, textiles, small arms) and a conscripted peasant army that consumes their goods, a closed loop.'],
        ['🚫', 'He fights for the Ottomans against the Greeks, then turns his army on Sudan, Syria and Anatolia and menaces the sultan himself, until European powers stop him.']],
        visual: {type: 'flow', steps: ['Cash crops', 'State factories', 'Conscripted army', 'Buys the goods']}},
      {h: 'Suez, cotton and debt', img: 'Suez Canal', map: {pins: [['Suez', 'Suez Canal'], ['Cairo', 'Cairo']]}, p: [
        ['🧵', 'Muhammad Ali’s heirs rule as khedives. Cotton prices soar while the US Civil War cuts American supply (1861–65), paying for railroads, the Suez Canal and a French-style quarter of Cairo.'],
        ['🚢', 'The canal opens in 1869. Egypt pays most of the costs while France and Britain take the profits.'],
        ['📉', 'Cotton crashes in the 1870s. Foreign debt climbs from £3 million in 1863 to £68 million in 1876, Egypt defaults, and its British and French creditors become its real rulers.']]},
      {h: 'British takeover', p: [
        ['✊', '1879: a constitutional movement is crushed by the French and British. From 1879 to 1882 the officer Ahmad Urabi forms a nationalist party and leads uprisings against foreign rule.'],
        ['🇬🇧', '1882: Britain invades. Formal British rule lasts until 1956, with Lord Cromer as consul-general (1883–1907).'],
        ['🧭', 'Takeaways: capitulations made many Ottoman minorities try to become foreigners in their own country, so religion slowly turned into nationality (Christian Greeks, Muslim Turks). Reform started as a way to compete with Europe and was often undercut by it.']],
        visual: {type: 'timeline', events: [{y: 1798, t: 'French invade'}, {y: 1805, t: 'Muhammad Ali'}, {y: 1821, t: 'Greek revolt'}, {y: 1829, t: 'Greece free'}, {y: 1869, t: 'Suez opens'}, {y: 1882, t: 'British invade'}]}}
    ]
  },

  24: {
    src: ['Class 24 slides', 'Class 24 roadmap'],
    summary: 'Between 1820 and 1914 European empires moved from informal pressure to direct rule. The Ottomans tried four answers to nationalism, ending with the Young Turks’ Turkish Muslim nation-state. World War I brought the Armenian and Assyrian genocides, three contradictory British and French promises, and mandates that divided the Arab provinces.',
    terms: [
      {t: 'Informal imperialism', d: 'Control without direct rule, through debt and extraction treaties, diplomatic pressure such as capitulations, and claims of cultural superiority.', src: 'slides'},
      {t: 'Tanzimat', ar: 'تنظيمات', tr: 'tanẓīmāt', d: 'Ottoman “reorganizations” run by bureaucrats educated in Europe, who stacked European-style institutions and law codes onto the existing system.', src: 'roadmap'},
      {t: 'Young Ottomans', d: 'Reformers who found the Tanzimat too superficial and wanted to root reform in Islamic and Ottoman frameworks. They helped bring the short-lived Constitution of 1876.', src: 'roadmap'},
      {t: 'Treaty of San Stefano (1878)', d: 'Ended the Russo-Turkish War and stripped the Ottomans of nearly all their Balkan provinces.', src: 'slides'},
      {t: 'Pan-Islamism', d: 'Abdülhamid II’s stress on the empire’s Islamic character, with himself as leader of the Sunni world.', src: 'slides'},
      {t: 'Young Turks', d: 'Intellectuals and officers opposed to the regime, who staged a coup in 1908.', src: 'roadmap'},
      {t: 'Committee of Union and Progress (CUP)', d: 'The far-right nationalist group in charge of the Ottoman government from 1913 to 1918.', src: 'roadmap'},
      {t: 'Armenian and Assyrian genocides', d: 'Mass expulsion and killing carried out by the CUP, aimed at Armenians in particular and other Christian groups in general. Roughly a million killed.', src: 'roadmap'},
      {t: 'Sayfo', d: '“The sword”: the Assyrian name for the genocide of Assyrians and Chaldeans (1915–17).', src: 'slides'},
      {t: 'Arab Revolt (1916–18)', d: 'The revolt against Ottoman rule in the Arab provinces. The struggle over this land set the borders of many modern states.', src: 'roadmap'},
      {t: 'Mandate system', d: 'The postwar League of Nations arrangement that let European powers run former Ottoman provinces until those were judged ready for self-rule. France got Syria and Lebanon; Britain got Palestine, Transjordan and Iraq.', src: 'roadmap'},
      {t: 'National Pact (1943)', d: 'Lebanon’s independence-era deal on “confessional representation”: the presidency for a Maronite Christian, the premiership for a Sunni Muslim.', src: 'slides'}
    ],
    sources: [
      {name: 'Letter from Henry McMahon to Sharif Hussein of Mecca', when: '24 October 1915', note: 'Assigned primary source. In class you mapped the zones it promised and excluded.'},
      {name: 'Sykes-Picot Agreement, with map', when: '1916', note: 'Assigned primary source: the secret Anglo-French division of the Arab provinces.'},
      {name: 'Balfour Declaration', when: '1917', note: 'Assigned primary source: the British promise of a “national home for the Jewish people” in Palestine.'},
      {name: 'British map of the McMahon–Hussein agreement', when: '1918', where: 'UK National Archives, reproduced in Imseis 2023', note: 'Marks what was promised to Hussein, what was excluded and what was “doubtful.”'},
      {name: 'T. E. Lawrence’s map for the War Cabinet’s Eastern Committee', when: 'November 1918', note: 'Divides the region by ethnicity and foreign power, with question marks.'}
    ],
    beats: [
      {h: 'From informal to formal empire', p: [
        ['💰', 'In the 1800s Europe controls the region without ruling it: debt and extraction treaties, diplomatic pressure through capitulations and legal privileges, and claims of cultural superiority.'],
        ['🗺️', 'By about 1900 this becomes a huge expansion of direct rule. 1820 to 1900 is a single lifetime, a speed the lecture compares to the Umayyad and Mongol conquests.'],
        ['⚙️', 'What is new: industrial capitalism (extraction instead of tribute, cheap imports that ruin local crafts, farmland turned into export monocrops), new forms of racialization (Orientalism, tied to rising antisemitism), and the nation-state.']]},
      {h: 'Everyone wants to be “Young”', p: [
        ['🧭', 'It becomes common sense that a nation-state is the price of modernity and development.'],
        ['🌐', 'Movements everywhere take names like Young Italy, Young Germany, Young Japan and Young Turkey, and early Zionists speak of the “New Jew.”']]},
      {h: 'Four Ottoman answers to nationalism', id: 'tanzimat', p: [
        ['🔧', 'Phase 1, the Tanzimat (the slides say 1840–1870): “reorganizations” built on the existing system to modernize, stop breakaway movements and end European leverage over minorities.'],
        ['⚖️', 'Muslim and non-Muslim subjects become legally equal. A new administrative class is trained, often abroad, alongside telegraphs, railroads, roads, factories and printing presses.'],
        ['⚠️', 'Unintended effects: old habits of coexistence break down, and sectarian strife and nationalist breakaway projects grow.']],
        visual: {type: 'tree', root: 'Ottoman nation-building', children: [{n: 'Tanzimat', s: '1840–1870: equality, reform'}, {n: 'Young Ottomans', s: '1860–1880: citizens, a constitution'}, {n: 'Abdülhamid II', s: '1876–1909: pan-Islamism'}, {n: 'Young Turks / CUP', s: '1908–1918: a Turkish Muslim nation'}]}},
      {h: 'Young Ottomans and a war', p: [
        ['🏭', 'The Young Ottomans call the reforms skin-deep: a new factory is not a society that makes its own knowledge. The journalist and playwright Namık Kemal is one of the founders.'],
        ['🪪', 'They want an Ottoman national identity rooted in Ottoman culture, with citizens who have a stake in the empire, which means a constitution. In 1876 they win one from the sultan.'],
        ['🔥', 'The same year a pan-Slavic revolt breaks out in the Balkans, and Russia joins in 1877. Newspapers feed Orientalist stereotypes (“Bulgarian Horrors,” “The Terrible Turk”) and the “Eastern Question.”'],
        ['✍️', 'The Treaty of San Stefano (1878) takes nearly all Ottoman Balkan provinces: Montenegro, Serbia, Romania, Bulgaria, Bosnia and Herzegovina.']]},
      {h: 'Abdülhamid II and the Young Turks', img: 'Hejaz railway', p: [
        ['🛑', 'Sultan Abdülhamid II (1876–1909) pushes back autocratically and rejects the constitutional movement.'],
        ['🕋', 'He stresses the empire’s Islamic character, calls himself leader of the Sunni world and builds the Hijaz railway for pilgrims to Mecca, which later backfires badly.'],
        ['🕵️', 'He treats Christian minorities as a European “fifth column,” targets Armenians and Assyrians/Chaldeans above all, and authorizes massacres in the 1890s.'],
        ['🦅', 'Officers and intellectuals opposed to him stage a coup in 1908. By 1913 the CUP, right-wing nationalists who want a Turkish Muslim nation-state, has won the struggle for control. War comes the next year.']]},
      {h: 'World War I (1914–1918)', map: {pins: [['Gallipoli', 'Gallipoli 1915–16'], ['Cairo', 'Egypt front'], ['Baghdad', 'Iraq: British takeover'], ['Mecca', 'Hijaz: Arab Revolt']]}, p: [
        ['⚔️', 'Allies: France, Britain and Russia. Central Powers: Germany, Austria-Hungary, the Ottomans and Bulgaria.'],
        ['🗺️', 'Fronts: Gallipoli (1915–16), where the Ottomans hold; the Caucasus, with terrible losses and the Armenian genocide; Egypt, a stalemate that alienates Arabs; Iraq, taken by Britain; and the Hijaz, where the Arab Revolt begins.'],
        ['💀', 'The death toll is catastrophic: about 2.5 million Ottoman Muslims (18% of the population), about 1 million Armenians (40%), about 250,000 Assyrians and Chaldeans (50%), 600,000 in greater Syria (40%), and 2 million more in the 1918–19 famine.']]},
      {h: 'The Armenian and Assyrian genocides', id: 'armenian', p: [
        ['🧭', 'The context the lecture gives: anger at the expulsion of Muslims from the Balkans, and fear that Russia would annex Anatolia using Armenians as proxies.'],
        ['📅', 'April 24, 1915: about 250 Armenian intellectuals are arrested, and many are killed.'],
        ['🚶', 'From 1915 to 1917 the CUP deports Armenians en masse: death marches, massacres, camps and forced conversion. Armenians call it “the Catastrophe.”'],
        ['✝️', 'Sayfo (“the sword”), 1915–17: an Ottoman attempt to deport Assyrian and Chaldean communities and resettle their land with Turkic groups. About 250,000 die and villages are emptied.']]},
      {h: 'The Arab Revolt (1916–1918)', p: [
        ['💷', 'Britain and France fund and encourage it, through High Commissioner Henry McMahon and the officer T. E. Lawrence (“Lawrence of Arabia”).'],
        ['🕋', 'They persuade Sharif Hussein, emir of Mecca, to rise against the Ottomans, with big promises.'],
        ['👑', 'Hussein’s sons: Faisal, king of Syria (1920) and then Iraq (1921–33), whose line ended in a 1958 coup; Abdullah, emir of Transjordan and then king of Jordan, whose great-grandson Abdullah II rules today; and Ali, king of the Hijaz until the Saudis ousted him in 1925.']]},
      {h: 'Three promises, one land', id: 'mcmahon', map: {pins: [['Adana', 'Adana'], ['Damascus', 'Damascus'], ['Basra', 'Basra'], ['Jerusalem', 'Palestine']]}, p: [
        ['✉️', '1915, the McMahon–Hussein letters: an Arab kingdom in exchange for revolt. In class you mapped which zones were promised and which excluded, watching Palestine.'],
        ['🤫', '1916, the Sykes-Picot Agreement: in secret, Britain and France plan to take the land for themselves, in zones of direct and indirect control.'],
        ['📜', '1917, the Balfour Declaration: a British promise of a “national home for the Jewish people” in Palestine, against a backdrop of rising European antisemitism.'],
        ['❓', 'Why Balfour, according to lecture: to win American Jewish support for US entry into the war, and to stop Germany from courting Zionist groups.']],
        visual: {type: 'tree', root: 'Wartime promises', children: [{n: 'McMahon–Hussein, 1915', s: 'An Arab kingdom for a revolt'}, {n: 'Sykes-Picot, 1916', s: 'A secret Anglo-French division'}, {n: 'Balfour, 1917', s: 'A Jewish “national home” in Palestine'}]}},
      {h: 'The mandates', id: 'sykes', map: {pins: [['Jerusalem', 'Palestine (Britain)'], ['Transjordan', 'Transjordan (Britain)'], ['Baghdad', 'Iraq (Britain)'], ['Damascus', 'Syria (France)'], ['Beirut', 'Lebanon (France)']]}, p: [
        ['🏛️', 'After the war the League of Nations hands former Ottoman provinces to European powers as “mandates,” to run until they are judged able to govern themselves.'],
        ['🗺️', 'Britain splits its share into Palestine, Transjordan and Iraq. France takes Syria and Lebanon.'],
        ['❓', 'T. E. Lawrence’s 1918 map for the War Cabinet had already carved the region by ethnicity and foreign power, question marks and all, with Armenia as an American client.']]},
      {h: 'Divide and rule: the French mandate', map: {pins: [['Damascus', 'Damascus'], ['Aleppo', 'Aleppo'], ['Beirut', 'Greater Lebanon']]}, p: [
        ['🚪', 'France expels King Faisal in 1920 and splits the territory on purpose into five “states”: Damascus, Aleppo, an Alawite state, Jabal al-Druze and Greater Lebanon.'],
        ['🎁', 'The tools: create distrust, and reward minority groups that collaborate.'],
        ['⛪', 'Greater Lebanon is drawn so the Maronites are the largest religious group, wholly dependent on France, while taking in Druze, Shi‘i and Sunni areas. The National Pact of 1943 reserves the presidency for a Maronite and the premiership for a Sunni.']]},
      {h: 'Wrapping up', p: [
        ['🇹🇷', 'Moving from empire to state, the Ottoman leadership adopts Europe’s ethno-nationalist model, with mass deportations, massacres and genocides.'],
        ['👥', 'Minority communities also put forward ethno-national categories, mobilized from inside and outside the group.'],
        ['🤞', 'European powers promise the same land to different groups while signing secret treaties to colonize it.']]}
    ]
  },

  25: {
    src: ['Class 25 slides', 'Class 25 roadmap'],
    summary: 'Four case studies from 1920 to 1950 show Europe’s imagined split between “Aryans” and “Semites” and the nation-state model at work: the Turkish Republic and the Greek-Turkish population exchange, the French mandate in Syria and Lebanon, the British Mandate of Palestine through 1948, and the fate of Iraq’s Jews. Pahlavi Iran is covered in Class 27.',
    terms: [
      {t: 'Treaty of Sèvres (1920)', d: 'A plan to split Ottoman Anatolia into British, French, Italian, Armenian, Greek and international zones. The Turkish National Movement rejected it and it was never ratified.', src: 'slides'},
      {t: 'Treaty of Lausanne (1923)', d: 'Ratified the Republic of Turkey and set the Greek-Turkish population exchange.', src: 'slides'},
      {t: 'Kemal Atatürk', d: 'Military officer who reconquered Anatolia after World War I and founded the Turkish Republic on the principles of secular Kemalism.', src: 'roadmap'},
      {t: 'Pan-Turkism', d: 'An ideology, built like the “Aryan” and “Semitic” races, that claimed a natural bond among speakers of Turkic languages from Anatolia to Central Asia.', src: 'roadmap'},
      {t: 'Aryan myth', d: 'A 19th-century story with no historical validity: an original conquering people, the “Aryans” (from the Avestan name ariya), as ancestors of all Europeans.', src: 'roadmap'},
      {t: 'Myth of “Semitic peoples”', d: 'The claim that people who speak languages of one family, such as Hebrew, Arabic and Akkadian, belong to one race.', src: 'roadmap'},
      {t: 'Zionism', d: 'A political movement from the 1880s that sought a nation-state for Jews, with many competing branches and visions.', src: 'roadmap'},
      {t: 'Yishuv', d: 'The Jewish community in Mandate Palestine, which organized against the British in the 1940s.', src: 'slides'},
      {t: 'Arab Revolt of 1936–39', d: 'A Palestinian Arab general strike and uprising after ten years of growing tension. Britain crushed it, then capped Jewish immigration.', src: 'roadmap'},
      {t: 'The Holocaust', d: 'The Nazi regime’s systematic murder of about 6 million Jews (1941–45), about two-thirds of European Jewry. It created a massive refugee crisis and renewed interest in Zionism.', src: 'roadmap'},
      {t: 'Nakba', ar: 'النكبة', tr: 'al-nakba', d: '“The disaster”: the flight and expulsion of Palestinian Arabs from the territory of the new Israeli state in 1948.', src: 'roadmap'},
      {t: 'Aliyah', d: 'Literally “ascent”: immigration of diaspora Jews to the land of Israel/Palestine.', src: 'roadmap'},
      {t: 'Mizrahi Jews', d: 'Jews from Arab lands. A shared Mizrahi identity formed as they moved to Israel.', src: 'slides'}
    ],
    sources: [
      {name: 'Iraqi Jewish parliamentary leader Khaduri Shukr, to the prime minister', when: '1943', note: 'Asks why Iraqi Jews should answer for a problem the British created.'},
      {name: 'Sasson Somekh, memoir quoted in Bashkin, New Babylonians', note: 'An Arabic-loving Baghdadi Jew explains why he left Iraq.'},
      {name: 'Harry Truman’s diary', note: 'Quoted in lecture (from Cohen 2009) for its antisemitic response to a request to admit refugees.'}
    ],
    beats: [
      {h: 'Turkey: from Sèvres to Lausanne', p: [
        ['✂️', 'The Treaty of Sèvres (1920) would have split Anatolia into British, French, Italian, Armenian, Greek and international zones, a “scramble” for Southwest Asia. Turkish nationalists rejected it and it was never ratified.'],
        ['🎖️', 'Mustafa Kemal “Atatürk,” a Young Turk, CUP member and WWI officer, rallies what is left of the army and retakes Anatolia (1919–23), including the Greco-Turkish War of 1919–22.'],
        ['🏛️', 'The Treaty of Lausanne (1923) ratifies the new Republic of Turkey.']],
        visual: {type: 'timeline', events: [{y: 1918, t: 'War ends'}, {y: 1920, t: 'Sèvres'}, {y: 1922, t: 'Greco-Turkish War ends'}, {y: 1923, t: 'Lausanne, Republic'}]}},
      {h: 'The new Turkish Republic', p: [
        ['☪️', 'Emphatically secular and ethno-nationalist. Pan-Turkism imagines every Turkic-speaking people as a single nation.'],
        ['🔤', 'Turkish switches to the Latin alphabet, a deliberate break with the past.'],
        ['🚫', 'The caliphate is abolished, Sufi orders are banned and the fez is outlawed.']]},
      {h: 'Engineering nations: the population exchange', id: 'partition', map: {pins: [['Athens', 'Greece'], ['Constantinople', 'Turkey']], arrows: [['Constantinople', 'Athens'], ['Athens', 'Constantinople']]}, p: [
        ['🔄', 'At Lausanne, Greece and Turkey agree to expel Orthodox Christians from Turkey to Greece and Muslims from Greece to Turkey at the same time.'],
        ['🧳', 'About 2 million people are uprooted, on top of about 1 million refugees already displaced.'],
        ['🏚️', 'The lecture’s point, drawing on William Stroebel: the fix for a refugee crisis was to create more refugees, and this forced “unmixing” of peoples was called pacification.']]},
      {h: 'Antisemitism and Orientalism: one paradigm', id: 'aryan', myth: true, scene: {type: 'stamp', base: '“Aryans” and “Semites” are races', bad: 'MYTH', good: ['Language families', 'No historical basis']}, p: [
        ['🧩', 'Rising European antisemitism is tied to Europe’s push for power over the Middle East.'],
        ['🗣️', 'Language-based nationalism sorts people into races: Christian Europe as “Aryan,” Jews and Arabs as “Semitic.”'],
        ['🪞', 'Through the 1800s Jews become the Other at home and Arabs the Other abroad, tangled up with European unease about Judaism, Islam and a non-Christian past.']]},
      {h: 'Zionism: many meanings', p: [
        ['🧭', '1880s–1948: a political movement to found a Jewish state, with different visions, some including non-Jewish Palestinians.'],
        ['🔀', 'Since 1948 the word covers a wide range of outlooks. The lecture notes that some Israeli Jews who back a binational state still call themselves Zionists, while in the US the same view might be called anti-Zionist.'],
        ['👤', 'Theodor Herzl (1860–1904), an early proponent: Zionism answers European antisemitism with a nationalist model of Jews as an ethnic group with a homeland. It catches on slowly, and the Holocaust has a big effect.']]},
      {h: 'Late Ottoman Palestine and migration', p: [
        ['👥', 'In 1881 Palestine has about 25,000 Jewish Palestinians (about 5%), mostly Arabic-speaking farmworkers, and about 50,000 Christians (10%).'],
        ['🚢', '1880–1920: antisemitism in Russia and Eastern Europe drives about 3 million Jews to emigrate. About 2 million go to the US, others to Britain, Argentina and Palestine.'],
        ['🔒', 'Jewish settlement in Palestine jumps once the US and Britain shut their doors.']]},
      {h: 'The British Mandate (1920–1948)', p: [
        ['🇬🇧', 'Britain first supports some Jewish immigration. Local Palestinians want independence from Britain and oppose the influx.'],
        ['🧠', 'Why, per lecture: Britain and the US adopt strict immigration quotas, and a Jewish state in Palestine is seen as a way to keep Jewish refugees out of the US and UK.'],
        ['😠', 'The backlash: economic pressure on Palestinians, and Christian and Muslim Palestinians coming to see Zionists as an extension of British colonialism.']]},
      {h: 'Rising tensions', p: [
        ['✊', 'The Arab Revolt in Palestine (1936–39) against British rule. Britain crushes it, then promises in the 1939 White Paper to restrict Jewish immigration.'],
        ['🚫', 'Antisemitism rises in Germany, and the US and UK are not immune: more Jewish refugees with nowhere to go. The Yishuv organizes against the British, and the militant group Irgun bombs the King David Hotel (1946).'],
        ['🕯️', 'The Holocaust: about 6 million Jews murdered (1941–45). Afterward Jewish communities worldwide unite behind Zionism.'],
        ['⚓', 'Britain still blocks immigration. A refugee ship is rammed at Haifa and its passengers sent back to camps in Germany, and President Truman refuses to resettle refugees in the US.']],
        visual: {type: 'timeline', events: [{y: 1917, t: 'Balfour'}, {y: 1920, t: 'Mandate'}, {y: 1936, t: 'Arab Revolt'}, {y: 1939, t: 'White Paper'}, {y: 1946, t: 'King David Hotel'}, {y: 1947, t: 'UN plan'}, {y: 1948, t: 'Israel, Nakba'}]}},
      {h: 'Partition, war and the Nakba (1947–1948)', img: 'United Nations Partition Plan for Palestine', map: {pins: [['Jerusalem', 'Jerusalem'], ['Haifa', 'Haifa']]}, p: [
        ['🗳️', '1947: Britain asks the UN for a plan. A minority proposes a federal state; the majority proposes two states with Jerusalem as an international zone. The lecture asks: does this look stable?'],
        ['🏳️', '1948: Britain withdraws, Haganah forces take control, and David Ben-Gurion declares the State of Israel. The Arab League, including Jordan and Egypt, declares war the next day. Its attacks are repelled except in East Jerusalem, and separate armistices follow.'],
        ['🏚️', 'About 700,000 Palestinian Arabs flee or are expelled, known in Arabic as the Nakba, “the disaster.” (The Class 26 slides give 750,000.)']]},
      {h: 'Iraqi Jews in the age of nation-states', map: {pins: [['Baghdad', 'Baghdad']]}, p: [
        ['📜', 'Jews have lived in Iraq as long as Judaism has existed, from the Babylonian Talmud of the Sasanian period to Benjamin of Tudela’s “Iraqi community.”'],
        ['🏙️', 'About 135,000 Iraqi Jews, Aramaic-speaking in the north and Arabic-speaking in Baghdad, where they were about a quarter of the population, with a real role in anti-colonial movements (1920–47).'],
        ['🔁', 'Antisemitism first looks like a European problem and leading Baghdadi Jews keep their distance from Zionism. That changes once Iraq joins the 1948 war: official anti-Zionism hardens into antisemitism, and in 1951 the two governments arrange for most Iraqi Jews to emigrate to Israel.']]},
      {h: 'Ripple effects', p: [
        ['🔄', 'Nationalist models produce population transfers again, as with Greece and Turkey.'],
        ['✡️', 'Middle Eastern and North African Jews move to Israel, some left stateless by diplomatic deals. A Mizrahi identity forms while Arabic and Aramaic are suppressed. Today about 45% of Israeli Jews have MENA heritage.'],
        ['⛺', 'The Palestinian refugee crisis continues: 1.6 million people in Gaza today descend from 1948 refugee families, and Jordan is home to 2.3 million Palestinian refugees.']]},
      {h: 'Throughlines', p: [
        ['🧬', 'Broad racial categories get mapped onto religion, culture, language and geography, which are all racialized.'],
        ['🛂', 'Ethno-national border regimes take shape, along with campaigns to police and “purify” language.'],
        ['👥', 'Internal and external Others are defined, then moved or set against each other.']]}
    ]
  },

  26: {
    src: ['Class 26 slides'],
    summary: 'How British colonialism and Zionist nationalism shaped Palestinian lives, from land policy under the Mandate to the Nakba. Then the Cold War Middle East: Nasser’s Egypt from the 1952 Free Officers coup through Suez (1956) and the June 1967 war, the Ba‘ath regimes in Syria and Iraq, and the PLO and Lebanon’s civil war. The lecture also began Pahlavi Iran, which Class 27 continues.',
    terms: [
      {t: 'Fellahin', ar: 'فلاحين', tr: 'fallāḥīn', d: 'Palestinian agricultural workers, who could not afford to buy the land they worked under British cash-purchase rules.', src: 'slides'},
      {t: 'Plan Dalet', d: 'A 1948 military plan to empty Palestinian villages, which both Israeli and Palestinian historians have documented. At least a third of the refugees trace to it.', src: 'slides'},
      {t: 'Free Officers', d: 'The Egyptian army officers who launched the 1952 coup and abolished the monarchy. Nasser consolidated power in 1954.', src: 'slides'},
      {t: 'Arab socialism', d: 'Nasser’s program of free education and government jobs, alongside land redistribution and price controls.', src: 'slides'},
      {t: 'Baghdad Pact', d: 'An alliance of Turkey, Iran, Iraq and Britain to contain Soviet expansion. Nasser refused to join.', src: 'slides'},
      {t: 'Suez Crisis (1956)', d: 'After Nasser nationalized the canal, Britain, France and Israel attacked Egypt. The US and USSR forced them to withdraw.', src: 'slides'},
      {t: 'United Arab Republic (1958–61)', d: 'The union of Egypt and Syria under Nasser.', src: 'slides'},
      {t: 'June 1967 (“Six-Day”) War', d: 'Israel’s preemptive strike destroyed most Egyptian, Jordanian and Syrian air power; Israel occupied Sinai, Gaza, the West Bank and the Golan Heights.', src: 'slides'},
      {t: 'Ba‘ath Party', ar: 'البعث', tr: 'al-baʿth', d: 'Founded in 1946: secular, pan-Arab, socialist and anti-imperialist. It ruled Syria (Hafez al-Assad) and Iraq (Saddam Hussein).', src: 'slides'},
      {t: 'Black September (1970)', d: 'Jordan’s army drove out the PLO, which moved to Lebanon.', src: 'slides'}
    ],
    sources: [
      {name: 'Yusuf al-Khalidi’s reply to Theodor Herzl', when: '1899', where: 'Jerusalem', note: 'The mayor of Jerusalem points out that Palestine is Ottoman land with its own inhabitants.'},
      {name: 'Yitzhaq Epstein’s speech to the Seventh Zionist Congress', when: '1907', note: 'Warns that Palestine has no empty fields and describes families leaving their village.'},
      {name: 'British and American newsreels on the Cold War Middle East', note: 'Compared in the class activity.'},
      {name: 'Salah Inani, “A Hundred Years of Enlightenment” (painting)', note: 'Shows the stars of Egypt’s cultural golden age.'}
    ],
    beats: [
      {h: 'A land without a people?', p: [
        ['🗣️', 'An early Zionist slogan, shown in lecture, called Palestine “a land without a people for a people without a land.”'],
        ['✉️', 'In 1899 Yusuf al-Khalidi, mayor of Jerusalem, answered Theodor Herzl: Palestine is part of the Ottoman Empire, and other people already live there.'],
        ['🔑', 'Three turning points: land and work from the 1880s to the 1930s, the Nakba of 1947–48, and Israel’s occupation of Gaza and the West Bank from 1967.']]},
      {h: 'Land and labor under the Mandate', p: [
        ['📜', 'A Tanzimat-era Ottoman land code clashed with local practice, so land was registered to wealthy families, often living in Beirut or Damascus.'],
        ['💵', 'British rules demanded cash for land, not payment in goods, so the fellahin could not buy the fields they farmed.'],
        ['🏚️', 'Zionist groups bought large tracts from absentee owners, and Palestinians were evicted and lost their livelihoods. In 1907 Yitzhaq Epstein told the Zionist Congress that the land was not empty.']],
        visual: {type: 'flow', steps: ['Land registered to absentee owners', 'Cash-only purchases', 'Zionist groups buy tracts', 'Farmworkers evicted']}},
      {h: 'The Nakba (1947–1948)', map: {pins: [['Lydda', 'Lyd and Ramle'], ['Jerusalem', 'Jerusalem'], ['Haifa', 'Haifa']]}, p: [
        ['🏚️', 'About 750,000 Palestinians are expelled from their homes, creating the Palestinian refugee crisis.'],
        ['📋', 'Plan Dalet set out to empty Palestinian villages. Historians on both sides have documented it; its results include the Deir Yassin massacre and the expulsion from Lyd, and at least a third of the refugees trace to it.'],
        ['🚶', 'Lyd and Ramle, July 1948: about 50,000–70,000 residents expelled, about 200 civilians killed in the Dahmash mosque, more deaths on the march and refugees robbed. The Labor Party leader Aharon Zisling condemned it at the time, in a remark quoted in lecture.']]},
      {h: 'World War II and a new world order', p: [
        ['🌍', 'An Axis “pincer” toward the Middle East is stopped at Stalingrad and El Alamein (late 1942). Turkey stays neutral, and Britain occupies Egypt, Iraq and the mandates.'],
        ['🧊', 'After 1945 Britain declines and the US rises. The Cold War pits the US and the “Free World” (capitalism, liberalism) against the USSR (communism, anti-imperialism).'],
        ['📈', 'Trends from 1945 to 1980: Cold War alliances, a population boom, fast urbanization, young officers from the lower urban and rural classes taking power, and the strong pull of independence movements.']]},
      {h: 'The rise of Nasser', id: 'nasser', map: {pins: [['Cairo', 'Cairo'], ['Suez', 'Suez Canal']]}, p: [
        ['😤', 'Backdrop: anger at British occupation and Egypt’s rulers. The Muslim Brotherhood, founded in 1928, is very popular.'],
        ['🔥', '1952: anti-British protests and fighting along the Suez Canal. The Free Officers launch a coup and abolish the monarchy.'],
        ['🎖️', 'Gamal Abdel Nasser, whose politics were formed in the 1948 war, consolidates power in 1954.']]},
      {h: 'Overturning the old order', img: 'Aswan Dam', map: {pins: [['Aswan', 'Aswan Dam'], ['Damascus', 'Syria (UAR)']]}, p: [
        ['🌾', 'Populism: land redistribution, price controls and national plebiscites.'],
        ['🏗️', 'Self-sufficiency: the Aswan Dam.'],
        ['🗣️', 'Arab nationalism: Egypt declared an “Arab nation,” the Muslim Brotherhood banned, “Arab socialism” (free education, government jobs) and opposition to British-backed monarchies.'],
        ['🚀', 'Exporting the revolution: the United Arab Republic with Syria (1958–61) and military intervention in Yemen (1962–67).']]},
      {h: 'Suez 1956: Nasser the anti-imperialist', p: [
        ['🚫', 'Nasser stays out of the Baghdad Pact, the anti-Soviet alliance of Britain, Turkey, Iran and Iraq.'],
        ['💸', 'He asks the World Bank to fund the Aswan Dam. When the US withdraws its loan offer, he nationalizes the Suez Canal (1956).'],
        ['⚔️', 'Britain and France make a secret deal with Israel to topple him: Israel invades Sinai, and British and French planes bomb Cairo and the Canal Zone.'],
        ['🏆', 'Washington and Moscow both denounce the attack and make the invaders pull out. Nasser comes out a pan-Arab hero.']],
        visual: {type: 'timeline', events: [{y: 1952, t: 'Free Officers'}, {y: 1954, t: 'Nasser in power'}, {y: 1956, t: 'Suez'}, {y: 1958, t: 'UAR'}, {y: 1962, t: 'Yemen'}, {y: 1967, t: 'June War'}, {y: 1970, t: 'Nasser dies'}]}},
      {h: 'A golden age, then the June 1967 War', p: [
        ['🎶', 'From 1955 to 1965 Egyptian music, film and writing flourish: Umm Kulthum, Abdel Halim Hafez, Naguib Mahfouz, Taha Hussein and more.'],
        ['📣', 'Nasser, wanting to renew his prestige, postures aggressively. Israel’s cabinet decides on a preemptive strike.'],
        ['✈️', 'Most of the Egyptian, Jordanian and Syrian air forces are destroyed, and Israel occupies Sinai, Gaza, the West Bank and the Golan Heights.']]},
      {h: 'After 1967', p: [
        ['⛺', '1.5 million Palestinian Arabs now live under Israeli occupation in the West Bank and Gaza. UN Resolution 242 is famous for its ambiguous wording, and large-scale settlement projects begin in 1977.'],
        ['💵', 'US aid to Israel climbs from $77 million in 1968 to $693 million in 1975.'],
        ['💔', 'A fatal blow to Nasser: he tries to resign in 1967 and dies in 1970. The Ba‘ath rises in Iraq and Syria, and Yasser Arafat becomes chairman of the PLO (1969).'],
        ['🔄', 'Anwar Sadat (from 1970) trades Nasserism for US patronage and foreign investment, eases the crackdown on Islamic political groups, fights the 1973 Yom Kippur War, makes peace with Israel at Camp David, and is killed by an Islamist cell in the army in 1981.']]},
      {h: 'The Ba‘ath in Syria and Iraq', p: [
        ['🏛️', 'Founded in 1946: secularist, pan-Arab, socialist and anti-imperialist, and popular in the military.'],
        ['🔫', 'Ba‘athist coups take Syria and Iraq in the 1960s. Officially neutral, both keep close ties with the USSR.'],
        ['👤', 'Saddam Hussein (from 1968) and Hafez al-Assad (from 1970) rule through personality cults, one-party rule, loyalists and repression.']]},
      {h: 'The PLO and Lebanon’s civil war', map: {pins: [['Beirut', 'Beirut']]}, p: [
        ['⛔', '“Black September” (1970): Jordan’s army drives out the PLO, which relocates to Lebanon. Factional fighting breaks out in 1975.'],
        ['💥', 'Syria invades (1976) and Israel invades (1978, 1982–85). The Sabra and Shatila massacres, the PLO displaced, and about 120,000 killed and a million wounded.'],
        ['🛢️', 'Arab oil producers (OAPEC) use an oil embargo as a diplomatic weapon, feeding anti-Arab anger in the US.']]},
      {h: 'Wrapping up', p: [
        ['🧩', 'What colonial divide-and-rule left behind.'],
        ['🔄', 'More coerced population transfer and ethnic cleansing driven by the nation-state principle.'],
        ['🌐', 'The Cold War’s weight in mid-century politics, and why nationalist, anti-imperial and populist messages drew so many followers as empires withdrew. Iran’s story continues in Class 27.']]}
    ]
  },

  27: {
    src: ['Class 27 slides'],
    summary: 'Iran from the Qajars to the Islamic Republic: Reza Shah’s secular nation-state and the Aryan myth, the 1953 coup, the Shah’s uses of the past, and the 1979 revolution. Then the Iran-Iraq War, the two Gulf Wars and the US occupation of Iraq, protest movements since 2009, and a wrap-up of the whole course.',
    terms: [
      {t: 'Qajar dynasty', d: 'A Turkic dynasty that rebuilt an empire based in Tehran in 1799, with borders close to modern Iran.', src: 'slides'},
      {t: 'Constitutional Revolution (1906–08)', d: 'Iran’s revolution for a constitution, followed by a Russian-backed counter-coup (1908–11).', src: 'slides'},
      {t: 'Reza Shah Pahlavi', d: 'Military officer who stabilized Iran after World War I, seized power in 1925, founded the Pahlavi dynasty and declared the nation-state of Iran rather than Persia.', src: 'roadmap'},
      {t: 'National Front', d: 'Mohammad Mossadegh’s coalition for a parliamentary monarchy and against British control.', src: 'slides'},
      {t: '1953 coup', d: 'The CIA and MI6 engineered the overthrow of Prime Minister Mossadegh after he nationalized Iran’s oil, restoring the Shah.', src: 'slides'},
      {t: 'Ali Shariati', d: 'Iranian intellectual (d. 1977) who argued Shi‘ism was incompatible with the Shah’s regime and recast early Shi‘i history in Marxist terms.', src: 'slides'},
      {t: '“Neither East nor West”', d: 'The revolution’s ideology: nativist, populist, anti-imperialist and anti-capitalist, with Shi‘i Islam as a force uniting Muslim resistance.', src: 'slides'},
      {t: 'Hijab', ar: 'حجاب', tr: 'ḥijāb', d: 'Head covering. Reza Shah banned women’s veiling; after 1979 it became compulsory, and women protested on March 8, 1979.', src: 'slides'},
      {t: 'Hostage Crisis (1979–81)', d: 'Students stormed the US embassy and held its staff 444 days, a shock to diplomatic norms.', src: 'slides'},
      {t: 'Iran-Iraq War (1980–88)', d: 'Launched by Saddam Hussein while Iran was in turmoil: the longest conventional war of the 20th century, with about a million casualties.', src: 'slides'},
      {t: 'Gulf War (1990–91)', d: 'Iraq invaded Kuwait in August 1990 and a US-assembled coalition pushed it back.', src: 'slides'},
      {t: 'Dual containment', d: 'The 1990s US policy of heavy sanctions on both Iran and Iraq.', src: 'slides'},
      {t: 'Arab Spring (2011)', d: 'Protests against injustice, crony capitalism and neoliberal policy that spread from Tunisia to Egypt, Libya, Syria, Bahrain and Yemen.', src: 'slides'}
    ],
    sources: [
      {name: 'Celebration of 2,500 years of Persian Empire', when: '1971', where: 'Persepolis', note: 'The Shah’s party, with the Cyrus Cylinder as its logo.'},
      {name: 'Tehran Is the Capital of Iran (film, dir. Kamran Shirdel)', when: '1966', note: 'Used to show the gap between the Shah’s image and lived experience.'},
      {name: 'War posters from Ba‘athist Iraq and the Islamic Republic of Iran', when: '1980s', note: 'Both sides call on the past. The Iranian posters are at the University of Chicago Library.'},
      {name: 'Protests and counter-protests at U-M Dearborn', when: 'November 1979', note: 'The hostage crisis felt in Michigan.'},
      {name: 'Dunya Mikhail, “The Iraqi Nights”', note: 'Assigned primary source, read in the class activity. Read it on Canvas.'}
    ],
    beats: [
      {h: 'Iran from the Qajars to 1915', map: {pins: [['Tehran', 'Tehran']]}, p: [
        ['👑', 'After the Safavid collapse in 1722 and about 80 years of decentralization, the Turkic Qajar dynasty builds a new empire from Tehran (1799), with borders close to modern Iran.'],
        ['🧲', 'Like the Ottomans, Iran is not directly colonized but is under heavy Russian and British pressure: concessions, extraction treaties and land grabs, met with reforms of mixed success.'],
        ['🔁', 'The Constitutional Revolution (1906–08) meets a counter-coup backed by Russia (1908–11). Russia keeps soldiers in the north until 1914 while Britain holds the Gulf, and in 1915 the two powers carve Iran into “spheres of influence.”']]},
      {h: 'Reza Shah’s new Iran (1925–41)', p: [
        ['🎖️', 'In World War I Russia withdraws after the 1917 revolution and Britain tries to make Iran a protectorate. The officer Reza Pahlavi pushes the British out and seizes power in 1925.'],
        ['🏛️', 'His model is a “new,” secular nation-state like Atatürk’s Turkey, with a single people, language, culture and center of power.'],
        ['🗣️', 'Persian becomes the national language. Schools allow only Persian, and “language police” purge Arabic loanwords. Yet Persian is the mother tongue of only about 60% of Iranians now, and of half or fewer in the 1930s.']]},
      {h: 'The Aryan myth in Iran', id: 'aryan', p: [
        ['🏷️', 'In 1934 Reza Shah has the world call the country “Iran” instead of “Persia”: “Persia” sounded Oriental, backward and despotic, “Iran” like a new, modern, “Aryan” state. (Review from Class 3.)'],
        ['🇫🇷', 'His son Mohammad Reza Pahlavi said in 1973 that Iranians were Easterners but Aryans, close in mindset to Europe, above all France.'],
        ['🇬🇧', 'European writers made the claim first: in 1892 Lord Curzon told English readers that Persians shared their Aryan ancestry (Class 25 slides).']]},
      {h: 'Uses of the past: building a nation', id: 'shahnameh', img: 'Tomb of Ferdowsi', p: [
        ['🏕️', 'Iran has no large population swap, but the state forces most of its mobile, non-Persian peoples to settle down.'],
        ['👔', 'Dress laws ban tribal clothing and women’s veiling and require brimmed hats for men.'],
        ['📜', 'Pre-Islamic Iran is emphasized: Islamic sites become museums, the Shahnameh is recast as the Iranian people’s national epic, and Ferdowsi’s tomb is rebuilt in the 1930s on Achaemenid models.']]},
      {h: 'Oil, occupation and the 1953 coup', p: [
        ['🛢️', 'Reza Shah is sympathetic to Nazi Germany. In World War II Britain and Russia invade (note the oil wells and the railroad from the Gulf to the Caspian), and Britain replaces him with his son Mohammad Reza. In 1946 British forces crush oil workers’ strikes.'],
        ['🗳️', 'Mohammad Mossadegh forms the National Front: a parliamentary monarchy, no ballot-rigging, the British out. He becomes prime minister in 1951 and nationalizes the oil industry in 1952, British-controlled since 1901.'],
        ['🕵️', '1953: a coup engineered by the CIA and MI6 overthrows him and restores Mohammad Reza Pahlavi.']],
        visual: {type: 'timeline', events: [{y: 1906, t: 'Constitution'}, {y: 1925, t: 'Reza Shah'}, {y: 1934, t: '“Iran”'}, {y: 1941, t: 'Occupied'}, {y: 1951, t: 'Mossadegh'}, {y: 1953, t: 'Coup'}, {y: 1971, t: '2,500 years'}, {y: 1979, t: 'Revolution'}]}},
      {h: 'The Shah’s 2,500-year party (1971)', id: 'cylinder', map: {pins: [['Persepolis', 'Persepolis']]}, p: [
        ['🎉', 'The Shah throws a party for “2,500 years of Persian Empire,” with the Cyrus Cylinder as its logo and the world’s royalty feasted in a tent city by Persepolis.'],
        ['🎯', 'The aims: draw an unbroken line from ancient to modern Iranian kingship, and show Iran off as a modern regional power. The lecture calls it Pahlavi ultra-nationalism.'],
        ['🎬', 'Kamran Shirdel’s film Tehran Is the Capital of Iran (1966) shows how far this image was from people’s lived experience.']]},
      {h: 'The Islamic Revolution (1978–79)', id: 'iranrev', p: [
        ['📖', 'Many intellectuals look for liberation by turning away from European ways of reading the world toward homegrown, Islamic ones. Ali Shariati, who died in 1977, argues Shi‘ism cannot coexist with the Shah’s regime and retells early Shi‘i history in Marxist terms.'],
        ['🌐', 'Ayatollah Khomeini leads the resistance from exile. Behind him stands a wide coalition: liberals and students, the ulema, several kinds of Marxists, merchants, and the poor of cities and villages.'],
        ['📅', '1978: protests are violently suppressed, which only brings more. 1979: the army and police give up, the Shah flees and Khomeini arrives.'],
        ['🇺🇸', 'Only months earlier, in December 1977, President Carter had toasted Iran as an “island of stability.”']]},
      {h: 'A new ideology', p: [
        ['🧭', '“Neither East nor West”: nativism, populism, anti-imperialism and anti-capitalism, in conversation with third-worldist figures like Frantz Fanon, Che Guevara, Fidel Castro and Malcolm X.'],
        ['☪️', 'Anti-nationalist: it casts Shi‘i Islam as the revolutionary bond of every Muslim fight against imperialism. A very modern reworking of Shi‘i thought, it calls up the early Umma as the model society.'],
        ['🧹', 'A Cultural Revolution tries to purge everything “Western,” and many Pahlavi dress rules are reversed. On March 8, 1979, women protest compulsory hijab.']],
        visual: {type: 'compare', left: {h: 'Pahlavi Iran', items: ['Secular nation-state', 'Ancient, “Aryan” Iran', 'Veil banned', 'Allied with the US']}, right: {h: 'Islamic Republic', items: ['Islam over nation', 'The early Umma as ideal', 'Hijab required', '“Neither East nor West”']}}},
      {h: 'Hostages and the Iran-Iraq War', map: {pins: [['Tehran', 'Tehran'], ['Baghdad', 'Baghdad'], ['Basra', 'Basra']]}, p: [
        ['🏢', 'Students storm the US embassy in 1979 and hold its staff 444 days, until January 20, 1981: a shock to diplomatic norms, a humiliation for Americans, and a spur to rising Islamophobia, felt even in protests at U-M Dearborn.'],
        ['⚔️', 'The Iran-Iraq War (1980–88): Saddam Hussein attacks while Iran is in turmoil. It is the longest conventional war of the 20th century.'],
        ['🪖', 'Like World War I: trenches, chemical weapons, terror bombing and human-wave attacks, including children, plus the “War of the Cities.” About a million casualties. Posters on both sides call on the past.']]},
      {h: 'The Gulf War (1990–91)', map: {pins: [['Kuwait', 'Kuwait'], ['Baghdad', 'Baghdad']]}, p: [
        ['📅', 'Context: the First Intifada (1987–92), the Oslo accords (1993–95) and their unraveling, the Second Intifada (2000–05), and the Soviet collapse (1990–91), which leaves the US as the uncontested world power.'],
        ['🛢️', 'Roots: Iraq resents the borders Britain drew in 1923, and the Iran-Iraq War has left it broke and owing Kuwait. Its army seizes Kuwait in August 1990, and a coalition assembled by the US drives it out.'],
        ['📉', 'Aftermath: past US support for Iraq reversed, infrastructure destroyed and thousands killed, uprisings crushed with 2 million Kurdish refugees, and sanctions that destroy the middle class.']]},
      {h: 'A new American strategy', p: [
        ['🧱', 'After the Cold War the US moves from proxies to its own presence in the Gulf: “dual containment,” with aggressive sanctions on Iran and Iraq and repeated bombing of Iraq.'],
        ['🔄', 'The goal shifts from keeping things stable (containing the USSR, securing oil) to toppling governments, in the name of a “New American Century” of intervention, free markets, privatization and democracy.'],
        ['🎯', 'After 9/11 it becomes a “war on terror”: Afghanistan (2001) for harboring Osama bin Laden, and Iraq (2003) over weapons of mass destruction that did not exist. On February 15, 2003, 6–10 million people protest worldwide.']]},
      {h: 'The US occupation of Iraq (2003–2011)', img: 'Al-Askari Shrine', map: {pins: [['Baghdad', 'Baghdad'], ['Samarra', 'Samarra']]}, p: [
        ['🪖', 'Disbanding the Iraqi army leads to a long counter-insurgency, and sectarian violence follows. About 500,000 Iraqis are killed, deaths the US did not systematically count.'],
        ['🏺', 'Museums and archaeological sites are looted.'],
        ['🏛️', 'A confessional government is formed, like Mandate-era Lebanon. Pushing Sunnis to the margins opens the door to ISIS, which appears in 2013. The al-Askari shrine in Samarra is bombed in 2006 and 2007.']]},
      {h: 'Myth: ancient hatreds', myth: true, id: 'orientalism', scene: {type: 'stamp', base: 'Sectarian conflict is ancient and inevitable', bad: 'ORIENTALISM', good: ['Modern contexts', 'Choices by leaders']}, p: [
        ['🎭', 'The lecture argues that secular leaders can benefit from stoking religious extremism, and gives examples from several governments.'],
        ['🧭', 'Orientalist narratives take conflicts that grew in specific modern contexts and present them as ancient, inevitable and inherent to the Middle East.']]},
      {h: 'Protest movements since 2009', map: {pins: [['Tehran', 'Green Movement 2009'], ['Tunis', 'Tunisia 2010–11'], ['Cairo', 'Tahrir Square 2011'], ['Istanbul', 'Gezi Park 2013']]}, p: [
        ['🟢', 'Iran’s Green Movement (2009) protests highly questionable election results.'],
        ['🌹', 'The Arab Spring (2011) protests injustice, crony capitalism and neoliberal policy. After Muhammed Bouazizi’s self-immolation (2010), Tunisia’s president flees in early 2011, and uprisings follow in Syria, Libya, Egypt, Bahrain and Yemen.'],
        ['🌳', 'Turkey’s Gezi Park protests (2013) push back against creeping authoritarianism.'],
        ['📣', 'Results vary: governments fall (Tunisia, Libya, Egypt, Yemen, Syria), civil wars drag on (Sudan, Yemen), crackdowns follow (Egypt, Bahrain), a “Second Arab Spring” comes in 2018 (Iraq, Sudan, Algeria), and Iran sees more protests (2017, 2019, 2022’s “Women, Life, Freedom,” 2025).']]},
      {h: 'Course wrap-up', p: [
        ['🔭', 'Deep history gives perspective: rich diversity, and a way of “weirding the familiar.”'],
        ['🏷️', 'Labels and identities change and vary. Race and ethnicity are constructed and shift over time.'],
        ['💥', 'Myths busted, narratives complicated.']]}
    ]
  }
};

// Practice questions for Classes 21–27, plus four true/false items built from the
// "common mistakes" the instructors flagged on Unit Test 2 (Class 24 slides).
export const LATE_Q = [
  {id: 'q21a', cls: 21, type: 'tf', prompt: 'After taking Constantinople in 1453, Mehmed II called himself Caesar.', answer: true, why: 'He aimed to restore the Roman Empire under new rule, took the title Caesar and made Hagia Sophia a mosque.'},
  {id: 'q21b', cls: 21, type: 'mc', prompt: 'Which conquest gave the Ottomans the two holy cities, Mecca and Medina?', options: ['Constantinople, 1453', 'Egypt, 1517', 'Baghdad, 1258', 'Rhodes, 1522'], answer: 1, why: 'Selim I conquered Mamluk Egypt in 1517, bringing the Arab lands and the holy cities under Ottoman rule.'},
  {id: 'q21c', cls: 21, type: 'tf', prompt: 'Under Suleiman, the Ottomans allied with the Habsburgs against France.', answer: false, why: 'Suleiman allied with France. The Habsburgs were his rivals and allied with Safavid Iran.'},
  {id: 'q21d', cls: 21, type: 'mc', prompt: 'What was the devshirme?', options: ['A tax on foreign merchants', 'A levy of Christian boys converted and trained for army or government', 'A Sufi lodge in Istanbul', 'The sultan’s law code'], answer: 1, why: 'The devshirme (“gathering”) took adolescent boys from Christian subjects, converted and trained them. The Janissaries came from it.'},
  {id: 'q21e', cls: 21, type: 'mc', prompt: 'In Ottoman law, what was kanun?', options: ['Religious law', 'Customary law', 'Royal law', 'Turco-Mongol law'], answer: 2, why: 'Kanun was royal law. Örf was custom, sharia religious law and yasa Turco-Mongol law.'},
  {id: 'q21f', cls: 21, type: 'tf', prompt: 'The Janissaries were the first European force to adopt firearms on a large scale.', answer: true, why: 'Founded in the 1370s as a standing infantry, they took up firearms en masse before other European armies.'},
  {id: 'q21g', cls: 21, type: 'mc', prompt: 'In his 1526 letter, how does Suleiman address Francis I?', options: ['As emperor of the West', 'As his brother and equal', 'As king of the province of France', 'As caliph of the Christians'], answer: 2, why: 'After listing his own titles and lands, Suleiman calls Francis king of “the province of France.”'},

  {id: 'q22a', cls: 22, type: 'tf', prompt: 'France’s strategic goal in invading Egypt was to cut Britain off from India.', answer: true, why: 'With France and Britain at war, Napoleon aimed at Britain’s route to India. Rescuing Egypt for Selim III was the pretext.'},
  {id: 'q22b', cls: 22, type: 'tf', prompt: 'The French occupation of Egypt lasted about twenty years.', answer: false, why: 'It lasted only from 1798 to 1801, when a British-Ottoman alliance drove the French out.'},
  {id: 'q22c', cls: 22, type: 'mc', prompt: 'Which 1699 treaty came after a coalition of European powers dealt the Ottomans their first major defeat?', options: ['Lausanne', 'Karlowitz', 'Sèvres', 'San Stefano'], answer: 1, why: 'The Treaty of Karlowitz set patterns of European haggling over Ottoman land and claims over Ottoman Christians.'},
  {id: 'q22d', cls: 22, type: 'mc', prompt: 'What were the capitulations?', options: ['Ottoman surrenders of Balkan cities', 'Privileges for foreign merchants that extended European claims over minorities', 'Mamluk tax registers', 'Treaties ending the Crusades'], answer: 1, why: 'They gave European merchants economic and legal privileges and let European powers claim to protect Ottoman minorities.'},
  {id: 'q22e', cls: 22, type: 'mc', prompt: 'Who captured the Rosetta Stone from the French in 1801?', options: ['The Ottoman army', 'The Mamluks', 'The British army', 'Champollion'], answer: 2, why: 'The British army captured it, and it was taken to London. Champollion later used it to decipher hieroglyphs.'},
  {id: 'q22f', cls: 22, type: 'tf', prompt: 'The Rosetta Stone carries hieroglyphs, Demotic and Greek.', answer: true, why: 'Three scripts on one text made it the key to deciphering hieroglyphs in the 1820s.'},
  {id: 'q22g', cls: 22, type: 'mc', prompt: 'Who was al-Jabarti?', options: ['A French Orientalist', 'An Egyptian scholar who chronicled the French invasion', 'A Mamluk commander', 'The Ottoman sultan in 1798'], answer: 1, why: 'Abd al-Rahman al-Jabarti, an al-Azhar scholar, wrote an eyewitness account of the invasion.'},

  {id: 'q23a', cls: 23, type: 'tf', prompt: 'The Greek War of Independence began in 1821 as a peasant revolt against high taxes.', answer: true, why: 'The Ypsilantis brothers then took it over and gave it nationalist claims.'},
  {id: 'q23b', cls: 23, type: 'mc', prompt: 'Which U-M building does the lecture use as an example of philhellenist neoclassicism?', options: ['Angell Hall', 'Hatcher Library', 'The Michigan Union', 'Rackham'], answer: 0, why: 'Angell Hall (1924), with the Panthéon in Paris (1790), shows ancient Greece held up as the West’s model.'},
  {id: 'q23c', cls: 23, type: 'tf', prompt: 'Lord Byron wrote “The Isles of Greece” and died while serving with the Greek rebels.', answer: true, why: 'He wrote the poem in 1819, joined the revolt and died in an army camp in 1824.'},
  {id: 'q23d', cls: 23, type: 'mc', prompt: 'According to lecture, who profited most from the Suez Canal?', options: ['Egypt', 'France and Britain', 'The Ottoman sultan', 'Russia'], answer: 1, why: 'Egypt paid most of the costs while France and Britain claimed the profits.'},
  {id: 'q23e', cls: 23, type: 'mc', prompt: 'Which states followed Greece out of Ottoman lands, per lecture?', options: ['Egypt, Syria, Iraq', 'Romania, Serbia, Bulgaria', 'Armenia, Georgia, Azerbaijan', 'Tunisia, Libya, Algeria'], answer: 1, why: 'Romania (1829), Serbia (1830) and Bulgaria (1878) repeated the pattern set by the Greek revolt.'},
  {id: 'q23f', cls: 23, type: 'tf', prompt: 'Muhammad Ali’s reform plan relied on an army conscripted from Egyptian peasants.', answer: true, why: 'Cash crops paid for state factories, and a conscripted peasant army consumed their goods.'},
  {id: 'q23g', cls: 23, type: 'mc', prompt: 'What happened to Egypt in 1882?', options: ['It won independence', 'Britain invaded and occupied it', 'France bought the Suez Canal', 'Muhammad Ali took power'], answer: 1, why: 'After debt and the Urabi revolt, Britain invaded in 1882 and ruled formally until 1956.'},

  {id: 'q24a', cls: 24, type: 'tf', prompt: 'The Sykes-Picot Agreement was announced publicly when it was signed in 1916.', answer: false, why: 'It was secret: Britain and France planned to divide the land while promising an Arab kingdom to Hussein.'},
  {id: 'q24b', cls: 24, type: 'mc', prompt: 'Which wartime promise offered an Arab kingdom in exchange for a revolt against the Ottomans?', options: ['The Balfour Declaration', 'The McMahon–Hussein correspondence', 'The Treaty of Sèvres', 'The National Pact'], answer: 1, why: 'In 1915 McMahon promised Sharif Hussein an Arab kingdom if he rose against the Ottomans.'},
  {id: 'q24c', cls: 24, type: 'mc', prompt: 'Which group took control of the Ottoman government in 1913 and sought a Turkish Muslim nation-state?', options: ['The Young Ottomans', 'The Committee of Union and Progress', 'The Filiki Eteria', 'The Free Officers'], answer: 1, why: 'The CUP, a right-wing nationalist group, ruled from 1913 to 1918.'},
  {id: 'q24d', cls: 24, type: 'tf', prompt: 'The Tanzimat made Muslim and non-Muslim subjects legally equal.', answer: true, why: 'Legal equality was one of its reforms, which also disrupted old practices of coexistence.'},
  {id: 'q24e', cls: 24, type: 'mc', prompt: 'Under the mandate system, which territories went to France?', options: ['Palestine and Transjordan', 'Iraq and Kuwait', 'Syria and Lebanon', 'Egypt and Sudan'], answer: 2, why: 'France took Syria and Lebanon. Britain took Palestine, Transjordan and Iraq.'},
  {id: 'q24f', cls: 24, type: 'mc', prompt: 'Why did Britain issue the Balfour Declaration, according to lecture?', options: ['To reward Sharif Hussein', 'To win US Jewish support for American entry into the war and stop German courting of Zionists', 'To settle the Armenian question', 'To end the Arab Revolt of 1936'], answer: 1, why: 'The lecture gives both motives, against a background of rising European antisemitism.'},
  {id: 'q24g', cls: 24, type: 'tf', prompt: 'Abdülhamid II embraced the 1876 constitution and the Young Ottoman program.', answer: false, why: 'He rejected the constitutional movement and turned to autocratic pan-Islamism.'},

  {id: 'q25a', cls: 25, type: 'tf', prompt: 'The Treaty of Sèvres was rejected by the Turkish National Movement and never ratified.', answer: true, why: 'Atatürk’s forces retook Anatolia, and the Treaty of Lausanne (1923) replaced it.'},
  {id: 'q25b', cls: 25, type: 'mc', prompt: 'What did Greece and Turkey agree to at Lausanne (1923)?', options: ['A shared capital at Istanbul', 'A simultaneous expulsion of Orthodox Christians and Muslims', 'Greek rule over western Anatolia', 'An end to the caliphate'], answer: 1, why: 'Orthodox Christians were expelled from Turkey and Muslims from Greece, uprooting about 2 million people.'},
  {id: 'q25c', cls: 25, type: 'tf', prompt: 'According to the roadmap, the “Aryan” race is a historically valid ancestral people of Europe.', answer: false, why: 'The Aryan myth has no historical validity. It turned a language family into an imagined race.'},
  {id: 'q25d', cls: 25, type: 'mc', prompt: 'Which British policy of 1939 promised to restrict Jewish immigration to Palestine?', options: ['The Balfour Declaration', 'The White Paper', 'The Partition Plan', 'Sykes-Picot'], answer: 1, why: 'After crushing the 1936–39 Arab Revolt, Britain issued the White Paper.'},
  {id: 'q25e', cls: 25, type: 'mc', prompt: 'What did the 1947 UN majority plan propose?', options: ['A single federal state', 'Two states with an international Jerusalem', 'A British protectorate', 'Union with Transjordan'], answer: 1, why: 'The minority proposed a federal state. The majority proposed two states with Jerusalem as an international district.'},
  {id: 'q25f', cls: 25, type: 'tf', prompt: 'Before 1948, leading Baghdadi Jews generally identified with the Zionist cause.', answer: false, why: 'Most prominent Baghdadi Jews did not at first, and Iraqi Jews played a real role in anti-colonial movements.'},
  {id: 'q25g', cls: 25, type: 'mc', prompt: 'Why did Britain and the US back Jewish immigration to Palestine, according to lecture?', options: ['Religious sympathy alone', 'To keep Jewish refugees out of their own countries under strict quotas', 'To weaken Atatürk', 'To protect the Suez Canal'], answer: 1, why: 'Both had strict immigration quotas, and a Jewish state in Palestine was seen as a way to limit Jewish immigration to the US and UK.'},

  {id: 'q26a', cls: 26, type: 'tf', prompt: 'The Free Officers’ coup of 1952 abolished Egypt’s monarchy.', answer: true, why: 'Nasser then consolidated power in 1954.'},
  {id: 'q26b', cls: 26, type: 'mc', prompt: 'What did Nasser do after the US withdrew its loan offer for the Aswan Dam?', options: ['Joined the Baghdad Pact', 'Nationalized the Suez Canal', 'Invaded Sinai', 'Dissolved the UAR'], answer: 1, why: 'He nationalized the canal in 1956, which led to the Suez Crisis.'},
  {id: 'q26c', cls: 26, type: 'tf', prompt: 'In the Suez Crisis, the US and USSR backed the British, French and Israeli attack.', answer: false, why: 'Both superpowers condemned the attack and forced a withdrawal, and Nasser became a pan-Arab hero.'},
  {id: 'q26d', cls: 26, type: 'mc', prompt: 'Which territories did Israel occupy in the June 1967 war?', options: ['Lebanon and Syria', 'Sinai, Gaza, the West Bank and the Golan Heights', 'Jordan and Iraq', 'Only East Jerusalem'], answer: 1, why: 'After a preemptive strike destroyed most Arab air power, Israel occupied all four.'},
  {id: 'q26e', cls: 26, type: 'mc', prompt: 'What does the Arabic word Nakba mean?', options: ['The return', 'The uprising', 'The disaster', 'The partition'], answer: 2, why: 'It names the expulsion and flight of about 700,000–750,000 Palestinians in 1947–48.'},
  {id: 'q26f', cls: 26, type: 'tf', prompt: 'The United Arab Republic joined Egypt and Syria from 1958 to 1961.', answer: true, why: 'It was part of Nasser’s effort to export the revolution.'},
  {id: 'q26g', cls: 26, type: 'mc', prompt: 'Which party, founded in 1946 as secular, pan-Arab and socialist, came to rule Syria and Iraq?', options: ['The Muslim Brotherhood', 'The National Front', 'The Ba‘ath Party', 'The CUP'], answer: 2, why: 'Hafez al-Assad and Saddam Hussein both rose through the Ba‘ath.'},

  {id: 'q27a', cls: 27, type: 'tf', prompt: 'In 1934 Reza Shah asked the world to call his country Iran instead of Persia.', answer: true, why: '“Iran” was meant to sound like a new, modern, “Aryan” state rather than the Oriental “Persia.”'},
  {id: 'q27b', cls: 27, type: 'mc', prompt: 'What happened to Mohammad Mossadegh in 1953?', options: ['He became shah', 'He was overthrown in a coup engineered by the CIA and MI6', 'He led the Islamic Revolution', 'He signed the Baghdad Pact'], answer: 1, why: 'After he nationalized Iran’s oil in 1952, the coup restored Mohammad Reza Pahlavi.'},
  {id: 'q27c', cls: 27, type: 'mc', prompt: 'What served as the logo of the Shah’s 1971 party for 2,500 years of Persian monarchy?', options: ['The Cyrus Cylinder', 'The Shahnameh', 'Persepolis reliefs', 'The Lion and Sun'], answer: 0, why: 'The Cyrus Cylinder tied Pahlavi kingship to an unbroken ancient line.'},
  {id: 'q27d', cls: 27, type: 'tf', prompt: 'The coalition behind the 1979 revolution included liberals, students, ulema and Marxists.', answer: true, why: 'Merchants and the urban and rural poor joined too, with Khomeini leading from exile.'},
  {id: 'q27e', cls: 27, type: 'tf', prompt: 'The revolution’s “Neither East nor West” ideology was strongly Iranian-nationalist.', answer: false, why: 'It was anti-nationalist, presenting Shi‘i Islam as uniting all Muslim resistance to imperialism.'},
  {id: 'q27f', cls: 27, type: 'mc', prompt: 'Who launched the Iran-Iraq War in 1980?', options: ['Ayatollah Khomeini', 'Saddam Hussein', 'Hafez al-Assad', 'The United States'], answer: 1, why: 'Saddam attacked while Iran was in revolutionary turmoil. The war lasted until 1988.'},
  {id: 'q27g', cls: 27, type: 'mc', prompt: 'Why did Iraq invade Kuwait in 1990, according to lecture?', options: ['To restore the caliphate', 'Anger at borders Britain drew and debts left by the war with Iran', 'To stop the Arab Spring', 'To join the Baghdad Pact'], answer: 1, why: 'Iraq resented the 1923 borders and was in debt, including to Kuwait.'},

  {id: 'qm16', cls: 16, type: 'tf', prompt: 'The Shu‘ubiyya debates were a simple contest between Arabs and non-Arabs.', answer: false, why: 'Flagged as a common Test 2 mistake: Ibn Qutayba and Bashshar were both of Persian descent. Elites argued over the relative prestige of groups by language, lineage and way of life.'},
  {id: 'qm17', cls: 17, type: 'tf', prompt: 'Fatimid rulers presented themselves as both imam and mahdi.', answer: true, why: 'Flagged on the Test 2 review: the Fatimid ruler claimed to be the imam-mahdi.'},
  {id: 'qm18', cls: 18, type: 'tf', prompt: 'The Seljuks were active in founding madrasas.', answer: true, why: 'Flagged on the Test 2 review. The Seljuk vizier Nizam al-Mulk founded the first ones.'},
  {id: 'qm19', cls: 19, type: 'tf', prompt: 'In the medieval period, Sufi networks were a major channel for spreading Sunni Islam.', answer: true, why: 'Flagged on the Test 2 review: true, even though Shi‘i Sufi orders also existed.'}
];

// Model short IDs for the 13 new terms on the final exam study guide, and the Unit 2 item
// that was pending until the Class 21 slides posted. Rubric: 2 / 1 / 1 / 1.
const src = (cls, extra = []) => [`Class ${cls} slides`, ...extra, 'Final exam study guide'];
export const IDS_LATE = {
  suleiman: {name: 'Suleiman’s royal tiara and letter to the King of France', cls: 21, kind: 'artifact',
    intro: 'Objects of Sultan Suleiman I (r. 1520–1566), Ottoman Empire: his 1526 letter to Francis I of France, and a four-tiered ceremonial helmet-crown known from an engraving by Agostino Veneziano (d. about 1540).',
    d1: 'The letter piles up titles (Sultan of Sultans, Shadow of God on Earth) and lands from the Mediterranean to Yemen, then addresses Francis as king of “the province of France.”',
    d2: 'The Ottomans claimed titles from every tradition (Turkic beg and khaqan, Arabic sultan, Persian shah, Roman caesar), and a 1538 inscription calls Suleiman shah in Baghdad, caesar in Byzantine lands and sultan in Egypt. The tiara, analyzed in class, makes the same claim visually.',
    sig: 'Shows Ottoman universal empire: Suleiman presents himself as ruler over other kings, allied with France in a contest of Muslim against Catholic (Habsburg) universalism.',
    hook: 'Four tiers, every title, one world ruler.', src: src(21, ['Test 2 study guide'])},
  armenian: {name: 'Armenian genocide', cls: 24, kind: 'artifact',
    intro: '1915–17, Ottoman Anatolia during World War I, carried out by the ruling Committee of Union and Progress (CUP).',
    d1: 'It began with the arrest of about 250 Armenian intellectuals on April 24, 1915. The CUP then deported Armenians en masse, through death marches, massacres, camps and forced conversion. About a million Armenians died, roughly 40% of the population.',
    d2: 'The lecture sets it in wartime fear that Russia would annex Anatolia through Armenian proxies and anger over the expulsion of Muslims from the Balkans. Assyrians and Chaldeans suffered a parallel genocide, Sayfo (“the sword”), with about 250,000 dead.',
    sig: 'Shows the violent side of the move from multi-ethnic empire to ethno-nationalist state: the CUP’s goal of a Turkish Muslim nation turned Christian minorities into enemies to remove, after Abdülhamid II’s 1890s massacres.',
    hook: '1915: the CUP deports and kills Ottoman Armenians.', src: src(24, ['Class 24 roadmap'])},
  balfour: {name: 'Balfour Declaration', cls: 24, kind: 'artifact',
    intro: '1917, a statement by the British government during World War I about Palestine, then still Ottoman territory.',
    d1: 'It promised British support for “a national home for the Jewish people” in Palestine. Its ambiguous wording shaped later attempts at deal-making.',
    d2: 'The lecture gives two motives: winning American Jewish support for US entry into the war, and stopping Germany from courting Zionist groups, at a time of rising European antisemitism.',
    sig: 'One of three conflicting wartime promises, with the McMahon–Hussein letters and Sykes-Picot, through which Britain and France divided the Arab provinces and set up the conflicts of Mandate Palestine.',
    hook: '1917: Britain promises a Jewish “national home.”', src: src(24, ['Class 25 roadmap'])},
  capitulations: {name: 'Capitulations', cls: 22, kind: 'artifact',
    intro: 'Economic and diplomatic agreements between the Ottoman (and Safavid) states and European powers, expanding in the 1700s after the Treaty of Karlowitz (1699).',
    d1: 'They grew out of an older custom of letting each religious minority run its own affairs under its own law, a right later granted to foreign merchant colonies such as the Italians.',
    d2: 'European merchants (French, Russian, English) gained privileges like legal immunity and untaxed trade, and France claimed to protect Roman Catholics while Russia claimed Orthodox Christians, who even paid taxes to Russia.',
    sig: 'Made Ottoman land and people prizes in a European competition, and politicized religion: so many minorities sought foreign status that religion slowly became nationality.',
    hook: 'Old minority self-rule turned into a European lever.', src: src(22, ['Class 22 roadmap', 'Class 23 slides'])},
  nasser: {name: 'Gamal Abdel Nasser', cls: 26, kind: 'artifact',
    intro: 'Egyptian army officer and leader of the Free Officers, who seized power in a 1952 coup. He consolidated control in 1954 and ruled Egypt until his death in 1970.',
    d1: 'He promoted Arab nationalism and “Arab socialism”: land redistribution, free education, government jobs, the Aswan Dam and union with Syria as the United Arab Republic (1958–61). He banned the Muslim Brotherhood.',
    d2: 'When the US withdrew its offer to fund the Aswan Dam he nationalized the Suez Canal (1956). Britain, France and Israel attacked, the US and USSR forced them out, and he became a pan-Arab hero until defeat in the June 1967 war.',
    sig: 'A model of secular, anti-imperial nationalism in the Cold War, set against Khomeini’s Islamic revolution: both channeled anti-colonial anger, but with different visions for a decolonized Middle East.',
    hook: 'Free Officer, Suez, Arab nationalism.', src: src(26)},
  iranrev: {name: 'Iranian Revolution (1979)', cls: 27, kind: 'artifact',
    intro: '1978–79, Iran: mass protests toppled Shah Mohammad Reza Pahlavi and brought Ayatollah Khomeini to power, founding the Islamic Republic.',
    d1: 'A broad coalition of liberals, students, ulema, Marxists, merchants and the urban and rural poor, inspired by Ali Shariati’s revolutionary Shi‘ism and led from exile by Khomeini. In 1979 the army and police gave up, the Shah fled and Khomeini arrived.',
    d2: 'Its ideology, “Neither East nor West,” was anti-imperialist and anti-nationalist, casting Shi‘i Islam as the bond of Muslim resistance and holding up the early Umma as a model. A Cultural Revolution purged “Western” elements, and the US embassy hostage crisis followed (1979–81).',
    sig: 'It rejected the Pahlavi project of a secular, “Aryan” nation built on pre-Islamic Iran and reshaped US policy in the region. Compare Nasser’s secular Arab nationalism as a different anti-colonial vision.',
    hook: '1979: the Shah flees, Khomeini arrives.', src: src(27)},
  isles: {name: '“The Isles of Greece” by Lord Byron', cls: 23, kind: 'artifact',
    intro: 'A poem written in 1819 by the British Romantic poet Lord Byron, in the age of philhellenism just before the Greek War of Independence (1821–29).',
    d1: 'Byron was a leading philhellene, part of a movement that romanticized ancient Greece as the source of Western civilization. The class read the poem together in an activity.',
    d2: 'He joined the Greek rebels and died in an army camp in 1824. The “Byron effect” on public opinion helped bring Western European money and arms to the revolt.',
    sig: 'Shows how philhellenism, alongside Orientalism, made Greece “the West” by freezing it in ancient times and dismissing later Greek culture, feeding the nationalism that broke up the Ottoman Balkans.',
    hook: '1819 poem; Byron dies for Greece in 1824.', src: src(23, ['Class 23 roadmap'])},
  mcmahon: {name: 'McMahon–Hussein Correspondence', cls: 24, kind: 'artifact',
    intro: '1915, World War I: letters between Henry McMahon, a British High Commissioner, and Sharif Hussein of Mecca, including McMahon’s letter of 24 October 1915.',
    d1: 'Britain promised an Arab kingdom in exchange for a revolt against the Ottomans, with some areas excluded. In class you mapped the promised and excluded zones, paying attention to Palestine.',
    d2: 'Hussein launched the Arab Revolt (1916–18) with British and French money and officers like T. E. Lawrence. His sons Faisal and Abdullah later became kings of Iraq and Jordan.',
    sig: 'One of three conflicting wartime deals, contradicted by Sykes-Picot and the Balfour Declaration: Europe promised the same land to different groups, and the outcome set the borders of many modern states.',
    hook: '1915: an Arab kingdom for an Arab revolt.', src: src(24, ['Class 24 roadmap'])},
  napoleon: {name: 'Napoleon’s invasion of Egypt', cls: 22, kind: 'artifact',
    intro: '1798–1801, Egypt, then an Ottoman province run by rival Mamluk households: the French invasion led by General Napoleon Bonaparte.',
    d1: 'France aimed to cut Britain off from India, on the pretext of rescuing Egypt for Sultan Selim III. Its propaganda presented the invasion as friendly to Muslims and hostile to Catholics. A British-Ottoman alliance drove the French out.',
    d2: 'Scholars came with the army and surveyed Egypt for the Description of Egypt. The French took the Rosetta Stone, which the British captured in 1801. The Egyptian scholar al-Jabarti wrote an eyewitness chronicle.',
    sig: 'A short occupation with long consequences: it marks the birth of modern Orientalism and Egyptology, knowledge tied to colonial power, and opened the way to Muhammad Ali and later British rule.',
    hook: '1798: France invades and modern Orientalism is born.', src: src(22, ['Class 22 roadmap', 'Class 23 slides'])},
  sykes: {name: 'Sykes-Picot Agreement', cls: 24, kind: 'artifact',
    intro: '1916, World War I: a secret agreement between Britain and France to divide the Ottoman Empire’s Arab provinces.',
    d1: 'It split the region into zones of direct and indirect French and British control, contradicting the Arab kingdom promised to Sharif Hussein.',
    d2: 'After the war the League of Nations mandates put it into practice in a new form: France took Syria and Lebanon, Britain took Palestine, Transjordan and Iraq.',
    sig: 'A symbol of European divide-and-conquer: secret treaties drew borders across communities and shaped later nationalist conflicts in the Levant and Iraq.',
    hook: '1916: Britain and France secretly split the Arab lands.', src: src(24, ['Class 24 roadmap'])},
  tanzimat: {name: 'Tanzimat reforms', cls: 24, kind: 'artifact',
    intro: 'Ottoman “reorganizations,” about 1839–1876 (dated 1840–1870 on the Class 24 slides), led by European-educated bureaucrats.',
    d1: 'Western-style institutions and civil codes were added on top of existing Ottoman and confessional law, including legal equality for Muslim and non-Muslim subjects.',
    d2: 'Telegraphs, railroads, roads, factories and printing presses were built and a new administrative class was trained, often abroad. The Young Ottomans later called the reforms superficial.',
    sig: 'Meant to modernize, stop breakaway movements and end European leverage over minorities, they instead disrupted old habits of coexistence and encouraged sectarian strife and nationalism.',
    hook: '1839–76: equality and railroads, with side effects.', src: src(24, ['Class 23 roadmap', 'Class 24 roadmap'])},
  aryan: {name: 'Antisemitism and the Aryan myth', cls: 25, kind: 'concept',
    intro: 'A 19th-century European idea with no historical validity: an original conquering people, the “Aryans” (from the Avestan name ariya), as ancestors of all Europeans, paired with an invented “Semitic” race that lumped Jews and Arabs together.',
    d1: 'It turned language families into races: Christian Europe as “Aryan,” speakers of Hebrew, Arabic and Akkadian as “Semitic.” Jews became the Other at home and Arabs the Other abroad.',
    d2: 'Rising European antisemitism drove Jewish emigration and Zionism. In Iran, Reza Shah renamed Persia “Iran” (1934) to present a modern “Aryan” state, and Pan-Turkism copied the same logic.',
    sig: 'Shows racial categories mapped onto language, religion and geography and then used to found and consolidate new states (about 1900–1950), linking Orientalism, antisemitism and nationalism.',
    hook: 'Language families turned into races.', src: src(25, ['Class 25 roadmap', 'Class 27 slides'])},
  nationalism: {name: 'Nationalism', cls: 23, kind: 'concept',
    intro: 'The idea, born with the French Revolution and Romanticism (about 1790–1840), that a state’s citizens should share descent, language and culture, forming a “nation.”',
    d1: 'Nations are made in the modern era but imagined as ancient and natural. France, for example, imposed standard French through state schools, then pointed to linguistic unity to call the state natural.',
    d2: 'It replaced the imperial model of autonomous client communities, so minorities became targets: the Greek revolt (1821–29) set a pattern of breakaway states, and the Young Turks, Atatürk and Reza Shah built ethno-national states.',
    sig: 'A central modern theme: compare it with older ways of belonging (religion, family, place, trade) and with universal empires that ruled diversity instead of erasing it.',
    hook: 'One nation, one language, one land.', src: src(23, ['Class 24 slides', 'Class 25 slides'])},
  partition: {name: 'Partition and population exchange', cls: 25, kind: 'concept',
    intro: 'The 20th-century practice of dividing territory and moving populations to create ethnically or religiously uniform nation-states.',
    d1: 'At Lausanne (1923) Greece and Turkey agreed to expel Orthodox Christians from Turkey and Muslims from Greece at the same time, uprooting about 2 million people on top of about 1 million refugees.',
    d2: 'The 1947 UN plan proposed partitioning Palestine into two states with an international Jerusalem. The 1948 war brought the Nakba, about 700,000–750,000 Palestinians expelled or fled, and later mass migrations of Middle Eastern Jews to Israel, such as Iraqi Jews in 1951.',
    sig: 'Shows the nation-state principle manufacturing refugees: the lecture treats “unmixing” peoples as a colonial-era fix that created new crises, from the Aegean to Palestine.',
    hook: 'Unmixing peoples to make nations.', src: src(25, ['Class 26 slides'])}
};
