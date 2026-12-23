import type { StoryMeta } from "@/types/content";

export const thunderOakMeta: StoryMeta = {
  slug: "thunder-oak-of-perkunas",
  title: {
    en: "The Thunder Oak of Perkūnas",
    lt: "Perkūno griaustinio ąžuolas",
    lv: "Pērkona zibens ozols",
  },
  summary: {
    en: "A tale of the sacred oak that bridges the mortal world and the heavens, where Perkūnas hurls his lightning.",
    lt: "Pasakojimas apie šventąjį ąžuolą, jungiantį mirtingųjų pasaulį su dangumi, kur Perkūnas sviedžia žaibus.",
    lv: "Stāsts par svēto ozolu, kas savieno mirstīgo pasauli ar debesīm, kur Pērkons met savus zibeņus.",
  },
  beings: ["perkunas", "velnias"],
  locationIds: ["aukstaitija-oaks"],
  locations: [{ en: "Šventoji Oak Sanctuary", lt: "Šventosios ąžuolų šventovė", lv: "Šventoji ozolu svētnīca" }],
  regionDetails: {
    en: "Aukštaitija / Curonian Spit border",
    lt: "Aukštaitija / Kuršių nerijos riba",
    lv: "Augštaitijas / Kuršu kāpas robeža",
  },
  tribe: {
    en: "Lithuanians / Curonians",
    lt: "Lietuviai / Kuršiai",
    lv: "Lietuvieši / Kurši",
  },
  period: {
    en: "14th-16th Century Records",
    lt: "XIV-XVI a. rašytiniai šaltiniai",
    lv: "14.-16. gadsimta rakstītie avoti",
  },
  references: [
    "Jan Łasicki: De Diis Samagitarum (written c. 1582, published 1615)", "Simon Grunau: Preussische Chronik (c. 1526–1529; reliability questioned by modern scholars)",
    "Visuotinė lietuvių enciklopedija (https://www.vle.lt/straipsnis/perkunas/)"
  ],
};

export const weavingOfLaimaMeta: StoryMeta = {
  slug: "the-weaving-of-laima",
  title: {
    en: "The Weaving of Laima",
    lt: "Laimos audimas",
    lv: "Laimas audums",
  },
  summary: {
    en: "How the goddess of fate spins the threads of destiny for every child born under the Baltic sky.",
    lt: "Kaip likimo deivė verpia kiekvieno po Baltijos dangumi gimusio vaiko likimo siūlus.",
    lv: "Kā likteņa dieviete vērpj likteņa pavedienus katram bērnam, kas dzimis zem Baltijas debesīm.",
  },
  beings: ["laima"],
  locationIds: ["sigulda-springs"],
  locations: [{ en: "Turaida Sacred Spring", lt: "Turaidos šventasis šaltinis", lv: "Turaidas svētais avots" }],
  regionDetails: {
    en: "Vidzeme",
    lt: "Vidžemė",
    lv: "Vidzeme",
  },
  tribe: {
    en: "Latvians",
    lt: "Latviai",
    lv: "Latvieši",
  },
  period: {
    en: "18th-19th Century Collections",
    lt: "XVIII-XIX a. tautosakos rinkiniai",
    lv: "18.-19. gadsimta folkloras krājumi",
  },
  references: [
    "Krišjānis Barons: Latvju Dainas",
    "Visuotinė lietuvių enciklopedija (https://www.vle.lt/straipsnis/laima/)"
  ],
};

