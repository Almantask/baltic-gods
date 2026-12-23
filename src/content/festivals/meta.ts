import type { FestivalMeta } from "@/types/content";

export const uzgavenesMeta: FestivalMeta = {
  slug: "uzgavenes",
  name: {
    en: "Užgavėnės",
    lt: "Užgavėnės",
    lv: "Užgavēnes",
  },
  altNames: {
    en: "Užgavėnės, Lithuanian Shrovetide",
    lt: "Užgavėnės, Užgavėnių antradienis",
    lv: "Užgavēnes, lietuviešu Meteņi",
  },
  summary: {
    en: "The last feast before Lent: masked processions, the fight of Lašininis and Kanapinis, and the burning of the winter effigy Morė.",
    lt: "Paskutinė puota prieš Gavėnią: persirengėlių eitynės, Lašininio ir Kanapinio kova ir žiemos simbolio Morės deginimas.",
    lv: "Pēdējie svētki pirms Lielā gavēņa: masku gājieni, Lašininja un Kanapiņa cīņa un ziemas tēla Mores sadedzināšana.",
  },
  date: {
    en: "Shrove Tuesday: movable, February to early March (the day before Ash Wednesday)",
    lt: "Užgavėnių antradienis: kilnojama, vasaris–kovo pradžia (diena prieš Pelenų trečiadienį)",
    lv: "Aizgavēņu otrdiena: mainīgs datums, februāris–marta sākums (diena pirms Pelnu dienas)",
  },
  season: "winter",
  calendarOrder: 50,
  tradition: "Lithuanian",
  beings: [],
  relatedFestivals: ["meteni"],
  regionDetails: {
    en: "Lithuania-wide; masking customs strongest in Žemaitija",
    lt: "Visa Lietuva; persirengimo papročiai ryškiausi Žemaitijoje",
    lv: "Visa Lietuva; masku tradīcijas spilgtākās Žemaitijā",
  },
  tribe: {
    en: "Lithuanians, Samogitians",
    lt: "Lietuviai, žemaičiai",
    lv: "Lietuvieši, žemaiši",
  },
  period: {
    en: "Recorded in folk tradition from the 18th–19th centuries; revived in towns from the 1990s",
    lt: "Tautosakoje fiksuojama nuo XVIII–XIX a.; miestuose atgaivinta nuo XX a. 10-ojo dešimtmečio",
    lv: "Folklorā fiksēta kopš 18.–19. gs.; pilsētās atdzīvināta kopš 20. gs. 90. gadiem",
  },
  references: [
    "Visuotinė lietuvių enciklopedija: Užgavėnės (https://www.vle.lt/straipsnis/uzgavenes/)",
    "Šaknys, Žilvytis: Užgavėnės: A Rural and Urban, Religious, Socialist, and Lithuanian Festival of Shrovetide. Folklore: Electronic Journal of Folklore 60 (2015), 105–128 (https://www.folklore.ee/folklore/vol60/shaknys.pdf)",
    "Visuotinė lietuvių enciklopedija: Lietuvių kalendorinių švenčių papročiai (https://www.vle.lt/straipsnis/lietuviu-kalendoriniu-svenciu-paprociai/)",
  ],
  accent: "#c98a4b",
};

export const janiMeta: FestivalMeta = {
  slug: "jani",
  name: {
    en: "Jāņi",
    lt: "Jāņi (latvių Joninės)",
    lv: "Jāņi",
  },
  altNames: {
    en: "Jāņi, Līgo, Līgosvētki, Latvian Midsummer",
    lt: "Jāņi, Līgo, latvių Joninės",
    lv: "Jāņi, Līgo, Līgosvētki, Līgovakars",
  },
  summary: {
    en: "The Latvian midsummer night: bonfires kept burning until sunrise, Līgo songs, oak and flower wreaths, Jāņu cheese, and the search for the fern blossom.",
    lt: "Latvių vasaros saulėgrįžos naktis: iki saulėtekio kūrenami laužai, Līgo dainos, ąžuolų ir gėlių vainikai, Jāņu sūris ir paparčio žiedo paieškos.",
    lv: "Latviešu vasaras saulgriežu nakts: līdz saullēktam kurināti ugunskuri, Līgo dziesmas, ozollapu un ziedu vainagi, Jāņu siers un papardes zieda meklēšana.",
  },
  date: {
    en: "Night of 23–24 June (Līgo evening and Jāņi day)",
    lt: "Birželio 23–24 d. naktis (Līgo vakaras ir Jāņi diena)",
    lv: "23.–24. jūnija nakts (Līgo vakars un Jāņu diena)",
  },
  season: "summer",
  calendarOrder: 174,
  tradition: "Latvian",
  beings: ["janis", "saule"],
  relatedFestivals: ["rasos", "peterdiena"],
  regionDetails: {
    en: "Latvia-wide (Kurzeme, Vidzeme, Latgale, Zemgale)",
    lt: "Visa Latvija (Kuržemė, Vidžemė, Latgala, Žiemgala)",
    lv: "Visa Latvija (Kurzeme, Vidzeme, Latgale, Zemgale)",
  },
  tribe: {
    en: "Latvians",
    lt: "Latviai",
    lv: "Latvieši",
  },
  period: {
    en: "Attested in the daina corpus (collected 19th century); a living tradition",
    lt: "Paliudyta dainų rinkiniuose (užrašyta XIX a.); gyva tradicija",
    lv: "Liecināta dainu korpusā (pierakstīts 19. gs.); dzīva tradīcija",
  },
  references: [
    "Barons, Krišjānis: Latvju dainas (1894–1915)",
    "Šmits, Pēteris: Latviešu mitoloģija (1926)",
    "LSM: Tradīciju pazinēji: Jāņos visam jābūt pašu darinātam (https://www.lsm.lv/raksts/zinas/latvija/23.06.2024-tradiciju-pazineji-janos-visam-jabut-pasu-darinatam.a559123/)",
    "LSM: Klāt Jāņu atskaņa – Pēterdiena (28.06.2014) (https://www.lsm.lv/raksts/zinas/latvija/klat-janu-atskana--peterdiena.a89788/)",
  ],
  accent: "#d6a74f",
};

export const velinesMeta: FestivalMeta = {
  slug: "velines",
  name: {
    en: "Vėlinės",
    lt: "Vėlinės",
    lv: "Vēlines",
  },
  altNames: {
    en: "Vėlinės, Ilgės, All Souls' Day",
    lt: "Vėlinės, Ilgės, Vėlių diena",
    lv: "Vēlines, Ilges, lietuviešu Veļu laiks",
  },
  summary: {
    en: "The Lithuanian remembrance of the dead, once called Ilgės: the souls of the ancestors are welcomed home, fed, and lit back to the graves.",
    lt: "Lietuvių mirusiųjų pagerbimo šventė, seniau vadinta Ilgėmis: protėvių vėlės sutinkamos namuose, pavaišinamos ir palydimos atgal į kapus.",
    lv: "Lietuviešu mirušo piemiņas svētki, senāk saukti par Ilgēm: senču dvēseles tiek sagaidītas mājās, pacienātas un ar gaismu pavadītas atpakaļ uz kapiem.",
  },
  date: {
    en: "2 November (All Souls' Day); remembrance on 1–2 November",
    lt: "Lapkričio 2 d. (Vėlinės); mirusieji pagerbiami lapkričio 1–2 d.",
    lv: "2. novembris (Visu dvēseļu diena); piemiņa 1.–2. novembrī",
  },
  season: "autumn",
  calendarOrder: 306,
  tradition: "Lithuanian",
  beings: ["veles"],
  relatedFestivals: ["velu-laiks"],
  regionDetails: {
    en: "Lithuania-wide; graveside feasts best recorded in Aukštaitija",
    lt: "Visa Lietuva; vaišės prie kapų geriausiai užfiksuotos Aukštaitijoje",
    lv: "Visa Lietuva; mielasti pie kapiem vislabāk fiksēti Aukštaitijā",
  },
  tribe: {
    en: "Lithuanians, Samogitians",
    lt: "Lietuviai, žemaičiai",
    lv: "Lietuvieši, žemaiši",
  },
  period: {
    en: "Ilgės recorded by Łasicki (c. 1582); merged with the Catholic All Souls' Day",
    lt: "Ilges užrašė J. Lasickis (apie 1582 m.); susiliejo su katalikiška Vėlinių diena",
    lv: "Ilges pierakstīja J. Lasickis (ap 1582. g.); saplūda ar katoļu Visu dvēseļu dienu",
  },
  references: [
    "Jan Łasicki: De Diis Samagitarum (written c. 1582, published 1615)",
    "LRT: Penki šimtmečiai Vėlinių tradicijų: kaip atrodė mirusiųjų pagerbimas Lietuvoje (https://www.lrt.lt/naujienos/kultura/12/3095274/penki-simtmeciai-veliniu-tradiciju-kaip-atrode-mirusiuju-pagerbimas-lietuvoje)",
    "Visuotinė lietuvių enciklopedija: Vėlinės (https://www.vle.lt/straipsnis/velines/)",
    "Visuotinė lietuvių enciklopedija: Lietuvių kalendorinių švenčių papročiai (https://www.vle.lt/straipsnis/lietuviu-kalendoriniu-svenciu-paprociai/)",
  ],
  accent: "#9aa7b5",
};