export const velniasAndTheFiddlerMeta: StoryMeta = {
  slug: "velnias-and-the-fiddler",
  title: {
    en: "Velnias and the Fiddler",
    lt: "Velnias ir smuikininkas",
    lv: "Velns un vijolnieks",
  },
  summary: {
    en: "A cunning musician outwits the trickster spirit in a contest at the crossroads.",
    lt: "Gudrus muzikantas pergudrauja apgaviko dvasią varžybose kryžkelėje.",
    lv: "Viltīgs muzikants pārliek blēdīgo garu sacensībā krustcelē.",
  },
  beings: ["velnias"],
  locationIds: ["kernave-mounds"],
  locations: [{ en: "Kernavė", lt: "Kernavė", lv: "Kernavė" }],
  regionDetails: {
    en: "Aukštaitija",
    lt: "Aukštaitija",
    lv: "Augštaitija",
  },
  tribe: {
    en: "Lithuanians",
    lt: "Lietuviai",
    lv: "Lietuvieši",
  },
  period: {
    en: "19th-early 20th Century",
    lt: "XIX a. - XX a. pradžia",
    lv: "19. gadsimts - 20. gadsimta sākums",
  },
  references: [
    "Jonas Basanavičius: Lietuviškos pasakos", "Norbertas Vėlius: Baltų religijos ir mitologijos šaltiniai",
    "Visuotinė lietuvių enciklopedija (https://www.vle.lt/straipsnis/velnias/)"
  ],
};

export const sauleAndMenulisMeta: StoryMeta = {
  slug: "the-wedding-of-saule-and-menulis",
  title: {
    en: "The Wedding of Saulė and Mėnulis",
    lt: "Saulės ir Mėnulio vestuvės",
    lv: "Saules un Mēness kāzas",
  },
  summary: {
    en: "The celestial marriage of the Sun and the Moon, and why they were parted forever.",
    lt: "Dangaus Saulės ir Mėnulio santuoka ir kodėl jie buvo išskirti amžiams.",
    lv: "Debesu Saules un Mēness laulības un kāpēc viņi tika šķirti uz mūžiem.",
  },
  beings: ["saule", "menulis", "perkunas", "dievas", "ausrine"],
  locationIds: ["klaipeda-drift"],
  locations: [{ en: "Palanga Amber Coast", lt: "Palangos gintaro pajūris", lv: "Palangā dzintara krasts" }],
  regionDetails: {
    en: "Coastal / Neringa",
    lt: "Pajūris / Neringa",
    lv: "Piekrastes / Neringa",
  },
  tribe: {
    en: "Curonians / Lithuanians",
    lt: "Kuršiai / Lietuviai",
    lv: "Kurši / Lietuvieši",
  },
  period: {
    en: "19th Century Folklore",
    lt: "XIX a. tautosaka",
    lv: "19. gadsimta folklora",
  },
  references: [
    "Ludwig Rhesa: Prutena", "Jonas Basanavičius",
    "Visuotinė lietuvių enciklopedija (https://www.vle.lt/straipsnis/saule/)"
  ],
};

export const zemynasBlessingMeta: StoryMeta = {
  slug: "zemynas-blessing",
  title: {
    en: "Žemyna's Blessing",
    lt: "Žemynos palaiminimas",
    lv: "Zemes mātes svētība",
  },
  summary: {
    en: "How the Earth Mother taught the first farmers to honor the soil and receive her gifts.",
    lt: "Kaip Žemės Motina išmokė pirmuosius žemdirbius gerbti dirvą ir priimti jos dovanas.",
    lv: "Kā Zemes Māte iemācīja pirmajiem zemniekiem godāt augsni un saņemt viņas dāvanas.",
  },
  beings: ["zemyna"],
  locationIds: ["telsiai-altars"],
  locations: [{ en: "Rambynas Hill", lt: "Rambyno kalnas", lv: "Rambinu kalns" }],
  regionDetails: {
    en: "Samogitia / Lithuania Minor",
    lt: "Žemaitija / Mažoji Lietuva",
    lv: "Žemaitija / Mazā Lietuva",
  },
  tribe: {
    en: "Lithuanians / Samogitians",
    lt: "Lietuviai / Žemaičiai",
    lv: "Lietuvieši / Žemaiši",
  },
  period: {
    en: "Late 16th Century Records",
    lt: "XVI a. pabaigos rašytiniai šaltiniai",
    lv: "16. gadsimta beigu rakstītie avoti",
  },
  references: [
    "Jan Łasicki: De Diis Samagitarum", "Norbertas Vėlius: The World Outlook of the Ancient Lithuanians",
    "Visuotinė lietuvių enciklopedija (https://www.vle.lt/straipsnis/zemyna/)"
  ],
};

export const austejaAndTheGoldenHiveMeta: StoryMeta = {
  slug: "austeja-and-the-golden-hive",
  title: {
    en: "Austėja and the Golden Hive",
    lt: "Austėja ir auksinis avilys",
    lv: "Austēja un zelta strops",
  },
  summary: {
    en: "The bee goddess teaches a greedy beekeeper the sacred bond between keeper and hive.",
    lt: "Bičių deivė pamoko godų bitininką apie šventą ryšį tarp bitininko ir avilio.",
    lv: "Bišu dieviete māca alkatīgam dravniekam par svēto saikni starp dravnieku un stropu.",
  },
  beings: ["austeja"],
  locationIds: ["dzukija-meadow"],
  locations: [{ en: "Dzūkija Forest", lt: "Dzūkijos miškas", lv: "Dzūkijas mežs" }],
  regionDetails: {
    en: "Dzūkija",
    lt: "Dzūkija",
    lv: "Dzūkija",
  },
  tribe: {
    en: "Lithuanians (Dzukians)",
    lt: "Lietuviai (Dzūkai)",
    lv: "Lietuvieši (Dzūki)",
  },
  period: {
    en: "19th-20th Century Oral Tradition",
    lt: "XIX-XX a. žodinė tradicija",
    lv: "19.-20. gadsimta mutvārdu tradīcija",
  },
  references: [
    "Norbertas Vėlius: Bičių mitologija", "Jan Łasicki: De Diis Samagitarum",
    "Visuotinė lietuvių enciklopedija (https://www.vle.lt/straipsnis/austeja/)"
  ],
};

export const gabijasHearthMeta: StoryMeta = {
  slug: "gabijas-eternal-hearth",
  title: {
    en: "Gabija's Eternal Hearth",
    lt: "Gabijos amžinasis židinys",
    lv: "Gabijas mūžīgais pavards",
  },
  summary: {
    en: "Why the hearth fire must never be fully extinguished, and the spirit who guards it.",
    lt: "Kodėl židinio ugnis niekada neturi visiškai užgesti ir dvasia, kuri ją saugo.",
    lv: "Kāpēc pavarda ugunij nekad nedrīkst pilnībā izdzist un gars, kas to sargā.",
  },
  beings: ["gabija"],
  locationIds: ["kaunas-hearth"],
  locations: [{ en: "Kernavė", lt: "Kernavė", lv: "Kernavė" }],
  regionDetails: {
    en: "Aukštaitija / Kernavė",
    lt: "Aukštaitija / Kernavė",
    lv: "Augštaitija / Kernavy",
  },
  tribe: {
    en: "Lithuanians",
    lt: "Lietuviai",
    lv: "Lietuvieši",
  },
  period: {
    en: "15th-16th Century Chroniclers",
    lt: "XV-XVI a. metraščiai",
    lv: "15.-16. gadsimta hronikas",
  },
  references: [
    "Maciej Stryjkowski: Chronicle", "Jan Łasicki: De Diis Samagitarum",
    "Visuotinė lietuvių enciklopedija (https://www.vle.lt/straipsnis/gabija/)"
  ],
};

export const bangputysAndTheAmberFleetMeta: StoryMeta = {
  slug: "bangputys-and-the-amber-fleet",
  title: {
    en: "Bangpūtys and the Amber Fleet",
    lt: "Bangpūtys ir gintaro laivynas",
    lv: "Bangpūtis un dzintara flote",
  },
  summary: {
    en: "The sea god summons a storm to teach a proud fleet the humility the Baltic demands.",
    lt: "Jūros dievas iškviečia audrą, kad išmokytų išdidų laivyną nuolankumo, kurio reikalauja Baltija.",
    lv: "Jūras dievs izsauc vētru, lai mācītu lepnajai flotei pazemību, ko prasa Baltija.",
  },
  beings: ["bangputys", "saule"],
  locationIds: ["nida-dunes"],
  locations: [{ en: "Curonian Spit", lt: "Kuršių nerija", lv: "Kuršu kāpa" }],
  regionDetails: {
    en: "Curonias / Coastal",
    lt: "Kuršas / Pajūris",
    lv: "Kurzeme / Piekrastes",
  },
  tribe: {
    en: "Curonians",
    lt: "Kuršiai",
    lv: "Kurši",
  },
  period: {
    en: "19th Century Maritime Legends",
    lt: "XIX a. pajūrio legendos",
    lv: "19. gadsimta piekrastes leģendas",
  },
  references: [
    "Matthäus Praetorius: Deliciae Prussicae", "Maciej Stryjkowski: Kronika polska, litewska, żmódzka (1582)",
    "Visuotinė lietuvių enciklopedija (https://www.vle.lt/straipsnis/bangputys/)"
  ],
};