export const peterdienaMeta: FestivalMeta = {
  slug: "peterdiena",
  name: {
    en: "Pēterdiena",
    lt: "Pēterdiena (latvių Petrinės)",
    lv: "Pēterdiena",
  },
  altNames: {
    en: "Pēterdiena, Pēteri, Pērkona diena, St Peter's Day",
    lt: "Pēterdiena, Pēteri, Pērkona diena, latvių Petrinės",
    lv: "Pēterdiena, Pēteri, Pērkona diena",
  },
  summary: {
    en: "The Latvian St Peter's Day that closes the midsummer season: the start of hay time, a day of thunder and weather omens, and a time for betrothal visits.",
    lt: "Latvių šv. Petro diena, užbaigianti vasaros vidurio šventes: šienapjūtės pradžia, griaustinio ir orų spėjimų diena, piršlybų metas.",
    lv: "Latviešu Pētera diena, kas noslēdz Jāņu laiku: siena laika sākums, pērkona un laika zīmju diena, derību laiks.",
  },
  date: {
    en: "29 June (Saints Peter and Paul)",
    lt: "Birželio 29 d. (Šv. Petro ir Povilo diena)",
    lv: "29. jūnijs (Pētera un Pāvila diena)",
  },
  season: "summer",
  calendarOrder: 180,
  tradition: "Latvian",
  beings: ["perkunas"],
  relatedFestivals: ["jani"],
  regionDetails: {
    en: "Latvia-wide; in Kurmene (Zemgale) long celebrated even more than Jāņi",
    lt: "Visa Latvija; Kurmenėje (Žiemgala) nuo seno švenčiama net labiau nei Jāņi",
    lv: "Visa Latvija; Kurmenē (Zemgale) no seniem laikiem svinēta pat vairāk nekā Jāņi",
  },
  tribe: {
    en: "Latvians",
    lt: "Latviai",
    lv: "Latvieši",
  },
  period: {
    en: "Recorded in Latvian folk beliefs and songs (collected 19th–20th centuries); a living tradition",
    lt: "Užfiksuota latvių tikėjimuose ir dainose (užrašyta XIX–XX a.); gyva tradicija",
    lv: "Fiksēta latviešu ticējumos un dziesmās (pierakstīts 19.–20. gs.); dzīva tradīcija",
  },
  references: [
    "LSM: Klāt Jāņu atskaņa – Pēterdiena (28.06.2014; folklorist Andris Kapusts) (https://www.lsm.lv/raksts/zinas/latvija/klat-janu-atskana--peterdiena.a89788/)",
    "LSM: Drīz Pēteri – vasaras pilnbrieda, siena ievākšanas un sievas nolūkošanas laiks (2015; Guna Medne, Valmiera Museum) (https://www.lsm.lv/raksts/dzive--stils/izklaide/driz-peteri--vasaras-pilnbrieda-siena-ievaksanas-un-sievas-nolukosanas-laiks.a135329/)",
    "LSM: Pēterdiena kļūst par gada lielākajiem svētkiem Kurmenē (30.06.2019) (https://www.lsm.lv/raksts/zinas/latvija/peterdiena-klust-par-gada-lielakajiem-svetkiem-kurmene.a324139/)",
    "LRT: Libertas Klimka, Antroji vasarvidžio šventė – Petrinės (28.06.2020) (https://www.lrt.lt/naujienos/kultura/12/1192731/libertas-klimka-antroji-vasarvidzio-svente-petrines)",
  ],
  accent: "#7f9a5a",
};

export const rasosMeta: FestivalMeta = {
  slug: "rasos",
  name: {
    en: "Rasos (Joninės)",
    lt: "Rasos (Joninės)",
    lv: "Rasas (Joninės)",
  },
  altNames: {
    en: "Rasos, Joninės, Kupolės, Kupolinės, Lithuanian Midsummer",
    lt: "Rasos, Joninės, Kupolės, Kupolinės",
    lv: "Rasas, Joninės, Kupoles, lietuviešu Jāņi",
  },
  summary: {
    en: "The Lithuanian midsummer night: a bonfire on the highest hill, healing dew and herbs, wreaths cast for marriage omens, and the search for the fern blossom.",
    lt: "Lietuvių vasaros saulėgrįžos naktis: laužas aukščiausioje vietoje, gydanti rasa ir žolynai, vainikai vedybų būrimui ir paparčio žiedo paieškos.",
    lv: "Lietuviešu vasaras saulgriežu nakts: ugunskurs augstākajā vietā, dziedinoša rasa un zāles, vainagi precību zīlēšanai un papardes zieda meklēšana.",
  },
  date: {
    en: "Night of 23–24 June (St John's Day, 24 June)",
    lt: "Birželio 23–24 d. naktis (Joninės – birželio 24 d.)",
    lv: "23.–24. jūnija nakts (Joninės – 24. jūnijs)",
  },
  season: "summer",
  calendarOrder: 175,
  tradition: "Lithuanian",
  beings: [],
  locationIds: ["kernave-mounds", "rambynas-hill"],
  relatedFestivals: ["jani"],
  regionDetails: {
    en: "Lithuania-wide; modern revival festivals at Kernavė and Rambynas",
    lt: "Visa Lietuva; atgaivintos šventės Kernavėje ir ant Rambyno",
    lv: "Visa Lietuva; atdzīvinātie svētki Kernavē un Rambīnā",
  },
  tribe: {
    en: "Lithuanians, Samogitians",
    lt: "Lietuviai, žemaičiai",
    lv: "Lietuvieši, žemaiši",
  },
  period: {
    en: "First mentioned in 1372 (Bishop of Warmia); recorded in written sources from the 16th–18th centuries; state holiday since 2004",
    lt: "Pirmą kartą paminėta 1372 m. (Varmės vyskupas); fiksuota XVI–XVIII a. raštijoje; valstybinė šventė nuo 2004 m.",
    lv: "Pirmoreiz minēta 1372. g. (Varmijas bīskaps); fiksēta 16.–18. gs. rakstos; valsts svētki kopš 2004. g.",
  },
  references: [
    "Visuotinė lietuvių enciklopedija: Joninės (https://www.vle.lt/straipsnis/jonines/)",
    "LRT English: The magic of Rasos, Lithuanian summer solstice (24 June 2025; ethnologist Nijolė Balčiūnienė) (https://www.lrt.lt/en/news-in-english/19/2597000/the-magic-of-rasos-lithuanian-summer-solstice)",
  ],
  accent: "#c9a447",
};

export const usindienaMeta: FestivalMeta = {
  slug: "usindiena",
  name: {
    en: "Ūsiņi (Jurģi)",
    lt: "Ūsiņi (latvių Jurginės)",
    lv: "Ūsiņi (Jurģi)",
  },
  altNames: {
    en: "Ūsiņi, Ūsiņdiena, Jurģi, Jurģu diena, Latvian St George's Day",
    lt: "Ūsiņi, Ūsiņdiena, Ūsinio diena, Jurģi, latvių Jurginės",
    lv: "Ūsiņi, Ūsiņdiena, Jurģi, Jurģu diena, Jura diena",
  },
  summary: {
    en: "The Latvian spring feast of Ūsiņš, patron of horses: a black rooster offered, eggs and pantāgs at the first night pasture, and the day farmhands changed masters.",
    lt: "Latvių pavasario šventė arklių globėjui Ūsiniui: aukojamas juodas gaidys, pirmojoje naktigonėje – kiaušiniai ir pantāgs, o samdiniai tądien keisdavo šeimininkus.",
    lv: "Latviešu pavasara svētki zirgu aizgādnim Ūsiņam: upurē melnu gaili, pirmajā pieguļā – olas un pantāgs, bet kalpi šajā dienā mainīja saimniekus.",
  },
  date: {
    en: "23 April (Jurģi, St George's Day); start of the night-pasture season",
    lt: "Balandžio 23 d. (Jurģi, šv. Jurgio diena); naktigonės pradžia",
    lv: "23. aprīlis (Jurģi, Jura diena); pieguļas sākums",
  },
  season: "spring",
  calendarOrder: 113,
  tradition: "Latvian",
  beings: ["usins"],
  relatedFestivals: [],
  regionDetails: {
    en: "Latvia-wide",
    lt: "Visa Latvija",
    lv: "Visa Latvija",
  },
  tribe: {
    en: "Latvians",
    lt: "Latviai",
    lv: "Latvieši",
  },
  period: {
    en: "Ūsiņš named from 1606 (Stribingius); 23 April recorded as the feast of Ūsiņš and St George from the 18th century (Lange 1772); a living tradition",
    lt: "Ūsinis minimas nuo 1606 m. (Stribingius); balandžio 23-ioji kaip Ūsinio ir šv. Jurgio šventė užrašyta nuo XVIII a. (Lange, 1772); gyva tradicija",
    lv: "Ūsiņš minēts kopš 1606. gada (Stribingius); 23. aprīlis kā Ūsiņa un svētā Jura svētki pierakstīts kopš 18. gs. (Lange, 1772); dzīva tradīcija",
  },
  references: [
    "Rancāne, Aīda: Ūsiņi. Nacionālā enciklopēdija (https://enciklopedija.lv/skirklis/285304-%C5%AAsi%C5%86i)",
    "Blažek, Václav: Latvian Ūsiņš 'bee-god and patron of horses'. Baltistica XLVII(2) (2012), 359–366 (https://www.journals.vu.lt/baltistica/en/article/download/39859/37432/108622)",
    "Visuotinė lietuvių enciklopedija: Ūsinis (https://www.vle.lt/straipsnis/usinis/)",
    "Tēzaurs: Jurģu diena (https://tezaurs.lv/mwe:68717)",
    "Pavlovičs, Juris: Vidzemes Jurģu dienas 200 gadi. Limbažu muzejs, 2020 (https://www.limbazumuzejs.lv/jaunumi/blog/params/post/2098589/vidzemes-jurgu-dienas-200-gadi)",
  ],
  accent: "#8a6a3f",
};