export const medeinaSacredHareMeta: StoryMeta = {
  slug: "medeina-and-the-sacred-hare",
  title: {
    en: "Medeina and the Sacred Hare",
    lt: "Medeina ir šventasis zuikis",
    lv: "Medeina un svētais zaķis",
  },
  summary: {
    en: "The forest goddess protects her realm through a spectral hare that leads hunters away from the sacred groves.",
    lt: "Miško deivė saugo savo valdas per dvasinį zuikį, kuris nuveda medžiotojus tolyn nuo šventųjų giraičių.",
    lv: "Meža dieviete sargā savu valstību caur garīgo zaķi, kas aizved medniekus prom no svētajām birzīm.",
  },
  beings: ["medeina"],
  locationIds: ["anyksciai-forest"],
  locations: [{ en: "Anykščiai Forest", lt: "Anykščių miškas", lv: "Anīkšu mežs" }],
  regionDetails: {
    en: "Aukštaitija / Samogitia",
    lt: "Aukštaitija / Žemaitija",
    lv: "Augštaitija / Žemaitija",
  },
  tribe: {
    en: "Lithuanians / Samogitians",
    lt: "Lietuviai / Žemaičiai",
    lv: "Lietuvieši / Žemaiši",
  },
  period: {
    en: "13th Century (First Mention 1252)",
    lt: "XIII a. (pirmą kartą paminėta 1252 m.)",
    lv: "13. gadsimts (pirmoreiz minēta 1252. gadā)",
  },
  references: [
    "Volhynian Chronicle", "Ipatios Chronicle",
    "Visuotinė lietuvių enciklopedija (https://www.vle.lt/straipsnis/medeina/)"
  ],
};

export const giltineDeathWatchMeta: StoryMeta = {
  slug: "giltine-and-the-death-watch",
  title: {
    en: "Giltinė and the Death-Watch",
    lt: "Giltinė ir mirties sargyba",
    lv: "Giltine un nāves sardze",
  },
  summary: {
    en: "The goddess of death appears as a tall, pale woman with a long tongue, warning of the transition between worlds.",
    lt: "Mirties deivė pasirodo kaip aukšta, išblyškusi moteris ilgu liežuviu, perspėdama apie perėjimą tarp pasaulių.",
    lv: "Nāves dieviete parādās kā gara, bāla sieviete ar garu mēli, brīdinot par pāreju starp pasaulēm.",
  },
  beings: ["giltine"],
  locationIds: ["salantai-burial"],
  locations: [{ en: "Salantai Burial Mounds", lt: "Salantų kapkalniai", lv: "Salantu kapukalniņi" }],
  regionDetails: {
    en: "Samogitia / General",
    lt: "Žemaitija / Bendrai",
    lv: "Žemaitija / Vispārīgi",
  },
  tribe: {
    en: "Lithuanians",
    lt: "Lietuviai",
    lv: "Lietuvieši",
  },
  period: {
    en: "16th-17th Century Records",
    lt: "XVI-XVII a. rašytiniai šaltiniai",
    lv: "16.-17. gadsimta rakstītie avoti",
  },
  references: [
    "Jan Łasicki: De Diis Samagitarum", "M. Praetorius",
    "Visuotinė lietuvių enciklopedija (https://www.vle.lt/straipsnis/giltine/)"
  ],
};

export const pukisWealthMeta: StoryMeta = {
  slug: "pukis-and-the-dragon-wealth",
  title: {
    en: "Pūķis and the Dragon's Wealth",
    lt: "Pūķis ir drakono turtai",
    lv: "Pūķis un pūķa bagātība",
  },
  summary: {
    en: "A domestic spirit in the form of a fire-breathing dragon brings prosperity to its caretaker, but at a spiritual cost.",
    lt: "Namų dvasia drakono pavidalu neša turtus savo šeimininkui, tačiau už dvasinę kainą.",
    lv: "Mājas gars pūķa veidolā nes bagātību savam kopējam, bet par garīgu cenu.",
  },
  beings: ["aitvaras"],
  locationIds: ["rundale-fields"],
  locations: [{ en: "Zemgale Plains", lt: "Žiemgalos lygumos", lv: "Zemgales līdzenums" }],
  regionDetails: {
    en: "Kurzeme / Zemgale",
    lt: "Kuršas / Žiemgala",
    lv: "Kurzeme / Zemgale",
  },
  tribe: {
    en: "Latvians / Semigallians",
    lt: "Latviai / Žiemgaliai",
    lv: "Latvieši / Zemgaļi",
  },
  period: {
    en: "18th-19th Century Folklore",
    lt: "XVIII-XIX a. tautosaka",
    lv: "18.-19. gadsimta folklora",
  },
  references: [
    "Pēteris Šmits: Latviešu pasakas un teikas", "Latvijas Nacionālā enciklopēdija",
    "Visuotinė lietuvių enciklopedija (https://www.vle.lt/straipsnis/pukis/)"
  ],
};

export const egleQueenOfSerpentsMeta: StoryMeta = {
  slug: "egle-queen-of-serpents",
  title: {
    en: "Eglė, Queen of Serpents",
    lt: "Eglė žalčių karalienė",
    lv: "Egle, čūsku karaliene",
  },
  summary: {
    en: "A young woman discovers a serpent in her linen shirt, is wed to Žilvinas the Grass Snake King, and is transformed into a spruce tree by her brothers' treachery.",
    lt: "Jauna mergaitė atrandą gyvatę savo lino marškinėlių rankove, ištekinama už Žilvino žalčių karaliaus ir brolių išdavystės paverčiama egle.",
    lv: "Jauna sieviete atrod čūsku savā linu krekla piedurknē, apprecas ar Žilvinu zalkšu karali un brāļu nodevības dēļ pārvēršas par egli.",
  },
  beings: ["egle", "zaltys"],
  locationIds: ["druskininkai-mist"],
  locations: [{ en: "Nemunas River", lt: "Nemunas", lv: "Nemuna upe" }, { en: "Baltic Sea", lt: "Baltijos jūra", lv: "Baltijas jūra" }],
  regionDetails: {
    en: "Dzūkija / Aukštaitija",
    lt: "Dzūkija / Aukštaitija",
    lv: "Dzūkija / Augštaitija",
  },
  tribe: {
    en: "Lithuanians",
    lt: "Lietuviai",
    lv: "Lietuvieši",
  },
  period: {
    en: "19th Century Oral Tradition (Basanavičius 1898–1902)",
    lt: "XIX a. žodinė tradicija (Basanavičius 1898–1902)",
    lv: "19. gadsimta mutvārdu tradīcija (Basanavičius 1898–1902)",
  },
  references: [
    "Jonas Basanavičius: Lietuviškos pasakos (1898–1902)",
    "Norbertas Vėlius: Baltų religijos ir mitologijos šaltiniai",
    "Visuotinė lietuvių enciklopedija (https://www.vle.lt/straipsnis/egle-zalciu-karaliene/)"
  ],
};