export const zolineMeta: FestivalMeta = {
  slug: "zoline",
  name: {
    en: "Žolinė",
    lt: "Žolinė",
    lv: "Žolinė",
  },
  altNames: {
    en: "Žolinė, Assumption of the Virgin Mary",
    lt: "Žolinė, Švč. Mergelės Marijos ėmimas į dangų",
    lv: "Žolinė, Jaunavas Marijas debesīs uzņemšanas diena",
  },
  summary: {
    en: "The Lithuanian Assumption Day of 15 August, when bouquets of flowers, herbs, grain ears and vegetables are blessed and kept as household protection and seed luck.",
    lt: "Rugpjūčio 15-osios Žolinė, kai šventinamos gėlių, žolynų, javų varpų ir daržovių puokštės, saugomos namų apsaugai ir derliui.",
    lv: "Lietuviešu 15. augusta Žolinė, kad svētī ziedu, zāļu, labības vārpu un dārzeņu pušķus, ko glabā mājas aizsardzībai un ražai.",
  },
  date: {
    en: "15 August (Assumption of the Virgin Mary)",
    lt: "Rugpjūčio 15 d. (Švč. Mergelės Marijos ėmimas į dangų)",
    lv: "15. augusts (Jaunavas Marijas debesīs uzņemšanas diena)",
  },
  season: "summer",
  calendarOrder: 227,
  tradition: "Lithuanian",
  beings: ["zemyna"],
  relatedFestivals: [],
  regionDetails: {
    en: "Lithuania-wide; vegetables in the bouquets in Dzūkija and southeast Lithuania, a weed (piktdagis) in Žemaitija",
    lt: "Visa Lietuva; daržovės puokštėse Dzūkijoje ir pietryčių Lietuvoje, piktdagis Žemaitijoje",
    lv: "Visa Lietuva; dārzeņi pušķos Dzūkijā un Dienvidaustrumlietuvā, nezāle (piktdagis) Žemaitijā",
  },
  tribe: {
    en: "Lithuanians, Samogitians",
    lt: "Lietuviai, žemaičiai",
    lv: "Lietuvieši, žemaiši",
  },
  period: {
    en: "Catholic feast of the Assumption; agrarian folk customs recorded into the mid-20th century; a living tradition",
    lt: "Katalikiška Žolinės šventė; agrariniai papročiai fiksuoti iki XX a. vidurio; gyva tradicija",
    lv: "Katoļu Debesīs uzņemšanas svētki; agrārās paražas fiksētas līdz 20. gs. vidum; dzīva tradīcija",
  },
  references: [
    "Visuotinė lietuvių enciklopedija: Žolinė (https://www.vle.lt/straipsnis/zoline/)",
    "Mardosa, Jonas: Agrariniai Žolinės papročiai: regioniniai savitumai ir kaimynų įtaka. In: Iš praeities šaknų. Vilnius: Lietuvos kultūros tyrimų institutas, 2023, 230–252 (https://www.lituanistika.lt/content/109677)",
  ],
  accent: "#8fa44a",
};

export const apjumibasMeta: FestivalMeta = {
  slug: "apjumibas",
  name: {
    en: "Apjumības",
    lt: "Apjumības (latvių javapjūtės pabaigtuvės)",
    lv: "Apjumības",
  },
  altNames: {
    en: "Apjumības, Appļāvības, Latvian harvest-end feast",
    lt: "Apjumības, Appļāvības, latvių pjūties pabaigtuvės",
    lv: "Apjumības, Appļāvības, Rudenāji",
  },
  summary: {
    en: "The Latvian feast at the end of the grain harvest: Jumis is caught in the last sheaf and given a winter home, a wreath and belt are carried to the farm, and a loaf of new grain crowns the meal.",
    lt: "Latvių javapjūtės pabaigos šventė: Jumis pagaunamas paskutiniame pėde ir jam padaromi žiemos namai, į sodybą parnešamas vainikas ir juosta, o vaišes vainikuoja naujųjų grūdų kepalas.",
    lv: "Latviešu labības pļaujas noslēguma svētki: Jumi noķer pēdējā kušķī un ierīko tam ziemas mājokli, uz sētu nes vainagu un jostu, bet mielastu vainago jaunās ražas klaips.",
  },
  date: {
    en: "End of the grain harvest and flax pulling; customs gathered around Miķeļi (29 September)",
    lt: "Javapjūtės ir linų rovimo pabaiga; papročiai susitelkę apie Mykolines (rugsėjo 29 d.)",
    lv: "Labības pļaujas un linu plūkšanas beigas; ieražas sakopotas ap Miķeļiem (29. septembrī)",
  },
  season: "autumn",
  calendarOrder: 266,
  tradition: "Latvian",
  beings: ["jumis"],
  relatedFestivals: ["mikeli", "dozinkos"],
  regionDetails: {
    en: "Latvia-wide farm feast; special Jumis-catching songs in Latgale",
    lt: "Visos Latvijos ūkių šventė; ypatingos Jumio gaudymo dainos Latgaloje",
    lv: "Visas Latvijas sētu svētki; īpašas Jumja ķeršanas dziesmas Latgalē",
  },
  tribe: {
    en: "Latvians, Latgalians",
    lt: "Latviai, latgaliai",
    lv: "Latvieši, latgalieši",
  },
  period: {
    en: "Autumn harvest feasts recorded from the late 16th century (Jesuit account of 1599); customs documented in the 19th–20th centuries",
    lt: "Rudens derliaus šventės minimos nuo XVI a. pabaigos (1599 m. jėzuitų pranešimas); papročiai užrašyti XIX–XX a.",
    lv: "Rudens ražas svētki minēti kopš 16. gs. beigām (1599. gada jezuītu ziņojums); ieražas pierakstītas 19.–20. gs.",
  },
  references: [
    "Rancāne, Aīda: Miķeļi. Nacionālā enciklopēdija (https://enciklopedija.lv/skirklis/301710-Mi%C4%B7e%C4%BCi)",
    "Tēzaurs: apjumības (https://tezaurs.lv/apjum%C4%ABbas)",
    "Jaunupe, Ieva: Rudens saulgrieži. Latvijas Vēstnesis 153, 28.09.2004 (https://www.vestnesis.lv/ta/id/94183)",
  ],
  accent: "#b8923a",
};

export const dozinkosMeta: FestivalMeta = {
  slug: "dozinkos",
  name: {
    en: "Rye-Harvest Pabaigtuvės",
    lt: "Rugiapjūtės pabaigtuvės",
    lv: "Rudzu pļaujas pabeigtuves (Rugiapjūtės pabaigtuvės)",
  },
  altNames: {
    en: "Rugiapjūtės pabaigtuvės, Ievaras, Lithuanian harvest-end feast",
    lt: "Rugiapjūtės pabaigtuvės, Ievaras",
    lv: "Rugiapjūtės pabaigtuvės, Ievaras, lietuviešu pļaujas beigu svētki",
  },
  summary: {
    en: "The Lithuanian feast at the end of the rye harvest: a last patch of rye left for the harvest spirit, the last sheaf woven into a wreath for the mistress, reapers met with water and the cry 'skalsa!', and a feast of ale, songs and dancing.",
    lt: "Lietuvių rugiapjūtės pabaigos šventė: paskutinis rugių lopinėlis paliekamas derliaus dvasiai, iš paskutinio pėdo pinamas vainikas šeimininkei, pjovėjai sutinkami vandeniu ir šūksniu „skalsa!“, o vaišėse – alus, dainos ir šokiai.",
    lv: "Lietuviešu rudzu pļaujas noslēguma svētki: pēdējais rudzu lauciņš atstāts ražas garam, no pēdējā kūļa pīts vainags saimniecei, pļāvēji sagaidīti ar ūdeni un saucienu \"skalsa!\", bet mielastā – alus, dziesmas un dejas.",
  },
  date: {
    en: "End of the rye harvest, usually in August (reaping began in late July or early August)",
    lt: "Rugiapjūtės pabaiga, dažniausiai rugpjūtį (pjauti pradėdavo liepos pabaigoje ar rugpjūčio pradžioje)",
    lv: "Rudzu pļaujas beigas, parasti augustā (pļauju sāka jūlija beigās vai augusta sākumā)",
  },
  season: "summer",
  calendarOrder: 230,
  tradition: "Lithuanian",
  beings: ["jievaras"],
  relatedFestivals: ["apjumibas", "zoline"],
  regionDetails: {
    en: "Lithuania-wide; harvest belt in Užnemunė, staff in eastern Lithuania, braided last stalks in parts of Dzūkija; ale brewed in Aukštaitija",
    lt: "Visa Lietuva; juosta Užnemunėje, lazda Rytų Lietuvoje, paskutinių rugių kasa Dzūkijoje; alus verdamas Aukštaitijoje",
    lv: "Visa Lietuva; josta Užnemunē, nūja Austrumlietuvā, pēdējo rudzu bize Dzūkijā; alus darīšana Augštaitijā",
  },
  tribe: {
    en: "Lithuanians",
    lt: "Lietuviai",
    lv: "Lietuvieši",
  },
  period: {
    en: "Ievaras mentioned in the 17th century; harvest-end customs kept into the early 20th century, elements surviving in modern harvest festivals",
    lt: "Ievaras minimas XVII a.; pabaigtuvių papročiai išliko iki XX a. pradžios, jų elementai – šiuolaikinėse derliaus šventėse",
    lv: "Ievaras minēts 17. gs.; pabeigtuvju paražas saglabājās līdz 20. gs. sākumam, to elementi – mūsdienu ražas svētkos",
  },
  references: [
    "Visuotinė lietuvių enciklopedija: rugiapjūtė (https://www.vle.lt/straipsnis/rugiapjute/)",
    "Visuotinė lietuvių enciklopedija: ievaras (https://www.vle.lt/straipsnis/ievaras/)",
    "Visuotinė lietuvių enciklopedija: pabaigtuvės (https://www.vle.lt/straipsnis/pabaigtuves/)",
    "Visuotinė lietuvių enciklopedija: derliaus šventė (https://www.vle.lt/straipsnis/derliaus-svente/)",
  ],
  accent: "#c4a24a",
};

export const grabnyciosMeta: FestivalMeta = {
  slug: "grabnycios",
  name: {
    en: "Grabnyčios",
    lt: "Grabnyčios",
    lv: "Grabnyčios",
  },
  altNames: {
    en: "Grabnyčios, Gramnyčios, Lithuanian Candlemas, Perkūno diena (Day of Perkūnas)",
    lt: "Grabnyčios, Gramnyčios, Kristaus Paaukojimas, Perkūno diena",
    lv: "Grabnyčios, Gramnyčios, Kunga Upurēšanas svētki, Perkūno diena (Pērkona diena)",
  },
  summary: {
    en: "Lithuanian Candlemas: blessed beeswax candles that guarded the house against lightning, comforted the dying and served farm magic, on a day once named after Perkūnas.",
    lt: "Grabnyčios: pašventintos vaškinės žvakės, saugojusios namus nuo žaibo, lydėjusios mirštančiuosius ir naudotos ūkio magijai, – diena, seniau vadinta Perkūno diena.",
    lv: "Lietuviešu Kunga Upurēšanas svētki: svētītas bišu vaska sveces, kas sargāja māju no zibens, pavadīja mirējus un kalpoja saimniecības maģijai, – diena, ko senāk sauca Perkūna vārdā.",
  },
  date: {
    en: "2 February (Orthodox: 1–9 February)",
    lt: "Vasario 2 d. (stačiatikiams vasario 1–9 d.)",
    lv: "2. februāris (pareizticīgajiem 1.–9. februāris)",
  },
  season: "winter",
  calendarOrder: 33,
  tradition: "Lithuanian",
  beings: ["perkunas", "aitvaras"],
  regionDetails: {
    en: "Lithuania-wide",
    lt: "Visa Lietuva",
    lv: "Visa Lietuva",
  },
  tribe: {
    en: "Lithuanians",
    lt: "Lietuviai",
    lv: "Lietuvieši",
  },
  period: {
    en: "Church feast attested from 386 (Jerusalem); candle blessing from the 10th century",
    lt: "Bažnytinė šventė liudijama nuo 386 m. (Jeruzalė); žvakių šventinimas nuo X a.",
    lv: "Baznīcas svētki liecināti kopš 386. g. (Jeruzaleme); sveču svētīšana kopš 10. gs.",
  },
  references: [
    "Visuotinė lietuvių enciklopedija: Grabnyčios (https://www.vle.lt/straipsnis/grabnycios/)",
    "Urbanavičienė, Dalia: Pavasario švenčių papročiai. Etninės kultūros globos taryba (https://ekgt.lt/media/Globali-Lietuva/Paskaitos%20apie%20pavasario%20papro%C4%8Dius%20tekstas.pdf)",
    "Klimka, Libertas: Graudulinių žvakių diena. LRT (https://www.lrt.lt/naujienos/kultura/12/2475861/libertas-klimka-grauduliniu-zvakiu-diena)",
  ],
  accent: "#d9b75a",
};

export const kuciosMeta: FestivalMeta = {
  slug: "kucios",
  name: {
    en: "Kūčios",
    lt: "Kūčios",
    lv: "Kūčas",
  },
  altNames: {
    en: "Kūčios, Lithuanian Christmas Eve supper",
    lt: "Kūčios, Kūčių vakarienė, Kalėdų išvakarės",
    lv: "Kūčas, lietuviešu Ziemassvētku vakara vakariņas",
  },
  summary: {
    en: "The solemn Christmas Eve supper of meatless dishes, with hay under the white cloth, food left for the souls of the dead, divination and the dragging and burning of the log.",
    lt: "Iškilminga Kalėdų išvakarių vakarienė su pasninkiškais patiekalais, šienu po balta staltiese, vaišėmis vėlėms, burtais ir blukio vilkimu bei deginimu.",
    lv: "Svinīgās Ziemassvētku vakara vakariņas ar gavēņa ēdieniem, sienu zem balta galdauta, cienastu veļiem, zīlēšanu un bluķa vilkšanu un dedzināšanu.",
  },
  date: {
    en: "24 December (Orthodox: 6 January), Christmas Eve",
    lt: "Gruodžio 24 d. (stačiatikiams sausio 6 d.), Kalėdų išvakarės",
    lv: "24. decembris (pareizticīgajiem 6. janvāris), Ziemassvētku vakars",
  },
  season: "winter",
  calendarOrder: 358,
  tradition: "Lithuanian",
  beings: ["veles"],
  relatedFestivals: ["ziemassvetki"],
  regionDetails: {
    en: "Lithuania-wide; earliest record from Lithuania Minor; log-dragging best known in Aukštaitija and Žemaitija",
    lt: "Visa Lietuva; seniausias paminėjimas iš Mažosios Lietuvos; blukio vilkimas labiausiai žinomas Aukštaitijoje ir Žemaitijoje",
    lv: "Visa Lietuva; senākā liecība no Mazlietuvas; bluķa vilkšana vislabāk pazīstama Augštaitijā un Žemaitijā",
  },
  tribe: {
    en: "Lithuanians, Samogitians",
    lt: "Lietuviai, žemaičiai",
    lv: "Lietuvieši, žemaiši",
  },
  period: {
    en: "First mentioned in the 16th-century Wolfenbüttel Postil; inscribed on the UNESCO intangible heritage list in 2026",
    lt: "Pirmą kartą paminėtos XVI a. Volfenbiutelio postilėje; 2026 m. įrašytos į UNESCO nematerialaus paveldo sąrašą",
    lv: "Pirmoreiz minētas 16. gs. Volfenbiteles postillā; 2026. gadā iekļautas UNESCO nemateriālā mantojuma sarakstā",
  },
  references: [
    "Visuotinė lietuvių enciklopedija: kūčios (https://www.vle.lt/straipsnis/kucios/)",
    "Visuotinė lietuvių enciklopedija: kūčios (paprotys) (https://www.vle.lt/straipsnis/kucios-1/)",
    "Visuotinė lietuvių enciklopedija: Lietuvių kalendorinių švenčių papročiai (https://www.vle.lt/straipsnis/lietuviu-kalendoriniu-svenciu-paprociai/)",
    "Etninės kultūros globos taryba: Dėl Advento–Kalėdų tradicijų sklaidos, 2025, priedas 1 (https://www.ekgt.lt/media/dokumentai/veikla/EKGT-rastai/2025-12-03_D%C4%97l%20Advento-Kal%C4%97d%C5%B3%20tradicij%C5%B3%20sklaidos_2025.pdf)",
    "Klimka, Libertas: Kūčių nakties burtai, LRT (https://www.lrt.lt/naujienos/laisvalaikis/13/2780130/kuciu-nakties-burtai-proteviai-spedavo-ateiti-ieskojo-atsakymu-i-rupimus-klausimus)",
  ],
  accent: "#8c6d3f",
};

export const lieldienasMeta: FestivalMeta = {
  slug: "lieldienas",
  name: {
    en: "Lieldienas",
    lt: "Lieldienas (latvių Velykos)",
    lv: "Lieldienas",
  },
  altNames: {
    en: "Lieldienas, Lielā diena, Latvian Easter",
    lt: "Lieldienas, Lielā diena, latvių Velykos",
    lv: "Lieldienas, Lielā diena",
  },
  summary: {
    en: "The Latvian Easter and spring welcome: washing before sunrise, the dancing sun, high swinging for long flax and wool, onion-dyed eggs, egg knocking and egg rolling.",
    lt: "Latvių Velykos ir pavasario sutiktuvės: prausimasis prieš saulėtekį, šokanti saulė, aukštas supimasis dėl ilgų linų ir vilnos, svogūnų lukštais dažyti kiaušiniai, jų mušimas ir ridenimas.",
    lv: "Latviešu Lieldienas un pavasara sagaidīšana: mazgāšanās pirms saules, dejojošā saule, augsta šūpošanās garu linu un vilnas dēļ, sīpolu mizās krāsotas olas, olu sišana un ripināšana.",
  },
  date: {
    en: "Easter Sunday (movable, late March to late April), with the days around it",
    lt: "Velykų sekmadienis (kilnojama data, nuo kovo pabaigos iki balandžio pabaigos) ir aplinkinės dienos",
    lv: "Lieldienu svētdiena (mainīgs datums no marta beigām līdz aprīļa beigām) un tai tuvās dienas",
  },
  season: "spring",
  calendarOrder: 100,
  tradition: "Latvian",
  beings: ["saule", "laima"],
  relatedFestivals: [],
  regionDetails: {
    en: "Latvia-wide (shared first egg and remembrance of the dead recorded in Latgale)",
    lt: "Visa Latvija (pirmojo kiaušinio dalijimas ir mirusiųjų minėjimas užrašyti Latgaloje)",
    lv: "Visa Latvija (pirmās olas dalīšana un mirušo pieminēšana pierakstīta Latgalē)",
  },
  tribe: {
    en: "Latvians",
    lt: "Latviai",
    lv: "Latvieši",
  },
  period: {
    en: "Folk beliefs and customs recorded in the 19th–20th centuries (Šmits, Latviešu tautas ticējumi, 1940–1941); a living tradition",
    lt: "Liaudies tikėjimai ir papročiai užrašyti XIX–XX a. (Šmits, Latviešu tautas ticējumi, 1940–1941); gyva tradicija",
    lv: "Tautas ticējumi un paražas pierakstīti 19.–20. gs. (Šmits, Latviešu tautas ticējumi, 1940–1941); dzīva tradīcija",
  },
  references: [
    "Šmits, Pēteris: Latviešu tautas ticējumi (1940–1941), Lieldiena, nos. 17167–17405 (https://valoda.ailab.lv/folklora/ticejumi/lield.htm)",
    "Rancāne, Aīda, in: Latviešu olu krāsošanas paradumi caur gadiem krasi nav mainījušies. LSM, 20.04.2019 (https://www.lsm.lv/raksts/zinas/latvija/20.04.2019-latviesu-olu-krasosanas-paradumi-caur-gadiem-krasi-nav-mainijusies.a316547/)",
    "Ziemelis, Igors (Latvijas Etnogrāfiskais brīvdabas muzejs), in: Lieldienu simboliskie rituāli. LSM, 11.04.2020 (https://www.lsm.lv/raksts/dzive-stils/ikdienai/11.04.2020-lieldienu-simboliskie-rituali-kam-netrauce-pasizolacija.a355507/)",
    "Bērziņa, Ieva; Ponne, Rozīte Katrīna (Latvijas Etnogrāfiskais brīvdabas muzejs), in: Lieldienas – svētki, kuros saplūst senas latviešu tradīcijas un kristietība. LSM, 27.03.2024 (https://www.lsm.lv/raksts/dzive--stils/ikdienai/27.03.2024-lieldienas-svetki-kuros-saplust-senas-latviesu-tradicijas-un-kristietiba.a548257/)",
    "Jātnieks, Jānis; Bērziņa, Ieva, in: Kādas tradīcijas Lieldienās piekopa senie latvieši. LSM, 15.04.2022 (https://www.lsm.lv/raksts/dzive--stils/ikdienai/kadas-tradicijas-lieldienas-piekopa-senie-latviesi.a452443/)",
  ],
  accent: "#c98a2e",
};