export const jurateAndKastytisMeta: StoryMeta = {
  slug: "jurate-and-kastytis",
  title: {
    en: "Jūratė and Kastytis",
    lt: "Jūratė ir Kastytis",
    lv: "Jūrate un Kastītis",
  },
  summary: {
    en: "Jūratė, daughter of Praamžimas and queen of the sea, falls in love with the fisherman Kastytis; Perkūnas shatters her white amber palace and kills her, and the amber washed ashore is said to be its fragments.",
    lt: "Praamžimo duktė, jūros karalienė Jūratė, pamilsta žveją Kastytį; Perkūnas sudaužo jos balto gintaro rūmus ir ją nutrenkia, o jūros į krantą išmetamas gintaras esąs tų rūmų trupiniai.",
    lv: "Praamžima meita, jūras karaliene Jūrate, iemīl zvejnieku Kastīti; Pērkons sagrauj viņas balta dzintara pili un nogalina viņu, bet jūras izskalotais dzintars esot šīs pils drumslas.",
  },
  beings: ["perkunas"],
  locationIds: ["klaipeda-drift"],
  locations: [{ en: "Baltic Sea", lt: "Baltijos jūra", lv: "Baltijas jūra" }, { en: "Palanga Amber Coast", lt: "Palangos gintaro pajūris", lv: "Palangas dzintara piekraste" }],
  regionDetails: {
    en: "Mouth of the Šventoji River, Lithuanian coast",
    lt: "Šventosios žiotys, Lietuvos pajūris",
    lv: "Šventojas grīva, Lietuvas piekraste",
  },
  tribe: {
    en: "Lithuanians",
    lt: "Lietuviai",
    lv: "Lietuvieši",
  },
  period: {
    en: "1839 (literary legend by L. A. Jucevičius)",
    lt: "1839 m. (L. A. Jucevičiaus literatūrinis padavimas)",
    lv: "1839. gads (L. A. Jucēviča literāra teika)",
  },
  references: [
    "Domininkas Burba: Literatūrinio padavimo apie Jūratę ir Kastytį kilmė: moksliniai vertinimai ir siužeto šaltinių klausimas, Literatūra 64 (1), 2022, pp. 58–73 (https://www.journals.vu.lt/literatura/article/view/30618)",
    "Liudvikas Adomas Jucevičius: Baltijos jūros karalienė (Tygodnik Petersburski, 1839; Raštai, Vilnius, 1959, pp. 430–434)",
  ],
};

export const perkunasAndTheDevilMeta: StoryMeta = {
  slug: "perkunas-and-the-devil",
  title: {
    en: "Perkūnas and the Devil",
    lt: "Perkūnas ir Velnias",
    lv: "Pērkons un Velns",
  },
  summary: {
    en: "Velnias steals Perkūnas's stone, axe or bride, and the thunder god hunts him, striking wherever he hides: by a person or a beast, in a house, under a stone or a tree, or in water.",
    lt: "Velnias pavagia Perkūno akmenį, kirvį ar nuotaką, o griaustinio dievas jį persekioja ir trenkia ten, kur tik šis slepiasi: prie žmogaus ar gyvulio, troboje, po akmeniu, medyje ar vandenyje.",
    lv: "Velns nozog Pērkona akmeni, cirvi vai līgavu, un pērkona dievs viņu vajā, sperdams tur, kur vien tas slēpjas: pie cilvēka vai lopa, istabā, zem akmens, kokā vai ūdenī.",
  },
  beings: ["perkunas", "velnias"],
  locationIds: ["aukstaitija-oaks", "kernave-mounds"],
  locations: [{ en: "Lithuania", lt: "Lietuva", lv: "Lietuva" }],
  regionDetails: {
    en: "Lithuania",
    lt: "Lietuva",
    lv: "Lietuva",
  },
  tribe: {
    en: "Lithuanians",
    lt: "Lietuviai",
    lv: "Lietuvieši",
  },
  period: {
    en: "Folklore recorded in the 19th–20th centuries",
    lt: "XIX–XX a. užrašyta tautosaka",
    lv: "19.–20. gadsimtā pierakstīta folklora",
  },
  references: [
    "Norbertas Vėlius: Baltų religijos ir mitologijos šaltiniai (1996–2005)",
    "Jonas Basanavičius: Lietuviškos pasakos (1898–1902)",
    "Visuotinė lietuvių enciklopedija (https://www.vle.lt/straipsnis/perkunas/)",
    "Apsisaugojimas nuo perkūnijos, Lietuvių literatūros ir tautosakos institutas, PDF (https://www4260.vu.lt/uploads/images/2013/Tautosakos%20darbai/ApsisaugojimasNuoPerkunijos.pdf)",
    "Nijolė Laurinkienė: Senovės lietuvių dievas Perkūnas kalboje, tautosakoje, istoriniuose šaltiniuose (Vilnius: LLTI, 1996)",
  ],
};