export const marasDienaMeta: FestivalMeta = {
  slug: "maras-diena",
  name: {
    en: "Māras diena (Spring Māra)",
    lt: "Māras diena (Pavasario Māra)",
    lv: "Māras diena (Pavasara Māra)",
  },
  altNames: {
    en: "Māras diena, Pavasara Māra, Kāpostu Māra, Kāpostmāre, Kāpostnīca, Māršu diena, Latvian Annunciation Day",
    lt: "Māras diena, Pavasara Māra, Kāpostu Māra (Kopūstų Māra), Kāpostnīca, Māršu diena, latvių Apreiškimas",
    lv: "Māras diena, Pavasara Māra, Kāpostu Māra, Kāpostmāre, Kāpostnīca, Māršu diena, Māriņas diena, Mārijas pasludināšanas diena",
  },
  summary: {
    en: "The Latvian spring Māra day on 25 March: rising before the waking bear, washing in a stream, winding yarn balls for big cabbage heads, sweeping against flies and no light in the evening.",
    lt: "Latvių pavasario Māros diena kovo 25-ąją: keliamasi anksčiau už bundantį lokį, prausiamasi upelyje, vejami siūlų kamuoliai dėl didelių kopūstų gūžių, šluojama nuo musių, vakare nekuriama ugnis.",
    lv: "Latviešu pavasara Māras diena 25. martā: ceļas pirms mostošā lāča, mazgājas strautā, tin dzijas kamolus lielām kāpostu galviņām, slauka pret mušām un vakarā nededzina uguni.",
  },
  date: {
    en: "25 March (Annunciation)",
    lt: "Kovo 25 d. (Apreiškimas)",
    lv: "25. marts (Mārijas pasludināšanas diena)",
  },
  season: "spring",
  calendarOrder: 84,
  tradition: "Latvian",
  beings: ["mara"],
  relatedFestivals: [],
  regionDetails: {
    en: "Latvia-wide (records from Vidzeme, Latgale, Kurzeme and Zemgale)",
    lt: "Visa Latvija (užrašai iš Vidžemės, Latgalos, Kuržemės ir Žiemgalos)",
    lv: "Visa Latvija (pieraksti no Vidzemes, Latgales, Kurzemes un Zemgales)",
  },
  tribe: {
    en: "Latvians",
    lt: "Latviai",
    lv: "Latvieši",
  },
  period: {
    en: "Offerings on the Annunciation at Umurga church noted in 1637; folk beliefs recorded in the 19th–20th centuries",
    lt: "Aukos per Apreiškimą Umurgos bažnyčioje paminėtos 1637 m.; liaudies tikėjimai užrašyti XIX–XX a.",
    lv: "Māņu upuri Mārijas pasludināšanas dienā Umurgas baznīcā minēti 1637. gadā; tautas ticējumi pierakstīti 19.–20. gs.",
  },
  references: [
    "Šmits, Pēteris: Latviešu tautas ticējumi (1940–1941), Pavasara Māra, nos. 22376–22700 (https://valoda.ailab.lv/folklora/ticejumi/pavasarm.htm)",
    "Šmits, Pēteris: Latviešu tautas ticējumi (1940–1941), Māras dienas, nos. 19504–19507 (https://valoda.ailab.lv/folklora/ticejumi/marasd.htm)",
    "Rožāne, Keita: Vērtīgais kāposts. LSM, 31.10.2020, updated 04.11.2024 (https://www.lsm.lv/raksts/dzive--stils/darzs-un-majas/04.11.2024-vertigais-kaposts-ka-arzemju-skirnes-izkonkureja-vietejas.a379902/)",
    "Ķencis, Toms: Latviešu mitoloģija. Nacionālā enciklopēdija (https://enciklopedija.lv/skirklis/242766-latvie%C5%A1u-mitolo%C4%A3ija)",
  ],
  accent: "#7a8a4f",
};

export const meteniMeta: FestivalMeta = {
  slug: "meteni",
  name: {
    en: "Meteņi",
    lt: "Meteņi",
    lv: "Meteņi",
  },
  altNames: {
    en: "Meteņi, Vastlāvji, Miesmetis, Miesica, Latvian Shrovetide",
    lt: "Meteņi, Vastlāvji, Miesmetis, Miesica, latvių Užgavėnės",
    lv: "Meteņi, Vastlāvji, Miesmetis, Miesica",
  },
  summary: {
    en: "The Latvian festival at the turn of winter and spring: long sleigh drives and sledging for tall flax, masked visitors, the children's game of Metenis, and hearty food before Ash Day.",
    lt: "Latvių žiemos ir pavasario sandūros šventė: tolimi pasivažinėjimai rogėmis ir čiuožimas dėl ilgų linų, persirengėliai, vaikų žaidimas su Meteniu ir sotūs valgiai prieš Pelenų dieną.",
    lv: "Latviešu svētki ziemas un pavasara mijā: tāli braucieni ar kamanām un vizināšanās no kalna gariem liniem, budēļi un ķekatas, Meteņa rotaļa un sātīgi ēdieni pirms Pelnu dienas.",
  },
  date: {
    en: "Moveable, late winter: in folk reckoning one lunar month after Candlemas; in the church calendar the day before Ash Day, seven weeks before Easter",
    lt: "Kilnojama, vėlyva žiema: liaudies skaičiavime vienas mėnulio ciklas po Grabnyčių; bažnytiniame kalendoriuje diena prieš Pelenų dieną, septynios savaitės iki Velykų",
    lv: "Kustīgs datums vēlā ziemā: tautas skaitījumā vienu Mēness ciklu pēc Sveču dienas; baznīcas kalendārā diena pirms Pelnu dienas, septiņas nedēļas pirms Lieldienām",
  },
  season: "winter",
  calendarOrder: 45,
  tradition: "Latvian",
  beings: [],
  relatedFestivals: ["uzgavenes"],
  regionDetails: {
    en: "Latvia-wide",
    lt: "Visa Latvija",
    lv: "Visa Latvija",
  },
  tribe: {
    en: "Latvians",
    lt: "Latviai",
    lv: "Latvieši",
  },
  period: {
    en: "Traditional festival of the Latvian peasant year; still celebrated today",
    lt: "Tradicinė latvių valstiečių metų šventė; švenčiama ir šiandien",
    lv: "Tradicionāli latviešu zemnieku gadskārtas svētki; svinēti arī mūsdienās",
  },
  references: [
    "Latvijas Etnogrāfiskais brīvdabas muzejs: METEŅI ir pavasara sākums, 2022 (https://www.lebm.gov.lv/lv/jaunums/meteni-ir-pavasara-sakums), citing Grīns & Grīna (1992) and Mellēna, Muktupāvels & Spīčs (1990)",
    "LSM: Pēc Mēness kalendāra nedēļas nogalē gan Meteņi, gan Pelnu diena (interview with Andris Kapusts, Latviešu folkloras biedrība) (https://www.lsm.lv/raksts/dzive--stils/tautas-maksla/pec-meness-kalendara-nedelas-nogale-gan-meteni-gan-pelnu-diena.a168862/)",
    "LSM: Svinam Meteņus! Sākušies pavasara gaidīšanas svētki (https://lsm.lv/raksts/dzive--stils/vecaki-un-berni/svinam-metenus-sakusies-pavasara-gaidisanas-svetki.a267127)",
  ],
  accent: "#9b7fb0",
};

export const perkunoSventeMeta: FestivalMeta = {
  slug: "perkuno-svente",
  name: {
    en: "First Thunder (Pirmoji perkūnija)",
    lt: "Pirmoji perkūnija",
    lv: "Pirmais pērkons (Pirmoji perkūnija)",
  },
  altNames: {
    en: "Pirmoji perkūnija, Pirmasis griaustinis, First Spring Thunder",
    lt: "Pirmoji perkūnija, Pirmasis griaustinis, Pirmasis perkūnas",
    lv: "Pirmoji perkūnija, pirmais pavasara pērkons",
  },
  summary: {
    en: "The first thunder of spring, when Perkūnas shakes the earth awake: bans lifted, people roll on the ground for health and harvest, and the cattle go out to pasture.",
    lt: "Pirmasis pavasario griaustinis, kai Perkūnas sujudina žemę: baigiasi draudimai, žmonės voliojasi ant žemės sveikatai ir derliui, gyvuliai išginami į ganyklas.",
    lv: "Pirmais pavasara pērkons, kad Perkūns pamodina zemi: beidzas aizliegumi, ļaudis vārtās pa zemi veselībai un ražai, lopus izdzen ganībās.",
  },
  date: {
    en: "No fixed date: the first thunderstorm of spring, typically around St George's Day (23 April)",
    lt: "Pastovios datos nėra: pirmoji pavasario perkūnija, būdingiausiai apie Jurgines (balandžio 23 d.)",
    lv: "Noteikta datuma nav: pirmais pavasara pērkons, visbiežāk ap Jurģiem (23. aprīlī)",
  },
  season: "spring",
  calendarOrder: 105,
  tradition: "Lithuanian",
  beings: ["perkunas", "veles"],
  relatedFestivals: ["pirmoji-arba", "grabnycios"],
  regionDetails: {
    en: "Lithuania-wide; strictest bans recorded in eastern Aukštaitija, head-cure custom in Žemaitija (Pikeliai)",
    lt: "Visa Lietuva; griežčiausi draudimai užrašyti Rytų Aukštaitijoje, galvos gydymo paprotys – Žemaitijoje (Pikeliai)",
    lv: "Visa Lietuva; stingrākie aizliegumi pierakstīti Austrumaukštaitijā, galvassāpju dziedināšanas paraža – Žemaitijā (Pikeļi)",
  },
  tribe: {
    en: "Lithuanians, Samogitians",
    lt: "Lietuviai, žemaičiai",
    lv: "Lietuvieši, žemaiši",
  },
  period: {
    en: "Recorded in Lithuanian folklore manuscripts of the 19th–20th centuries",
    lt: "Užrašyta XIX–XX a. lietuvių tautosakos rankraščiuose",
    lv: "Pierakstīts 19.–20. gs. lietuviešu folkloras rokrakstos",
  },
  references: [
    "Urbanavičienė, Dalia: Pavasario švenčių papročiai. Etninės kultūros globos taryba, lecture text (https://ekgt.lt/media/Globali-Lietuva/Paskaitos%20apie%20pavasario%20papro%C4%8Dius%20tekstas.pdf)",
    "Laurinkienė, Nijolė: Perkūno sąsajos su pranašu Eliju ir šv. Jurgiu. Tautosakos darbai archive (https://www4260.vu.lt/uploads/images/2013/Tautosakos%20darbai/PerkunoSasajosSuPranasuElijuIrSvJurgiu.pdf)",
    "Urbanavičienė, Dalia: Pagrindiniai kalendorinių papročių ypatumai. Etninės kultūros globos taryba, 2023 (https://ekgt.lt/media/svarbu/mokyklai/Olimpiada/Pagrindiniai%20kalendorini%C5%B3%20papro%C4%8Di%C5%B3%20ypatumai-3.pdf)",
  ],
  accent: "#5f7488",
};

export const pirmojiArbaMeta: FestivalMeta = {
  slug: "pirmoji-arba",
  name: {
    en: "First Furrow (Pirmoji vaga)",
    lt: "Pirmoji vaga",
    lv: "Pirmā vaga (Pirmoji vaga)",
  },
  altNames: {
    en: "Pirmoji vaga, first ploughing, start of spring ploughing",
    lt: "Pirmoji vaga, pavasario orės pradžia, pirmasis arimas",
    lv: "Pirmoji vaga, pirmā aršana, pavasara aršanas sākums",
  },
  summary: {
    en: "The rite of the first furrow that opened spring ploughing: the ploughman's sign of the cross, bread and salt for the field, and furrows ploughed to guard crops and cattle.",
    lt: "Pirmosios vagos apeiga, pradedanti pavasario arimą: artojo persižegnojimas, duona ir druska laukui, vagos pasėliams ir gyvuliams apsaugoti.",
    lv: "Pirmās vagas rituāls, ar ko sākās pavasara aršana: arāja krusta zīme, maize un sāls tīrumam, vagas sējumu un lopu aizsardzībai.",
  },
  date: {
    en: "No fixed date: spring, when the land is ready, after the first thunder",
    lt: "Pastovios datos nėra: pavasarį, kai žemė pasiruošusi, po pirmosios perkūnijos",
    lv: "Noteikta datuma nav: pavasarī, kad zeme gatava, pēc pirmā pērkona",
  },
  season: "spring",
  calendarOrder: 115,
  tradition: "Lithuanian",
  beings: ["pergrubrijus", "perkunas"],
  relatedFestivals: ["perkuno-svente"],
  regionDetails: {
    en: "Lithuania-wide; local customs recorded around Aukštadvaris, Kabeliai, Zapyškis and in Dzūkija; Pergrubrius sacrifice among the Sudovians of Prussia",
    lt: "Visa Lietuva; vietiniai papročiai užrašyti Aukštadvaryje, Kabeliuose, Zapyškyje ir Dzūkijoje; Pergrubrijaus aukojimas – Prūsijos sūduvių",
    lv: "Visa Lietuva; vietējās paražas pierakstītas Aukštadvarī, Kabeļos, Zapišķos un Dzūkijā; Pergrubrija upuris – Prūsijas sūdaviem",
  },
  tribe: {
    en: "Lithuanians; Sudovians (Old Prussian parallel)",
    lt: "Lietuviai; sūduviai (prūsų paralelė)",
    lv: "Lietuvieši; sūdavi (prūšu paralēle)",
  },
  period: {
    en: "Pergrubrius sacrifice before ploughing in the 16th-century Sudovian Book; Lithuanian customs recorded in the first half of the 20th century",
    lt: "Pergrubrijaus aukojimas prieš arimą – XVI a. „Sūduvių knygelėje“; lietuvių papročiai užrašyti XX a. pirmojoje pusėje",
    lv: "Pergrubrija upuris pirms aršanas – 16. gs. \"Sūdavu grāmatiņā\"; lietuviešu paražas pierakstītas 20. gs. pirmajā pusē",
  },
  references: [
    "Visuotinė lietuvių enciklopedija: Lietuvių kalendorinių švenčių papročiai (https://www.vle.lt/straipsnis/lietuviu-kalendoriniu-svenciu-paprociai/)",
    "Mardosa, Jonas: Aukštadvario apylinkių žemdirbių tikėjimai ir papročiai Jono Balio darbų duomenimis. Res Humanitariae 33 (2025), 113–139 (https://e-journals.ku.lt/journal/RH/article/3318)",
    "Visuotinė lietuvių enciklopedija: Apeigos (https://www.vle.lt/straipsnis/apeigos/)",
    "Visuotinė lietuvių enciklopedija: Pergrubrijus (https://www.vle.lt/straipsnis/pergrubrijus/)",
    "Perkūnui skirti ritualai ir šventovė. Tautosakos darbai archive (https://www4260.vu.lt/uploads/images/2013/Tautosakos%20darbai/PerkunuiSkirtiRitualaiIrSventove.pdf)",
    "Urbanavičienė, Dalia: Pavasario švenčių papročiai. Etninės kultūros globos taryba, lecture text (https://ekgt.lt/media/Globali-Lietuva/Paskaitos%20apie%20pavasario%20papro%C4%8Dius%20tekstas.pdf)",
  ],
  accent: "#8a6a43",
};

export const sekminesMeta: FestivalMeta = {
  slug: "sekmines",
  name: {
    en: "Sekminės",
    lt: "Sekminės",
    lv: "Sekminės (lietuviešu Vasarsvētki)",
  },
  altNames: {
    en: "Sekminės, Lithuanian Pentecost, Herders' Festival",
    lt: "Sekminės, Piemenų šventė",
    lv: "Sekminės, lietuviešu Vasarsvētki, ganu svētki",
  },
  summary: {
    en: "Lithuanian Pentecost and festival of spring greenery: birch-decked houses, garlanded cows and the herders' feast, and walks round the rye fields.",
    lt: "Lietuvių Sekminės – pavasario žalumynų šventė: berželiais papuošti namai, apvainikuotos karvės ir piemenų vaišės, rugių laukų lankymas.",
    lv: "Lietuviešu Vasarsvētki un pavasara zaļumu svētki: ar bērziem rotātas mājas, apvainagotas govis un ganu mielasts, rudzu lauku apstaigāšana.",
  },
  date: {
    en: "Pentecost Sunday: movable, 50 days after Easter (mid-May to mid-June)",
    lt: "Sekminių sekmadienis: kilnojama, 50-ta diena po Velykų (gegužės vidurys–birželio vidurys)",
    lv: "Vasarsvētku svētdiena: mainīgs datums, 50. diena pēc Lieldienām (maija vidus–jūnija vidus)",
  },
  season: "spring",
  calendarOrder: 145,
  tradition: "Lithuanian",
  beings: [],
  relatedFestivals: ["rasos", "sambariai"],
  regionDetails: {
    en: "Lithuania-wide; herders' customs recorded in Sūduva and Žemaitija, sambariai and kupolės in Aukštaitija",
    lt: "Visa Lietuva; piemenų papročiai užrašyti Sūduvoje ir Žemaitijoje, sambariai ir kupolės – Aukštaitijoje",
    lv: "Visa Lietuva; ganu paražas pierakstītas Sūduvā un Žemaitijā, sambariai un kupolės – Aukštaitijā",
  },
  tribe: {
    en: "Lithuanians, Samogitians",
    lt: "Lietuviai, žemaičiai",
    lv: "Lietuvieši, žemaiši",
  },
  period: {
    en: "Christian feast; Lithuanian folk customs recorded in the 19th–20th centuries, revived after 1990",
    lt: "Krikščioniška šventė; lietuvių liaudies papročiai užrašyti XIX–XX a., gaivinami po 1990 m.",
    lv: "Kristīgi svētki; lietuviešu tautas paražas pierakstītas 19.–20. gs., atjaunotas pēc 1990. gada",
  },
  references: [
    "Visuotinė lietuvių enciklopedija: Sekminės (https://www.vle.lt/straipsnis/sekmines/)",
    "Urbanavičienė, Dalia: Pavasario švenčių papročiai. Etninės kultūros globos taryba, lecture text (https://ekgt.lt/media/Globali-Lietuva/Paskaitos%20apie%20pavasario%20papro%C4%8Dius%20tekstas.pdf)",
    "Larionova, Sandra: Sekminės Rytų Aukštaitijoje XX amžiuje. Etnografija 28 (2018), 194–211 (https://www.lituanistika.lt/content/100930)",
    "Visuotinė lietuvių enciklopedija: Lietuvių kalendorinių švenčių papročiai (https://www.vle.lt/straipsnis/lietuviu-kalendoriniu-svenciu-paprociai/)",
  ],
  accent: "#7fa65a",
};