export const theQuestForAusrineMeta: StoryMeta = {
  slug: "the-quest-for-ausrine",
  title: {
    en: "The Quest for the Second Sun",
    lt: "Antrosios saulės paieškos",
    lv: "Otrās saules meklējumi",
  },
  summary: {
    en: "A young man journeys across the sea in search of a second sun, only to discover Aušrinė, the radiant Morning Star maiden.",
    lt: "Jaunuolis keliauja per jūrą ieškodamas antrosios saulės, bet atranda Aušrinę – spindinčią Aušros žvaigždės mergelę.",
    lv: "Jauneklis ceļo pāri jūrai, meklējot otro sauli, bet atklāj Aušrini – starojošo Rīta zvaigznes jaunavu.",
  },
  beings: ["ausrine"],
  locationIds: [],
  locations: [{ en: "Baltic Sea", lt: "Baltijos jūra", lv: "Baltijas jūra" }, { en: "Celestial Island", lt: "Dangaus sala", lv: "Debesu sala" }],
  regionDetails: {
    en: "General Baltic / Mythic Space",
    lt: "Bendrai baltų / Mitinė erdvė",
    lv: "Vispārīgi baltu / Mītiskā telpa",
  },
  tribe: {
    en: "Lithuanians",
    lt: "Lietuviai",
    lv: "Lietuvieši",
  },
  period: {
    en: "19th Century Oral Tradition",
    lt: "XIX a. žodinė tradicija",
    lv: "19. gadsimta mutvārdu tradīcija",
  },
  references: [
    "Algirdas Julien Greimas: Of Gods and Men (Apie dievus ir žmones)",
    "Norbertas Vėlius: Baltų religijos ir mitologijos šaltiniai",
    "Visuotinė lietuvių enciklopedija (https://www.vle.lt/straipsnis/ausrine/)"
  ],
};

export const velnioAkmuoMeta: StoryMeta = {
  slug: "velnio-akmuo",
  title: {
    en: "The Devil's Stone",
    lt: "Velnio Akmuo",
    lv: "Velna akmens",
  },
  summary: {
    en: "Explore the ancient and mysterious Devil's Stones, mythological landmarks found across Baltic lands, steeped in folklore and legend.",
    lt: "Tyrinėkite senovinius ir paslaptingus Velnio Akmenis – mitologinius paminklus, rastus visose Baltijos šalyse, apipintus folkloru ir legendomis.",
    lv: "Izpētiet senos un noslėpumainos Velna Akmeņus – mitoloģiskus orientierius, kas atrodami visā Baltijas zemēs, iesakņojušies folklorā un leģendās.",
  },
  beings: ["velnias"], // As the devil is central to these stories
  locationIds: [], // This would require creating many location entries, which is beyond the scope of a single fact-check.
  locations: [{ en: "Various Baltic Regions", lt: "Įvairūs Baltijos regionai", lv: "Dažādi Baltijas reģioni" }],
  regionDetails: {
    en: "Pan-Baltic",
    lt: "Visos Baltijos šalys",
    lv: "Visas Baltijos valstis",
  },
  tribe: {
    en: "Lithuanian and Latvian folklore",
    lt: "Lietuvių ir latvių tautosaka",
    lv: "Lietuviešu un latviešu folklora",
  },
  period: {
    en: "Pre-Christian Oral Tradition, collected 19th-20th Century",
    lt: "Ikikrikščioniškoji žodinė tradicija, surinkta XIX-XX a.",
    lv: "Pirmskristīgā mutvārdu tradīcija, vākta 19.-20. gadsimtā",
  },
  references: [
    "VLE (vle.lt)",
    "Alkas.lt",
    "LLTI (llti.lt)",
    "Latvijas Nacionālā enciklopedija (enciklopedija.lv)",
    "LFK archives (lfk.lv)",
    "Visuotinė lietuvių enciklopedija (https://www.vle.lt/straipsnis/velnias/)"
  ],
};