export const ziemassvetkiMeta: FestivalMeta = {
  slug: "ziemassvetki",
  name: {
    en: "Ziemassvētki",
    lt: "Ziemassvētki",
    lv: "Ziemassvētki",
  },
  altNames: {
    en: "Ziemassvētki, Latvian winter solstice festival, Bluķa vakars (Log Evening)",
    lt: "Ziemassvētki, latvių žiemos saulėgrįža, Bluķa vakars (kaladės vakaras)",
    lv: "Ziemassvētki, ziemas saulgrieži, Bluķa vakars, Kūču vakars",
  },
  summary: {
    en: "The Latvian winter solstice festival: the oak log dragged from house to house and burned, masked visitors, straw and the puzuris in the house, divination and the dish kūča.",
    lt: "Latvių žiemos saulėgrįžos šventė: ąžuolinė kaladė, tempiama nuo namų prie namų ir sudeginama, persirengėliai, šiaudai ir puzuris troboje, būrimai ir patiekalas kūča.",
    lv: "Latviešu ziemas saulgriežu svētki: ozola bluķis, ko velk no mājas uz māju un sadedzina, maskotie ciemiņi, salmi un puzuris istabā, zīlēšana un kūča.",
  },
  date: {
    en: "Winter solstice (about 21–22 December), kept for three days and nights; the merry evenings run until Zvaigznes diena on 6 January",
    lt: "Žiemos saulėgrįža (apie gruodžio 21–22 d.), švenčiama tris dienas ir naktis; linksmieji vakarai trunka iki Zvaigznes diena sausio 6 d.",
    lv: "Ziemas saulgrieži (ap 21.–22. decembri), svin trīs dienas un naktis; svētie vakari ilgst līdz Zvaigznes dienai 6. janvārī",
  },
  season: "winter",
  calendarOrder: 355,
  tradition: "Latvian",
  beings: ["saule"],
  relatedFestivals: ["kucios"],
  regionDetails: {
    en: "Latvia-wide; masked visitors known by local names (kaladnīki in Latgale, būzuļi in Kurzeme)",
    lt: "Visa Latvija; persirengėliai vadinami vietiniais vardais (Latgaloje kaladnīki, Kurše būzuļi)",
    lv: "Visa Latvija; maskotajiem vietējie nosaukumi (Latgalē kaladnīki, Kurzemē būzuļi)",
  },
  tribe: {
    en: "Latvians, Latgalians",
    lt: "Latviai, latgaliai",
    lv: "Latvieši, latgalieši",
  },
  period: {
    en: "Described from the 17th century (Paul Einhorn, Historia Lettica, 1649); recorded by Baltic German authors in the 18th–19th centuries",
    lt: "Aprašomi nuo XVII a. (Paulius Einhornas, Historia Lettica, 1649); XVIII–XIX a. užrašinėti Pabaltijo vokiečių autorių",
    lv: "Aprakstīti kopš 17. gs. (Pauls Einhorns, Historia Lettica, 1649); 18.–19. gs. pierakstījuši vācbaltu autori",
  },
  references: [
    "Rancāne, Aīda: Ziemassvētki, latviešu tradicionālajā kultūrā. Nacionālā enciklopēdija (https://enciklopedija.lv/skirklis/273779-Ziemassv%C4%93tki,-latvie%C5%A1u-tradicion%C4%81laj%C4%81-kult%C5%ABr%C4%81)",
    "Skuja, Anda: Ziemas svētku tradīcijas. Latvijas Etnogrāfiskais brīvdabas muzejs, 2023 (https://www.lebm.gov.lv/zinas/ziemas-svetku-tradicijas/)",
  ],
  accent: "#5f7f9e",
};

export const martindienaMeta: FestivalMeta = {
  slug: "martindiena",
  name: {
    en: "Mārtiņi (Mārtiņdiena)",
    lt: "Mārtiņi (latvių Martyninės)",
    lv: "Mārtiņi (Mārtiņdiena)",
  },
  altNames: {
    en: "Mārtiņi, Mārtiņdiena, Apkūlības, Latvian Martinmas",
    lt: "Mārtiņi, Mārtiņdiena, Apkūlības, latvių Martynų diena",
    lv: "Mārtiņi, Mārtiņdiena, Apkūlības",
  },
  summary: {
    en: "The Latvian threshold of winter on 10 November: a rooster is sacrificed in the stable for the horses and a hen in the cowshed for the cattle, the time of the souls ends, and the masked Mārtiņbērni go from farm to farm.",
    lt: "Latvių žiemos slenkstis lapkričio 10 d.: arklidėje arkliams aukojamas gaidys, tvarte galvijams – višta, baigiasi vėlių metas, o persirengėliai Mārtiņbērni eina per sodybas.",
    lv: "Latviešu ziemas slieksnis 10. novembrī: stallī zirgiem upurē gaili, kūtī lopiem – vistu, beidzas veļu laiks, un maskotie Mārtiņbērni iet no sētas uz sētu.",
  },
  date: {
    en: "10 November (St Martin's Day in the church calendar is 11 November)",
    lt: "Lapkričio 10 d. (bažnytiniame kalendoriuje šv. Martynas – lapkričio 11 d.)",
    lv: "10. novembris (baznīcas kalendārā Svētā Mārtiņa diena – 11. novembrī)",
  },
  season: "autumn",
  calendarOrder: 314,
  tradition: "Latvian",
  beings: ["martins", "veles"],
  relatedFestivals: ["mikeli", "velu-laiks", "ziemassvetki", "usindiena"],
  regionDetails: {
    en: "Latvia-wide; rooster and hen sacrifice recorded in Vidzeme, maskers called būzuļi or buduļi in Kurzeme and čigāni in Latgale",
    lt: "Visa Latvija; gaidžio ir vištos aukojimas užrašytas Vidžemėje, persirengėliai Kuržemėje vadinami būzuļi ar buduļi, Latgaloje – čigāni",
    lv: "Visa Latvija; gaiļa un vistas upurēšana pierakstīta Vidzemē, maskotos Kurzemē sauc par būzuļiem vai buduļiem, Latgalē – par čigāniem",
  },
  tribe: {
    en: "Latvians, Latgalians",
    lt: "Latviai, latgaliai",
    lv: "Latvieši, latgalieši",
  },
  period: {
    en: "Described from the late 17th century; rooster and hen sacrifice recorded in 1832, masked rounds in 1852",
    lt: "Aprašoma nuo XVII a. pabaigos; gaidžio ir vištos aukojimas užrašytas 1832 m., persirengėlių vaikštynės – 1852 m.",
    lv: "Aprakstīti kopš 17. gs. beigām; gaiļa un vistas upurēšana pierakstīta 1832. gadā, maskoto apgaitas – 1852. gadā",
  },
  references: [
    "Rancāne, Aīda: Mārtiņi. Nacionālā enciklopēdija (https://enciklopedija.lv/skirklis/304329-M%C4%81rti%C5%86i)",
    "Feldmanis, Kristaps: Mārtiņdiena – gaiļa vai vistas zupa, maskošanās un arī pēriens no spalvainā Mārtiņa. LSM.lv, 10.11.2019 (https://www.lsm.lv/raksts/kultura/izklaide/martindiena--gaila-vai-vistas-zupa-maskosanas-un-ari-periens-no-spalvaina-martina.a337915/)",
  ],
  accent: "#7d6a55",
};

export const mikeliMeta: FestivalMeta = {
  slug: "mikeli",
  name: {
    en: "Miķeļi",
    lt: "Miķeļi (latvių Mykolinės)",
    lv: "Miķeļi",
  },
  altNames: {
    en: "Miķeļi, Miķeļdiena, Miķeļa diena, Rudenāji, Latvian Michaelmas",
    lt: "Miķeļi, Miķeļdiena, Rudenāji, latvių Mykolinės",
    lv: "Miķeļi, Miķeļdiena, Miķeļa diena, Rudenāji",
  },
  summary: {
    en: "The Latvian close of the harvest on 29 September: field work ends, a rooster is sacrificed for next year's crop and the horses, the ancestors' Veļu laiks begins, and autumn fairs and weddings fill the season.",
    lt: "Latvių derliaus nuėmimo pabaiga rugsėjo 29 d.: baigiami lauko darbai, kitų metų derliui ir arkliams aukojamas gaidys, prasideda vėlių metas Veļu laiks, rengiamos rudens mugės ir vestuvės.",
    lv: "Latviešu ražas noslēgums 29. septembrī: beidzas lauku darbi, nākamā gada ražai un zirgiem upurē gaili, sākas Veļu laiks, un rudeni piepilda tirgi un kāzas.",
  },
  date: {
    en: "29 September (St Michael's Day), near the autumn equinox; eastern Latvian Rudenāji on 22–23 September",
    lt: "Rugsėjo 29 d. (šv. Mykolo diena), netoli rudens lygiadienio; rytų Latvijos Rudenāji – rugsėjo 22–23 d.",
    lv: "29. septembris (Miķeļdiena), tuvu rudens saulgriežiem; Austrumlatvijas Rudenāji – 22.–23. septembrī",
  },
  season: "autumn",
  calendarOrder: 272,
  tradition: "Latvian",
  beings: ["jumis", "veles"],
  relatedFestivals: ["apjumibas", "velu-laiks", "martindiena", "dozinkos"],
  regionDetails: {
    en: "Latvia-wide; Rudenāji in Latgale, Sēlija and Malēnija; modern fairs in Rīga and Alsunga",
    lt: "Visa Latvija; Rudenāji – Latgaloje, Sėlijoje ir Malienoje; šiuolaikinės mugės Rygoje ir Alsungoje",
    lv: "Visa Latvija; Rudenāji – Latgalē, Sēlijā un Malēnijā; mūsdienu tirgi Rīgā un Alsungā",
  },
  tribe: {
    en: "Latvians, Latgalians",
    lt: "Latviai, latgaliai",
    lv: "Latvieši, latgalieši",
  },
  period: {
    en: "Autumn harvest feasts recorded from the late 16th century (Jesuit report of 1599); customs documented in the 17th–19th centuries",
    lt: "Rudens derliaus šventės minimos nuo XVI a. pabaigos (1599 m. jėzuitų pranešimas); papročiai užrašyti XVII–XIX a.",
    lv: "Rudens ražas svētki minēti kopš 16. gs. beigām (1599. gada jezuītu ziņojums); ieražas pierakstītas 17.–19. gs.",
  },
  references: [
    "Rancāne, Aīda: Miķeļi. Nacionālā enciklopēdija (https://enciklopedija.lv/skirklis/301710-Mi%C4%B7e%C4%BCi)",
    "Jaunupe, Ieva: Rudens saulgrieži. Latvijas Vēstnesis 153, 28.09.2004 (https://www.vestnesis.lv/ta/id/94183)",
  ],
  accent: "#b07a3a",
};

export const sambariaiMeta: FestivalMeta = {
  slug: "sambariai",
  name: {
    en: "Sambariai",
    lt: "Sambariai",
    lv: "Sambariai (lietuviešu kopīgā alus svētki)",
  },
  altNames: {
    en: "Sambariai, sambaris, sambariai beer (sambarinis alus)",
    lt: "Sambariai, sambaris, sambarių alus, sambarinis alus",
    lv: "Sambariai, sambaris, sambarinis alus",
  },
  summary: {
    en: "A Lithuanian village feast of shared beer: every farmer poured grain or malt into a common vat, and the beer was drunk with prayers for the fields, offerings to Žemyna and rites built on three, nine and 27.",
    lt: "Lietuvių kaimo bendro alaus šventė: kiekvienas ūkininkas suberdavo grūdų ar salyklo į bendrą kubilą, o alus būdavo geriamas meldžiant laukams derliaus, nuliejant Žemynai ir laikantis triskart devynių apeigų.",
    lv: "Lietuviešu ciema kopīgā alus svētki: katrs saimnieks iebēra graudu vai iesalu kopīgā kublā, un alu dzēra, lūdzot laukiem ražu, nolejot Žemīnai un ievērojot trīsreiz deviņu rituālus.",
  },
  date: {
    en: "Several times a year at turning points of farm work; best known at Sekminės (Pentecost), also recorded at Petrinės (29 June) and in early December",
    lt: "Kelis kartus per metus svarbiais žemės darbų momentais; geriausiai žinomi per Sekmines, taip pat užfiksuoti per Petrines (birželio 29 d.) ir gruodžio pradžioje",
    lv: "Vairākkārt gadā nozīmīgos lauku darbu brīžos; vislabāk zināmi Sekminės (Vasarsvētkos), pierakstīti arī Pētera dienā (29. jūnijā) un decembra sākumā",
  },
  season: "spring",
  calendarOrder: 146,
  tradition: "Lithuanian",
  beings: ["zemyna", "zemepatis"],
  relatedFestivals: ["sekmines"],
  regionDetails: {
    en: "Samogitia (1593 record at Paštuva), Prussian Lithuania (Lithuania Minor), northern Lithuania (20th-century ethnography, e.g. Pasvalys district)",
    lt: "Žemaitija (1593 m. įrašas apie Paštuvą), Mažoji Lietuva, šiaurės Lietuva (XX a. etnografija, pvz., Pasvalio r.)",
    lv: "Žemaitija (1593. gada ieraksts par Paštuvu), Mazlietuva, Ziemeļlietuva (20. gs. etnogrāfija, piem., Pasvales raj.)",
  },
  tribe: {
    en: "Lithuanians, Samogitians, Prussian Lithuanians",
    lt: "Lietuviai, žemaičiai, Mažosios Lietuvos lietuvininkai",
    lv: "Lietuvieši, žemaiši, Mazlietuvas lietuvieši",
  },
  period: {
    en: "First recorded in the 16th century (Samogitian court books, 1593); described in Lithuania Minor in the late 17th century; recorded by ethnographers in the 20th century",
    lt: "Pirmą kartą paminėti XVI a. (Žemaičių žemės teismo knygos, 1593 m.); aprašyti Mažojoje Lietuvoje XVII a. pabaigoje; užrašyti XX a. etnografų",
    lv: "Pirmoreiz minēti 16. gs. (Žemaitijas zemes tiesas grāmatas, 1593); aprakstīti Mazlietuvā 17. gs. beigās; pierakstīti 20. gs. etnogrāfu",
  },
  references: [
    "Laurinkienė, Nijolė: Alus – apeiginis baltų gėrimas. Tautosakos darbai 43 (2012), 15 ff. (https://www.llti.lt/failai/05_Laurinkienes.pdf)",
    "Vaitkevičienė, Daiva: Midus baltų visuomenėje: nuo bitininkų iki diduomenės. Tautosakos darbai 51 (2016), 32 ff. (https://www.llti.lt/failai/TD51%20internetui-22-55.pdf)",
  ],
  accent: "#a8803e",
};

export const veluLaiksMeta: FestivalMeta = {
  slug: "velu-laiks",
  name: {
    en: "Veļu laiks",
    lt: "Veļu laiks (latvių vėlių metas)",
    lv: "Veļu laiks",
  },
  altNames: {
    en: "Veļu laiks, Time of the Souls, Veļu vakars, veļu mielasts",
    lt: "Veļu laiks, vėlių metas, Veļu vakars, vėlių vaišės",
    lv: "Veļu laiks, Veļu vakars, veļu mielasts",
  },
  summary: {
    en: "The Latvian autumn season of the souls: for about four weeks around October the veļi were invited home by name, fed with home-grown food and porridge, and then sent back.",
    lt: "Latvių rudens vėlių metas: maždaug keturias savaites apie spalį vėlės (veļi) būdavo kviečiamos namo vardais, vaišinamos savo ūkio valgiais ir koše, o paskui išlydimos atgal.",
    lv: "Latviešu rudens veļu laiks: apmēram četras nedēļas ap oktobri veļus vārdā aicināja mājās, mieloja ar pašu ēdienu un putru un pēc tam pavadīja atpakaļ.",
  },
  date: {
    en: "About four weeks around October, most often Miķeļi (29 September) to Simjūdi (28 October), often until Mārtiņi (10 November)",
    lt: "Apie keturias savaites apie spalį, dažniausiai nuo Miķeļi (rugsėjo 29 d.) iki Simjūdi (spalio 28 d.), neretai iki Mārtiņi (lapkričio 10 d.)",
    lv: "Apmēram četras nedēļas ap oktobri, visbiežāk no Miķeļiem (29. septembris) līdz Simjūdiem (28. oktobris), nereti līdz Mārtiņiem (10. novembris)",
  },
  season: "autumn",
  calendarOrder: 288,
  tradition: "Latvian",
  beings: ["veles"],
  relatedFestivals: ["velines", "mikeli", "martindiena"],
  regionDetails: {
    en: "Latvia-wide; in some places (e.g. Brukna, Vecumnieki) kept from Mārtiņi to 12 December",
    lt: "Visa Latvija; kai kur (pvz., Bruknoje, Vecumniekuose) švęstas nuo Mārtiņi iki gruodžio 12 d.",
    lv: "Visa Latvija; dažviet (piem., Bruknā, Vecumniekos) svinēts no Mārtiņiem līdz 12. decembrim",
  },
  tribe: {
    en: "Latvians",
    lt: "Latviai",
    lv: "Latvieši",
  },
  period: {
    en: "Described in an 18th-century account; recorded in 19th–20th-century Latvian folklore collections",
    lt: "Aprašytas XVIII a. šaltinyje; užrašytas XIX–XX a. latvių tautosakos rinkiniuose",
    lv: "Aprakstīts 18. gs. avotā; pierakstīts 19.–20. gs. latviešu folkloras krājumos",
  },
  references: [
    "Rudzītis, Jāzeps: Lai Jūsu mājās ir svētība. Veļi un to mielošana, Latvijas Vēstnesis, 30.12.1997 (https://www.vestnesis.lv/ta/id/53015)",
    "LSM: Veļu laiks un Helovīns – folkloristi skaidro kopīgo un atšķirīgo, 31.10.2024 (https://www.lsm.lv/raksts/dzive--stils/ikdienai/31.10.2024-velu-laiks-un-halovins-folkloristi-skaidro-kopigo-un-atskirigo.a529801/)",
    "LSM: Brīvdabas muzejā tradicionālā senču godināšana Veļu vakarā, 21.10.2018 (https://www.lsm.lv/raksts/zinas/latvija/brivdabas-muzeja-tradicionala-sencu-godinasana-velu-vakara.a296725/)",
    "LSM: Veļu laikā folkloras pētnieces mudina atcerēties savus senčus, 07.11.2021 (https://www.lsm.lv/raksts/kultura/kulturtelpa/velu-laika-folkloras-petnieces-mudina-atcereties-savus-sencus.a429074/)",
    "LSM: Veļu laiks – mirušo godināšanas fenomens, 24.11.2014 (https://www.lsm.lv/raksts/zinas/latvija/velu-laiks-miruso-godinasanas-fenomens.a107337/)",
  ],
  accent: "#7d7f8c",
};
