import type { LocationMeta } from "@/types/content";

export const aukstaitijaOaksMeta: LocationMeta = {
  id: "aukstaitija-oaks",
  name: {
    en: "Aukštaitija Thunder Oaks",
    lt: "Aukštaitijos Griaustinio Ąžuolai",
    lv: "Augšaitijas Pērkona Ozoli",
  },
  coordinates: [55.3, 26.0],
  region: "Lithuania",
  description: {
    en: "Oaks bound to the thunder god Perkūnas, evoking the holy oaks and sacred forests of Lithuanian tradition.",
    lt: "Su griaustinio dievu Perkūnu siejami ąžuolai, primenantys lietuvių tradicijos šventus ąžuolus ir girias.",
    lv: "Ar pērkona dievu Pērkonu saistīti ozoli, kas atgādina lietuviešu tradīcijas svētos ozolus un mežus.",
  },
  siteType: "Sacred groves",
  aura: "amber",
  deity: "perkunas",
  significance: {
    en: "The oak was held to be Perkūnas's tree and dwelling; lightning-struck oaks were revered and his ritual fire was fed with oak wood.",
    lt: "Ąžuolas laikytas Perkūno medžiu ir buveine; žaibo trenkti ąžuolai buvo gerbiami, o apeiginė jo ugnis kūrenta ąžuolinėmis malkomis.",
    lv: "Ozolu uzskatīja par Pērkona koku un mājokli; zibens spertus ozolus godāja, bet viņa rituālo uguni kurināja ar ozola malku.",
  },
  tribe: {
    en: "Lithuanians",
    lt: "Lietuviai",
    lv: "Lietuvieši",
  },
  period: {
    en: "Sources from the 15th century; cult surviving into the 18th century",
    lt: "Šaltiniai nuo XV a.; kultas išliko iki XVIII a.",
    lv: "Avoti kopš 15. gadsimta; kults saglabājās līdz 18. gadsimtam",
  },
  references: [
    "Visuotinė lietuvių enciklopedija: medžių kultas (https://www.vle.lt/straipsnis/medziu-kultas/)",
    "Visuotinė lietuvių enciklopedija: Perkūnas (https://www.vle.lt/straipsnis/perkunas/)",
    "Eglė Keturakienė: Medžio simbolika XIX a. lietuvių literatūroje. Acta humanitarica universitatis Saulensis 13 (2011) (https://epublications.vu.lt/object/elaba:6163341/6163341.pdf)",
  ],
};

export const elejaStoneMeta: LocationMeta = {
  id: "eleja-stone",
  name: {
    en: "Eleja Hollow Stone",
    lt: "Elejas dobumakmens",
    lv: "Elejas dobumakmens",
  },
  coordinates: [56.4259, 23.6934],
  region: "Latvia",
  description: {
    en: "A massive glacial erratic boulder with a deep hollow cup-mark on its upper surface, integrated into the stone wall of Eleja Manor park.",
    lt: "Masyvus ledyninis riedulys su gilia dubens formos duobute viršutiniame paviršiuje, įmūrytas į Elejos dvaro parko akmeninę tvorą.",
    lv: "Milzīgs ledāja atvests laukakmens ar dziļu kausveida dobumu tā virspusē, kas iemūrēts Elejas muižas parka akmens žogā.",
  },
  siteType: "Ritual stones",
  aura: "moss",
  deity: "mara",
  significance: {
    en: "Historically revered as a sacred offering stone where peasants left libations of milk, grain, or beer to secure soil fertility.",
    lt: "Istoriškai gerbtas kaip šventas aukojimo akmuo, ant kurio valstiečiai palikdavo pieno, grūdų ar alaus aukas žemės derlingumui užtikrinti.",
    lv: "Vēsturiski cienīts kā svēts upurakmens, uz kura zemnieki atstāja piena, graudu vai alus ziedojumus, lai nodrošinātu augsnes auglību.",
  },
  tribe: { en: "Semigallians", lt: "Žiemgaliai", lv: "Zemgaļi" },
  period: { en: "Bronze to Iron Age / later folklore", lt: "Bronzos-geležies amžius / vėlesnė tautosaka", lv: "Bronzas līdz dzelzs laikmets / vēlākā folklora" },
  references: [
    "Juris Urtāns: Pēdakmeņi, robežakmeņi, muldakmeņi (1990)",
    "Latvian Folklore Repository (garamantas.lv)",
    "Latvijas Nacionālā enciklopēdija / Pilskalni: Eleja Hollow Stone (https://enciklopedija.lv/skirklis/Eleja%20Hollow%20Stone)"
  ],
};

export const siauliaiHillMeta: LocationMeta = {
  id: "siauliai-hill",
  name: {
    en: "Saulės Kalnas",
    lt: "Saulės Kalnas",
    lv: "Saules Kalns",
  },
  coordinates: [55.93, 23.32],
  region: "Lithuania",
  description: {
    en: "A low hill where sunrise paints the grass in amber and bells are left to ring at dawn.",
    lt: "Žema kalva, kur saulėtekis nudažo žolę gintarine spalva ir varpai paliekami skambėti auštant.",
    lv: "Zems pakalnš, kur saullēkts krāso zāli dzintarkrāsā un zvani atstāti skanēt rītausmā.",
  },
  siteType: "Seasonal festival locations",
  aura: "amber",
  deity: "saule",
  significance: {
    en: "Families bring flax garlands for warmth and weaving luck.",
    lt: "Šeimos atneša linų vainikus šilumai ir audimo sėkmei.",
    lv: "Ģimenes nes linu vītnes siltumam un aušanas veiksmei.",
  },
  tribe: { en: "Lithuanians / Samogitians", lt: "Lietuviai / Žemaičiai", lv: "Lietuvieši / Žemaiši" },
  period: { en: "Pre-Christian / Folk", lt: "Ikikrikščioniška / Tautosaka", lv: "Pirmskristīgā / Folklora" },
  references: [
    "Vėlius: Senovės baltų pasaulėžiūra",
    "VLE: Saulė",
  ],
};

export const jurmalaShoreMeta: LocationMeta = {
  id: "jurmala-shore",
  name: {
    en: "Jūrmala Shore",
    lt: "Jūrmalos pajūris",
    lv: "Jūrmalas piekraste",
  },
  coordinates: [56.97, 23.78],
  region: "Latvia",
  description: {
    en: "The long shore of the Gulf of Riga west of Riga, a setting that evokes the Latvian songs of the sun sinking into the sea.",
    lt: "Ilga Rygos įlankos pakrantė į vakarus nuo Rygos, primenanti latvių dainas apie jūron grimztančią saulę.",
    lv: "Garā Rīgas jūras līča piekraste uz rietumiem no Rīgas, kas atsauc atmiņā latviešu dziesmas par jūrā grimstošo sauli.",
  },
  siteType: "Springs, rivers, lakes with cult significance",
  aura: "mist",
  deity: "saule",
  significance: {
    en: "In Latvian songs Saule sleeps at night in a golden boat on the sea, and her daughters cross or wade into it at sunset.",
    lt: "Latvių dainose Saulė nakčiai užmiega auksinėje valtyje jūroje, o jos dukterys saulėlydžio metu keliasi per jūrą ar brenda į ją.",
    lv: "Latviešu dziesmās Saule naktī guļ zelta laivā jūrā, bet viņas meitas saulrietā pārceļas pār jūru vai iebrien tajā.",
  },
  tribe: {
    en: "Latvians",
    lt: "Latviai",
    lv: "Latvieši",
  },
  period: {
    en: "Stone Age settlement; Latvian folk songs",
    lt: "Akmens amžiaus gyvenvietės; latvių liaudies dainos",
    lv: "Akmens laikmeta apmetnes; latviešu tautasdziesmas",
  },
  references: [
    "Elza Kokare: A Survey of the Basic Structures in Latvian Mythology (https://www.folklore.ee/rl/pubte/ee/bif/bif1/kokare.html)",
    "Visuotinė lietuvių enciklopedija: Saulės dukterys (https://www.vle.lt/straipsnis/saules-dukterys/)",
    "LSM: Priedaine – senākā apdzīvotā vieta Jūrmalā (https://www.lsm.lv/raksts/dzive--stils/pilsetvide/priedaine-senaka-apdzivota-vieta-jurmala.a336293/)",
    "LV portāls: 11. novembrī Jūrmalas pilsētai aprit sešdesmitā gadskārta (https://lvportals.lv/dienaskartiba/310337-11-novembri-jurmalas-pilsetai-aprit-sesdesmita-gadskarta-2019)",
  ],
};

export const siguldaSpringsMeta: LocationMeta = {
  id: "sigulda-springs",
  name: {
    en: "Sigulda Fate Springs",
    lt: "Siguldos Likimo Šaltiniai",
    lv: "Siguldas Likteņa Avoti",
  },
  coordinates: [57.12, 24.85],
  region: "Latvia",
  description: {
    en: "Birch-ringed springs where ribbons are submerged to ask for gentler paths.",
    lt: "Beržais apjuosti šaltiniai, kur juostelės panardamos prašant švelnesnių kelių.",
    lv: "Bērzu ielenkti avoti, kur lentītes iegremdē, lūdzot maigākus ceļus.",
  },
  siteType: "Springs, rivers, lakes with cult significance",
  aura: "moss",
  deity: "laima",
  significance: {
    en: "Forest singers read ripples to divine travel omens.",
    lt: "Miško dainininkės skaito bangeles, pranašaudamos kelionės ženklus.",
    lv: "Meža dziedātājas lasa viļņojumus, lai pareģotu ceļojumu zīmes.",
  },
  tribe: { en: "Latvians", lt: "Latviai", lv: "Latvieši" },
  period: { en: "Medieval / Folk", lt: "Viduramžiai / Tautosaka", lv: "Viduslaiki / Folklora" },
  references: [
    "Biezais: Die Hauptgöttinnen der alten Letten",
    "Urtāns: Latvijas senā svētvietas",
  ],
};

export const vilniusThreadMeta: LocationMeta = {
  id: "vilnius-thread",
  name: {
    en: "Laima's Thread",
    lt: "Laimos siūlas",
    lv: "Laimas pavediens",
  },
  coordinates: [54.68, 25.28],
  region: "Lithuania",
  description: {
    en: "The household loom and spinning room, the setting of Laima's thread of fate as it is spun and woven in Baltic tradition.",
    lt: "Namų staklės ir verpimo kamara – erdvė, kurioje baltų tradicijoje verpiamas ir audžiamas Laimos likimo siūlas.",
    lv: "Mājas stelles un vērpšanas istaba – vide, kurā baltu tradīcijā tiek vērpts un austs Laimas likteņa pavediens.",
  },
  siteType: "Household ritual sites",
  aura: "amber",
  deity: "laima",
  significance: {
    en: "Spinning and weaving express Laima's work of deciding fate; in Lithuania the custom of girding a baby with a sash at christening lasted longest of all sash customs.",
    lt: "Verpimas ir audimas išreiškia Laimos darbą – lemti likimą; Lietuvoje paprotys per krikštynas apjuosti kūdikį juosta išliko ilgiausiai iš visų juostos papročių.",
    lv: "Vērpšana un aušana pauž Laimas darbu – lemt likteni; Lietuvā paraža kristībās apjozt bērnu ar jostu saglabājās visilgāk no visām jostas paražām.",
  },
  tribe: { en: "Lithuanians", lt: "Lietuviai", lv: "Lietuvieši" },
  period: {
    en: "Folk tradition; Laima first named in writing in 1666",
    lt: "Tautosaka; Laima pirmą kartą raštu paminėta 1666 m.",
    lv: "Folklora; Laima pirmo reizi rakstos minēta 1666. gadā",
  },
  references: [
    "Visuotinė lietuvių enciklopedija: Laimė (https://www.vle.lt/straipsnis/laime-1/)",
    "Visuotinė lietuvių enciklopedija: Laima (https://www.vle.lt/straipsnis/laima/)",
    "Daiva Vaitkevičienė: Laima gimtuvėse ir krikštynose. Tautosakos darbai 16 (23), 2002, 123–139 (https://etalpykla.lituanistika.lt/fedora/objects/LT-LDB-0001:J.04~2002~1367185145490/datastreams/DS.002.0.01.ARTIC/content)",
  ],
};

export const kernaveMoundsMeta: LocationMeta = {
  id: "kernave-mounds",
  name: {
    en: "Kernavė Hillforts",
    lt: "Kernavės piliakalniai",
    lv: "Kernaves pilskalni",
  },
  coordinates: [54.88, 24.85],
  region: "Lithuania",
  description: {
    en: "Five hillforts above the Pajauta valley on the Neris, a medieval Lithuanian centre first named in writing in 1279.",
    lt: "Penki piliakalniai virš Pajautos slėnio prie Neries – viduramžių Lietuvos centras, pirmą kartą paminėtas 1279 m.",
    lv: "Pieci pilskalni virs Pajautas ielejas pie Neres – viduslaiku Lietuvas centrs, pirmo reizi minēts 1279. gadā.",
  },
  siteType: "Mythic hills / burial mounds",
  aura: "moss",
  deity: "pajauta",
  significance: {
    en: "A ducal seat that flourished under Traidenis and Vytenis, the legendary seat of Duke Kernius, and a UNESCO World Heritage Site since 2004.",
    lt: "Kunigaikščių rezidencija, klestėjusi valdant Traideniui ir Vyteniui, legendinio kunigaikščio Kerniaus sostas, nuo 2004 m. – UNESCO pasaulio paveldo objektas.",
    lv: "Valdnieku rezidence, kas uzplauka Traideņa un Vīteņa laikā, leģendārā kņaza Kerņa mītne; kopš 2004. gada UNESCO Pasaules mantojuma objekts.",
  },
  tribe: { en: "Lithuanians", lt: "Lietuviai", lv: "Lietuvieši" },
  period: {
    en: "First mentioned in 1279 (13th century)",
    lt: "Pirmą kartą paminėta 1279 m. (XIII a.)",
    lv: "Pirmoreiz minēta 1279. gadā (13. gs.)",
  },
  references: [
    "Visuotinė lietuvių enciklopedija: Kernavė (https://www.vle.lt/straipsnis/kernave/)",
    "Visuotinė lietuvių enciklopedija: Kernius (https://www.vle.lt/straipsnis/kernius/)",
    "State Cultural Reserve of Kernavė: Site history (https://www.kernave.lt/site-history/)",
  ],
};

export const telsiaiAltarsMeta: LocationMeta = {
  id: "telsiai-altars",
  name: {
    en: "Duonkalnis Alka (Lake Biržulis)",
    lt: "Duonkalnio alkas (Biržulio ežeras)",
    lv: "Duonkalņa alks (Biržuļa ezers)",
  },
  coordinates: [55.7736, 22.4194],
  region: "Lithuania",
  description: {
    en: "A former island in Lake Biržulis with an ancient offering place and, together with Spiginas, the oldest known graves in Lithuania.",
    lt: "Buvusi Biržulio ežero sala su senąja aukojimo vieta ir, kartu su Spiginu, seniausiais žinomais kapais Lietuvoje.",
    lv: "Bijušā Biržuļa ezera sala ar senu upurvietu un – kopā ar Spiginu – senākajiem zināmajiem kapiem Lietuvā.",
  },
  siteType: "Sacrifice / offering sites",
  aura: "amber",
  deity: "",
  significance: {
    en: "Part of a ritual landscape reaching from the Mesolithic to historical times; the alka was used from the 2nd millennium BC to the first centuries AD.",
    lt: "Apeiginio kraštovaizdžio, gyvavusio nuo mezolito iki istorinių laikų, dalis; alkas naudotas nuo II tūkstantmečio pr. Kr. iki pirmųjų amžių po Kr.",
    lv: "Daļa no rituālās ainavas, kas pastāvēja no mezolīta līdz vēsturiskajiem laikiem; alks izmantots no 2. gadu tūkstoša p.m.ē. līdz pirmajiem gadsimtiem m.ē.",
  },
  tribe: { en: "Samogitians", lt: "Žemaičiai", lv: "Žemaiši" },
  period: {
    en: "Mesolithic to the first centuries AD",
    lt: "Mezolitas – pirmieji amžiai po Kr.",
    lv: "Mezolīts – pirmie gadsimti m.ē.",
  },
  references: [
    "Visuotinė lietuvių enciklopedija: alkas (https://www.vle.lt/straipsnis/alkas/)",
    "Visuotinė lietuvių enciklopedija: Duonkalnio gyvenvietė, alkas ir kapinynas (https://www.vle.lt/straipsnis/duonkalnio-gyvenviete-alkas-ir-kapinynas/)",
    "Visuotinė lietuvių enciklopedija: Biržulis (https://www.vle.lt/straipsnis/birzulis/)",
    "Adomas Butrimas: Ritualinis kompleksas šiaurinėje Biržulio ežero pakrantėje. Liaudies kultūra 2017, no. 2 (https://www.lituanistika.lt/content/68901)",
    "Adomas Butrimas: Donkalnio ir Spigino mezolito–neolito kapinynai (2012) (https://lituanistika.lt/content/47388)",
  ],
};

export const druskininkaiMistMeta: LocationMeta = {
  id: "druskininkai-mist",
  name: {
    en: "Nemunas Mist Hollow",
    lt: "Nemuno Rūko Įduba",
    lv: "Nemunas Miglas Ieleja",
  },
  coordinates: [54.02, 23.97],
  region: "Lithuania",
  description: {
    en: "A bog clearing where will-o-wisps mirror hoofbeats.",
    lt: "Pelkės aikštelė, kur klaidžiojančios ugnelės atspindi kanopų dunksėjimą.",
    lv: "Purva laukumiņš, kur malduguns atspoguļo nagu duponi.",
  },
  siteType: "Springs, rivers, lakes with cult significance",
  aura: "mist",
  deity: "velnias",
  significance: {
    en: "Travelers leave rye bread and silver to trade for safe passage.",
    lt: "Keliauninkai palieka ruginę duoną ir sidabrą mainais už saugų praėjimą.",
    lv: "Ceļotāji atstāj rudzu maizi un sudrabu apmaiņā pret drošu ceļu.",
  },
  tribe: { en: "Lithuanians (Dzukians)", lt: "Lietuviai (Dzūkai)", lv: "Lietuvieši (Dzūki)" },
  period: { en: "Folk tradition", lt: "Tautosaka", lv: "Folklora" },
  references: [
    "Jonas Balys: Lietuvių mitologiškos sakmės",
    "Beresnevičius: Lietuvių religija ir mitologija",
  ],
};

export const svendubresStoneMeta: LocationMeta = {
  id: "svendubres-stone",
  name: {
    en: "Švendubrė Devil's Stone",
    lt: "Švendubrės akmuo",
    lv: "Švendubres Velnakmens",
  },
  coordinates: [53.985265, 23.928997],
  region: "Lithuania",
  description: {
    en: "A geologic and mythological monument in the Raigardas valley north of Švendubrė, also known as Velnio akmuo, with cup-marks dated to the Bronze and Early Iron Age.",
    lt: "Geologinis ir mitologinis paminklas Raigardo slėnyje į šiaurę nuo Švendubrės, dar vadinamas Velnio akmeniu, su bronzos ir ankstyvojo geležies amžiaus duobutėmis.",
    lv: "Ģeoloģisks un mitoloģisks piemineklis Raigardas ielejā uz ziemeļiem no Švendubres, pazīstams arī kā Velnakmens, ar bedrītēm, kas datētas bronzas un agrā dzelzs laikmetā.",
  },
  siteType: "Ritual stones",
  aura: "moss",
  deity: "velnias",
  significance: {
    en: "Its legends tell of Velnias dropping the stone while trying to dam the Nemunas, while archaeologists classify it among cup-marked ritual stones and sacred boulders.",
    lt: "Padavimai pasakoja, kad Velnias numetė šį akmenį mėgindamas užtvenkti Nemuną, o archeologai jį priskiria dubenuotiesiems apeiginiams akmenims ir šventiems rieduliams.",
    lv: "Teikas stāsta, ka Velns nometis šo akmeni, mēģinot aizsprostot Nemunu, savukārt arheologi to pieskaita bedrīšu rituālajiem akmeņiem un svētajiem laukakmeņiem.",
  },
  tribe: { en: "Dzūkians", lt: "Dzūkai", lv: "Dzūki" },
  period: { en: "Bronze to Early Iron Age / later folklore", lt: "Bronzos ir ankstyvojo geležies amžiaus / vėlesnė tautosaka", lv: "Bronzas līdz agrā dzelzs laikmeta / vēlākā folklora" },
  references: [
    "VLE: Švendubrės akmuo (https://www.vle.lt/straipsnis/svendubres-akmuo/)",
    "Tarasenka, Petras: Lietuvos archeologijos medžiaga (1928)",
    "Vaitkevičius, Vykintas: Žvalgomoji ekspedicija Raigardo slėnyje (1998-1999; cited by VLE)",
    "Vincas Krėvė-Mickevičius: Padavimai apie Raigrodo miestą (Tauta ir žodis, 1923)",
    "Vykintas Vaitkevičius: Šventa Dubrė – Raigardas (Būdas, 2022)",
    "KVR: Švendubrės akmuo su dubenėliais / Velnio akmuo (Unique Code: 13037)"
  ],
};

export const nidaDunesMeta: LocationMeta = {
  id: "nida-dunes",
  name: {
    en: "Nida and the Curonian Spit Dunes",
    lt: "Nida ir Kuršių nerijos kopos",
    lv: "Nida un Kuršu kāpas",
  },
  coordinates: [55.3, 20.99],
  region: "Lithuania",
  description: {
    en: "Wandering dunes that once buried old Nida, and a fishermen's village cemetery with wooden krikštai grave markers.",
    lt: "Keliaujančios kopos, kadaise užpusčiusios senąją Nidą, ir žvejų kaimo kapinės su mediniais krikštais.",
    lv: "Ceļojošās kāpas, kas reiz apbēra veco Nidu, un zvejnieku ciema kapsēta ar koka kapu zīmēm – krikštiem.",
  },
  siteType: "Burial/cremation sites",
  aura: "amber",
  deity: "",
  significance: {
    en: "The village was forced to move by drifting sand in 1673–76 and about 1732; folk legends tell of giants such as Neringa who could reshape the land.",
    lt: "Slenkantis smėlis privertė kaimą keltis 1673–1676 m. ir apie 1732 m.; padavimai pasakoja apie milžinus, tokius kaip Neringa, galėjusius keisti žemės paviršių.",
    lv: "Ceļojošās smiltis piespieda ciemu pārcelties 1673.–1676. gadā un ap 1732. gadu; teikas stāsta par milžiem, tādiem kā Neringa, kuri spēja pārveidot zemi.",
  },
  tribe: {
    en: "Curonian Spit people (kuršininkai)",
    lt: "Kuršininkai",
    lv: "Kuršu kāpu iedzīvotāji (kuršinieki)",
  },
  period: {
    en: "First mentioned in 1437; later folk tradition",
    lt: "Pirmą kartą paminėta 1437 m.; vėlesnė tautosaka",
    lv: "Pirmoreiz minēta 1437. gadā; vēlākā folklora",
  },
  references: [
    "Visuotinė lietuvių enciklopedija: Kuršių nerija (https://www.vle.lt/straipsnis/kursiu-nerija/)",
    "Visuotinė lietuvių enciklopedija: Nida (https://www.vle.lt/straipsnis/nida/)",
    "Visuotinė lietuvių enciklopedija: milžinai (https://www.vle.lt/straipsnis/milzinai/)",
    "Visuotinė lietuvių enciklopedija: krikštai (https://www.vle.lt/straipsnis/krikstai/)",
  ],
};

export const valatkoniuDevilStoneMeta: LocationMeta = {
  id: "valatkoniu-devil-stone",
  name: {
    en: "Valatkoniai Devil's Stone",
    lt: "Valatkonių Velnio akmuo",
    lv: "Valatkoņu Velnakmens",
  },
  coordinates: [55.612956, 23.774384],
  region: "Lithuania",
  description: {
    en: "A split glacial boulder in the eastern part of Baisogala forest, identified by VLE as Velnio akmuo or Valatkonių akmuo and protected as both cultural and geological heritage.",
    lt: "Skilęs ledyninis riedulys rytinėje Baisogalos miško dalyje, VLE įvardijamas kaip Velnio akmuo arba Valatkonių akmuo ir saugomas kaip kultūros bei geologijos paveldas.",
    lv: "Sašķelts ledāja laukakmens Baisogalas meža austrumu daļā, ko VLE dēvē par Velnio akmeni jeb Valatkoņu akmeni un kas tiek aizsargāts kā kultūras un ģeoloģijas mantojums.",
  },
  siteType: "Legendary creation sites",
  aura: "moss",
  deity: "velnias",
  significance: {
    en: "One legend says the devil dropped it when a rooster crowed before he could destroy Baisogala church; another turns it into a disputed boundary stone moved with infernal help.",
    lt: "Vienos padavimas sako, kad velnias jį numetė pragydus gaidžiui dar nespėjęs sugriauti Baisogalos bažnyčios; kitas pasakojimas paverčia jį ginčytinu riboženkliu, perstumtu su velnio pagalba.",
    lv: "Viena teika vēsta, ka velns to nometis, kad iedziedājies gailis, pirms viņš paspējis sagraut Baisogalas baznīcu; cita padara to par strīdīgu robežakmeni, kas pārbīdīts ar velna palīdzību.",
  },
  tribe: { en: "Lithuanians", lt: "Lietuviai", lv: "Lietuvieši" },
  period: { en: "Folk tradition / first scholarly description 1989", lt: "Tautosaka / pirmasis mokslinis aprašas 1989 m.", lv: "Folklora / pirmais zinātniskais apraksts 1989. gadā" },
  references: [
    "VLE: Velnio akmuo (https://www.vle.lt/straipsnis/velnio-akmuo/)",
    "Linčius, A. (1989; first description cited by VLE)"
  ],
};

export const dzukijaMeadowMeta: LocationMeta = {
  id: "dzukija-meadow",
  name: {
    en: "Dzūkian Tree Beekeeping (Musteika)",
    lt: "Dzūkų drevinė bitininkystė (Musteika)",
    lv: "Dzūku dores biškopība (Musteika)",
  },
  coordinates: [53.956, 24.365],
  region: "Lithuania",
  description: {
    en: "The pine forests of Dzūkija around Musteika, where the tradition of keeping bees in hollow trees survives.",
    lt: "Dzūkijos pušynai apie Musteiką, kur išliko drevinės bitininkystės tradicija.",
    lv: "Dzūkijas priežu meži ap Musteiku, kur saglabājusies bišu turēšanas tradīcija koku dobumos.",
  },
  siteType: "Settlement sites",
  aura: "moss",
  deity: "austeja",
  significance: {
    en: "An ancient forest craft, revived with a hollow-tree apiary at Musteika in 2006 and listed in the Lithuanian inventory of intangible cultural heritage.",
    lt: "Senas miško verslas, atgaivintas 2006 m. Musteikoje įkurtu dreviniu bitynu ir įtrauktas į Lietuvos nematerialaus kultūros paveldo vertybių sąvadą.",
    lv: "Sena meža nodarbe, atjaunota ar 2006. gadā Musteikā ierīkoto dravu koku dobumos un iekļauta Lietuvas nemateriālā kultūras mantojuma sarakstā.",
  },
  tribe: { en: "Lithuanians (Dzukians)", lt: "Lietuviai (Dzūkai)", lv: "Lietuvieši (Dzūki)" },
  period: {
    en: "Peak in the 16th–17th centuries; living tradition",
    lt: "Klestėjimas XVI–XVII a.; gyva tradicija",
    lv: "Uzplaukums 16.–17. gadsimtā; dzīva tradīcija",
  },
  references: [
    "Visuotinė lietuvių enciklopedija: Lietuvos bitininkystė (https://www.vle.lt/straipsnis/lietuvos-bitininkyste/)",
    "Visuotinė lietuvių enciklopedija: Musteika (https://www.vle.lt/straipsnis/musteika/)",
    "Lietuvos nacionalinis kultūros centras: Lietuvos nematerialaus kultūros paveldo vertybių sąvadas. 2019 m. (2020)",
    "Jan Łasicki: De diis Samagitarum (1615)",
  ],
};

export const latgaleHiveMeta: LocationMeta = {
  id: "latgale-hive",
  name: {
    en: "Hollow Bee Trees (Dores)",
    lt: "Bičių drevės (dorės)",
    lv: "Dores koki",
  },
  coordinates: [56.3, 27.0],
  region: "Latvia",
  description: {
    en: "Old pines, lindens and oaks with bee hollows, the beginnings of beekeeping in the Latvian lands.",
    lt: "Senos pušys, liepos ir ąžuolai su bičių drevėmis – bitininkystės pradžia latvių žemėse.",
    lv: "Vecas priedes, liepas un ozoli ar bišu dorēm – biškopības pirmsākumi latviešu zemēs.",
  },
  siteType: "\"World tree\" analog sites",
  aura: "amber",
  deity: "",
  significance: {
    en: "Forest bee trees bore possible ownership marks and belong to a beekeeping tradition at least a thousand years old.",
    lt: "Miško drevės turėjo, manoma, nuosavybės ženklus ir priklauso bent tūkstantį metų siekiančiai bitininkystės tradicijai.",
    lv: "Meža dores kokos mēdza iegriezt iespējamas īpašuma zīmes; tās pieder vismaz tūkstoš gadus senai biškopības tradīcijai.",
  },
  tribe: {
    en: "Latvians",
    lt: "Latviai",
    lv: "Latvieši",
  },
  period: {
    en: "At least a thousand years of tradition",
    lt: "Bent tūkstančio metų tradicija",
    lv: "Vismaz tūkstoš gadus sena tradīcija",
  },
  references: [
    "LSM: Saglabā liecības par dravniecības pirmsākumiem — senos dores kokus (2024) (https://www.lsm.lv/raksts/dzive--stils/vide-un-dzivnieki/08.11.2024-saglaba-liecibas-par-dravniecibas-pirmsakumiem-senos-dores-kokus.a575737/)",
  ],
};

export const aukstaiciaiLakeMeta: LocationMeta = {
  id: "aukstaiciai-lake",
  name: {
    en: "Lake Moon Ladder",
    lt: "Ežero Mėnulio Kopėčios",
    lv: "Ezera Mēness Kāpnes",
  },
  coordinates: [55.4, 25.0],
  region: "Lithuania",
  description: {
    en: "Still water that mirrors silver paths when the moon is young.",
    lt: "Ramus vanduo, atspindintis sidabrinius takus, kai mėnulis jaunas.",
    lv: "Kluss ūdens, kas atspoguļo sudraba takas, kad mēness ir jauns.",
  },
  siteType: "Springs, rivers, lakes with cult significance",
  aura: "mist",
  deity: "menulis",
  significance: {
    en: "Fisherfolk wait for the ladder reflection before casting nets.",
    lt: "Žvejai laukia kopėčių atspindžio prieš mesdami tinklus.",
    lv: "Zvejnieki gaida kāpņu atspulgu, pirms met tīklus.",
  },
  tribe: { en: "Lithuanians", lt: "Lietuviai", lv: "Lietuvieši" },
  period: { en: "Medieval / Folk", lt: "Viduramžiai / Tautosaka", lv: "Viduslaiki / Folklora" },
  references: [
    "Jan Łasicki: De diis Samagitarum (1615)",
    "Visuotinė lietuvių enciklopedija: mėnulio kultas (https://www.vle.lt/straipsnis/menulio-kultas/)",
  ],
};

export const ventspilsShoreMeta: LocationMeta = {
  id: "ventspils-shore",
  name: {
    en: "Ventspils Shore",
    lt: "Ventspilio pakrantė",
    lv: "Ventspils krasts",
  },
  coordinates: [57.39, 21.56],
  region: "Latvia",
  description: {
    en: "The mouth of the Venta on the Curonian coast, a harbour town that grew around a Livonian Order castle.",
    lt: "Ventos žiotys Kuršo pajūryje – uostamiestis, išaugęs aplink Livonijos ordino pilį.",
    lv: "Ventas grīva Kurzemes piekrastē – ostas pilsēta, kas izaugusi ap Livonijas ordeņa pili.",
  },
  siteType: "Settlement sites",
  aura: "amber",
  deity: "menulis",
  significance: {
    en: "Old Curonian land and later a Hanseatic port; linked here thematically with Mēness, the Moon of Latvian mythology, with no attested local Moon cult.",
    lt: "Senoji kuršių žemė, vėliau Hanzos uostas; čia teminiu ryšiu siejama su latvių mitologijos Mėnuliu (Mēness), nors vietinis Mėnulio kultas nepaliudytas.",
    lv: "Sena kuršu zeme, vēlāk Hanzas osta; šeit tematiski saistīta ar latviešu mitoloģijas Mēnesi, lai gan vietējs Mēness kults nav apliecināts.",
  },
  tribe: { en: "Curonians / Latvians", lt: "Kuršiai / Latviai", lv: "Kurši / Latvieši" },
  period: {
    en: "Order castle first mentioned in 1290; town rights by 1378",
    lt: "Ordino pilis pirmą kartą paminėta 1290 m.; miesto teisės – iki 1378 m.",
    lv: "Ordeņa pils pirmoreiz minēta 1290. gadā; pilsētas tiesības – līdz 1378. gadam",
  },
  references: [
    "Nacionālā enciklopēdija: Ventspils (https://enciklopedija.lv/skirklis/172450-Ventspils)",
    "Nacionālā enciklopēdija: latviešu mitoloģija (https://enciklopedija.lv/skirklis/242766)",
    "Nacionālā enciklopēdija: kurši (https://enciklopedija.lv/skirklis/166403)",
  ],
};

export const rigaSpiresMeta: LocationMeta = {
  id: "riga-spires",
  name: {
    en: "Riga Spire Line",
    lt: "Rygos Smailių Linija",
    lv: "Rīgas Torņu Līnija",
  },
  coordinates: [56.95, 24.11],
  region: "Latvia",
  description: {
    en: "Church spires and old bell towers mapped to trace sky order.",
    lt: "Bažnyčių smailės ir seni varpinių bokštai, žymėti dangaus tvarkai atsekti.",
    lv: "Baznīcu smailes un veci zvanu torņi, kartēti debess kārtības izsekošanai.",
  },
  siteType: "Mythic hills / burial mounds",
  aura: "amber",
  deity: "dievas",
  significance: {
    en: "Bells ring once at midnight to remind sleepers of the high god's distance and care.",
    lt: "Varpai suskamba kartą vidurnaktį, primindami miegantiems apie aukščiausiojo dievo tolumą ir rūpestį.",
    lv: "Zvani ieskan reizi pusnaktī, atgādinot guļošajiem par augstā dieva tālumu un gādību.",
  },
  tribe: { en: "All Baltic Tribes", lt: "Visos baltų gentys", lv: "Visas baltu ciltis" },
  period: { en: "Early Modern / Syncretic", lt: "Anstyvųjų naujųjų laikų / Sinkretiška", lv: "Agrie modernie laiki / Sinkrētisks" },
  references: [
    "Maciej Stryjkowski: Chronicle",
    "Algirdas Julius Greimas: Of Gods and Men",
  ],
};

export const zemaitijaSkyMeta: LocationMeta = {
  id: "zemaitija-sky",
  name: {
    en: "Žemaitija Star Field",
    lt: "Žemaitijos Žvaigždžių Laukas",
    lv: "Žemaitijas Zvaigžņu Lauks",
  },
  coordinates: [55.57, 22.35],
  region: "Lithuania",
  description: {
    en: "A clearing where star charts are pinned to pine trunks.",
    lt: "Aikštelė, kur žvaigždžių žemėlapiai prismeigiami prie pušų kamienų.",
    lv: "Klajums, kur zvaigžņu kartes piespraustas pie priežu stumbriem.",
  },
  siteType: "Seasonal festival locations",
  aura: "moss",
  deity: "dievas",
  significance: {
    en: "Night vigils trace constellations while reciting ancestral lines.",
    lt: "Naktiniai budėjimai seka žvaigždynus, kartojant protėvių linijas.",
    lv: "Nakts sardzes izseko zvaigznājus, skaitot senču līnijas.",
  },
  tribe: { en: "Lithuanians / Samogitians", lt: "Lietuviai / Žemaičiai", lv: "Lietuvieši / Žemaiši" },
  period: { en: "Pre-Christian / Folk", lt: "Ikikrikščioniška / Tautosaka", lv: "Pirmskristīgā / Folklora" },
  references: [
    "Vėlius: Senovės baltų pasaulėžiūra",
    "Dundulienė: Pagonybė Lietuvoje",
  ],
};

export const kaunasHearthMeta: LocationMeta = {
  id: "kaunas-hearth",
  name: {
    en: "Kaunas Hearth Archive",
    lt: "Kauno Židinio Archyvas",
    lv: "Kauņas Pavarda Arhīvs",
  },
  coordinates: [54.9, 23.9],
  region: "Lithuania",
  description: {
    en: "An old brick kiln where communal embers are kept during storms.",
    lt: "Sena plytų krosnis, kur bendruomeninės žarijos saugomos audrų metu.",
    lv: "Veca ķieģeļu ceplis, kur kopīgās ogles tiek glabātas vētru laikā.",
  },
  siteType: "Hearth cult zones",
  aura: "amber",
  deity: "gabija",
  significance: {
    en: "Families relight stoves from the shared flame after lightning nights.",
    lt: "Šeimos iš naujo uždega krosnis nuo bendros liepsnos po žaibų naktų.",
    lv: "Ģimenes no jauna iekurina krāsnis no kopīgās liesmas pēc zibens naktīm.",
  },
  tribe: { en: "Lithuanians", lt: "Lietuviai", lv: "Lietuvieši" },
  period: { en: "Medieval / Folk", lt: "Viduramžiai / Tautosaka", lv: "Viduslaiki / Folklora" },
  references: [
    "Stryjkowski: Chronicle",
    "VLE: Gabija",
  ],
};

export const madonaEmberMeta: LocationMeta = {
  id: "madona-ember",
  name: {
    en: "Madona Ember Seat",
    lt: "Madonos Žarijos Sostas",
    lv: "Madonas Ogļu Sēdeklis",
  },
  coordinates: [56.86, 26.22],
  region: "Latvia",
  description: {
    en: "A stone bench blackened by generations of midnight vigils.",
    lt: "Akmeninis suolas, pajuodintas kartų nakties budėjimų.",
    lv: "Akmens sols, ko melnējušas paaudžu pusnakts sardzes.",
  },
  siteType: "Hearth cult zones",
  aura: "moss",
  deity: "gabija",
  significance: {
    en: "Travelers rest here to warm hands and leave bread for safe homes.",
    lt: "Keliauninkai čia ilsisi, sušildydami rankas ir palikdami duoną saugiems namams.",
    lv: "Ceļotāji šeit atpūšas, lai sasildītu rokas un atstātu maizi drošām mājām.",
  },
  tribe: { en: "Latvians", lt: "Latviai", lv: "Latvieši" },
  period: { en: "Medieval / Folk", lt: "Viduramžiai / Tautosaka", lv: "Viduslaiki / Folklora" },
  references: [
    "Šmits: Latviešu mitoloģija",
    "Barons: Latvju Dainas",
  ],
};

export const klaipedaDriftMeta: LocationMeta = {
  id: "klaipeda-drift",
  name: {
    en: "Klaipėda Drift Line",
    lt: "Klaipėdos Dreifo Linija",
    lv: "Klaipēdas Dreifēšanas Līnija",
  },
  coordinates: [55.72, 21.12],
  region: "Lithuania",
  description: {
    en: "Coastal stretch where amber often surfaces after gales.",
    lt: "Pajūrio ruožas, kur gintaras dažnai iškyla po audrų.",
    lv: "Piekrastes posms, kur dzintars bieži parādās pēc vētrām.",
  },
  siteType: "Springs, rivers, lakes with cult significance",
  aura: "amber",
  deity: "bangputys",
  significance: {
    en: "Sailors watch sand patterns to read Bangpūtys' double nature for the day.",
    lt: "Jūreiviai stebi smėlio raštus, skaitydami Bangpūčio dvigubą prigimtį tai dienai.",
    lv: "Jūrnieki vēro smilšu rakstus, lai lasītu Bangpūša dubulto dabu tai dienai.",
  },
  tribe: { en: "Curonians / Lithuanians", lt: "Kuršiai / Lietuviai", lv: "Kurši / Lietuvieši" },
  period: { en: "Medieval / Folk", lt: "Viduramžiai / Tautosaka", lv: "Viduslaiki / Folklora" },
  references: [
    "Praetorius: Deliciae Prussicae",
    "VLE: Bangpūtys",
  ],
};

export const kolkaSurgeMeta: LocationMeta = {
  id: "kolka-surge",
  name: {
    en: "Cape Kolka",
    lt: "Kolkos ragas",
    lv: "Kolkasrags",
  },
  coordinates: [57.75, 22.58],
  region: "Latvia",
  description: {
    en: "A sandy cape at the mouth of the Gulf of Riga, said in Livonian-coast legend to be sand dropped by the devil.",
    lt: "Smėlėtas ragas prie Rygos įlankos įėjimo; lyvių pakrantės padavimas sako, kad tai velnio išmestas smėlis.",
    lv: "Smilšains zemesrags pie ieejas Rīgas jūras līcī; lībiešu krasta teika vēsta, ka tās ir velna nomestās smiltis.",
  },
  siteType: "Legendary creation sites",
  aura: "mist",
  deity: "velnias",
  significance: {
    en: "Legend tells that the devil, building a dam to Saaremaa, flung down his load of sand when the cock crowed.",
    lt: "Padavimas pasakoja, kad velnias, pildamas užtvanką į Saremos salą, pragydus gaidžiui numetė smėlio naštą.",
    lv: "Teika stāsta, ka velns, būvēdams dambi uz Sāmsalu, gailim iedziedoties, nometa savu smilšu nastu.",
  },
  tribe: {
    en: "Livonians",
    lt: "Lyviai",
    lv: "Lībieši",
  },
  period: {
    en: "Seaway attested c. 1040; later folk legend",
    lt: "Jūrų kelias paliudytas apie 1040 m.; vėlesnis padavimas",
    lv: "Jūras ceļš apliecināts ap 1040. gadu; vēlāka teika",
  },
  references: [
    "Dženeta Marinska: Jūras piekrastes kultūrainava un tās muzealizācijas iespējas. Kolkasraga piemērs (2015) (https://dom.lndb.lv/data/obj/file/31738411.pdf)",
    "Aīda Rancāne: Mārtiņi, Nacionālā enciklopēdija (https://enciklopedija.lv/skirklis/304329-M%C4%81rti%C5%86i)",
  ],
};

export const samogitiaStandMeta: LocationMeta = {
  id: "samogitia-stand",
  name: {
    en: "Samogitian Sacred Grove",
    lt: "Žemaičių šventoji giria",
    lv: "Žemaišu svētbirzs",
  },
  coordinates: [55.5, 22.0],
  region: "Lithuania",
  description: {
    en: "A stand of old trees representing the sacred forests of Samogitia, where hunting and felling were forbidden.",
    lt: "Senų medžių giraitė, atstovaujanti šventosioms Žemaitijos girioms, kuriose buvo draudžiama medžioti ir kirsti medžius.",
    lv: "Vecu koku audze, kas simbolizē Žemaitijas svētos mežus, kuros bija aizliegts medīt un cirst kokus.",
  },
  siteType: "Sacred groves",
  aura: "moss",
  deity: "medine",
  significance: {
    en: "In sacred forests the holiest spot was usually where the oldest and thickest trees grew, often beside a sacred hill, stone or spring.",
    lt: "Šventose giriose švenčiausia vieta paprastai būdavo ten, kur augo seniausi ir storiausi medžiai, dažnai šalia šventos kalvos, akmens ar šaltinio.",
    lv: "Svētajos mežos vissvētākā vieta parasti bija tur, kur auga vecākie un resnākie koki, bieži blakus svētam pakalnam, akmenim vai avotam.",
  },
  tribe: { en: "Samogitians / Lithuanians", lt: "Žemaičiai / Lietuviai", lv: "Žemaiši / Lietuvieši" },
  period: {
    en: "Sources from c. 1075; baptism of Samogitia in 1413",
    lt: "Šaltiniai nuo apie 1075 m.; Žemaitijos krikštas 1413 m.",
    lv: "Avoti no apm. 1075. gada; Žemaitijas kristīšana 1413. gadā",
  },
  references: [
    "Visuotinė lietuvių enciklopedija: medžių kultas (https://www.vle.lt/straipsnis/medziu-kultas/)",
    "Visuotinė lietuvių enciklopedija: Medeina (https://www.vle.lt/straipsnis/medeina/)",
    "Visuotinė lietuvių enciklopedija: alkas (https://www.vle.lt/straipsnis/alkas/)",
    "Vykintas Vaitkevičius: Senosios Lietuvos šventvietės: Žemaitija (1998)",
  ],
};

export const gaujaCorridorMeta: LocationMeta = {
  id: "gauja-corridor",
  name: {
    en: "Gūtmaņa Cave (Gauja Valley)",
    lt: "Gūtmanio ola (Gaujos slėnis)",
    lv: "Gūtmaņa ala (Gaujas senleja)",
  },
  coordinates: [57.1762, 24.8424],
  region: "Latvia",
  description: {
    en: "The largest cave in the Baltic states, hollowed in the reddish sandstone of the Gauja valley, with a stream flowing from it.",
    lt: "Didžiausias Baltijos šalių urvas, susidaręs rausvame Gaujos slėnio smiltainyje; iš jo išteka upelis.",
    lv: "Lielākā ala Baltijā, izskalota Gaujas senlejas sarkanīgajā smilšakmenī; no tās iztek strauts.",
  },
  siteType: "Sacred springs",
  aura: "amber",
  deity: "",
  significance: {
    en: "A place of worship until the 19th century; its water was held to have healing powers.",
    lt: "Iki XIX a. buvusi garbinimo vieta; jos vandeniui priskirtos gydomosios galios.",
    lv: "Līdz 19. gadsimtam pielūgsmes vieta; alas ūdenim piedēvēja dziedniecisku spēku.",
  },
  tribe: { en: "Latvians", lt: "Latviai", lv: "Latvieši" },
  period: {
    en: "Worship until the 19th century; first mentioned in 1774",
    lt: "Garbinimas iki XIX a.; pirmą kartą paminėta 1774 m.",
    lv: "Pielūgsme līdz 19. gadsimtam; pirmoreiz minēta 1774. gadā",
  },
  references: [
    "Visuotinė lietuvių enciklopedija: Gūtmanio ola (https://www.vle.lt/straipsnis/gutmanio-ola/)",
    "Turaidas muzejrezervāts: Kā īstenība pārvēršas mītā un mīts īstenībā (https://tmr.gov.lv/lv/ka-isteniba-parversas-mita-un-mits-isteniba)",
  ],
};
export const anyksciaiForestMeta: LocationMeta = {
  id: "anyksciai-forest",
  name: {
    en: "Anykščiai Forest",
    lt: "Anykščių šilelis",
    lv: "Anīkšču sils",
  },
  coordinates: [55.51, 25.1],
  region: "Lithuania",
  description: {
    en: "A vast pine and spruce forest in eastern Lithuania, known for its deep spiritual resonance.",
    lt: "Platus pušynas ir eglynas rytų Lietuvoje, žinomas dėl savo gilaus dvasinio skambesio.",
    lv: "Plašs priežu un egļu mežs austrumu Lietuvā, pazīstams ar savu dziļo garīgo rezonansi.",
  },
  siteType: "Sacred groves",
  aura: "moss",
  deity: "medine",
  significance: {
    en: "Sacred sites within the forest were dedicated to Medeina, where hunters sought her permission.",
    lt: "Šventosios miško vietos buvo skirtos Medeinai, kur medžiotojai prašė jos leidimo.",
    lv: "Svētvietas mežā bija veltītas Medeinai, kur mednieki lūdza viņas atļauju.",
  },
  tribe: { en: "Lithuanians", lt: "Lietuviai", lv: "Lietuvieši" },
  period: { en: "13th Century Records", lt: "XIII a. rašytiniai šaltiniai", lv: "13. gadsimta rakstītie avoti" },
  references: [
    "Norbertas Vėlius: Baltų religijos ir mitologijos šaltiniai", "Antanas Baranauskas: Anykščių šilelis",
    "Lietuvos kultūros vertybių registras / VLE: Anykščiai Forest (https://kvr.kultura.lt/)"
  ],
};

export const salantaiBurialMeta: LocationMeta = {
  id: "salantai-burial",
  name: {
    en: "Salantai Burial Mounds",
    lt: "Salantų alkakalnis",
    lv: "Salantas pilskalns",
  },
  coordinates: [56.06, 21.57],
  region: "Lithuania",
  description: {
    en: "Ancient mounds in the Salantai river valley, where the dead were laid to rest.",
    lt: "Senoviniai piliakalniai Salantų upės slėnyje, kur buvo laidojami mirusieji.",
    lv: "Seni pilskalni Salantas upes ielejā, kur tika apglabāti mirušie.",
  },
  siteType: "Mythic hills / burial mounds",
  aura: "mist",
  deity: "giltine",
  significance: {
    en: "A place of transition where rituals for the dying and the dead were performed.",
    lt: "Perėjimo vieta, kur buvo atliekamos apeigos mirštantiesiems ir mirusiems.",
    lv: "Pārejas vieta, kur tika veikti rituāli mirstošajiem un mirušajiem.",
  },
  tribe: { en: "Curonians / Samogitians", lt: "Kuršiai / Žemaičiai", lv: "Kurši / Žemaiši" },
  period: { en: "9th-12th Century", lt: "IX-XII a.", lv: "9.-12. gadsimts" },
  references: [
    "Vėlius: Senovės baltų pasaulėžiūra", "Salantai Regional Park Archive",
    "Lietuvos kultūros vertybių registras / VLE: Salantai Burial Mounds (https://kvr.kultura.lt/)"
  ],
};

export const rundaleFieldsMeta: LocationMeta = {
  id: "rundale-fields",
  name: {
    en: "Rundale Fields",
    lt: "Rundalės laukai",
    lv: "Rundāles lauki",
  },
  coordinates: [56.41, 24.02],
  region: "Latvia",
  description: {
    en: "The fertile plains of Zemgale, where the dragon-spirit Pūķis is said to carry fire across the sky.",
    lt: "Derlingos Žiemgalos lygumos, kur drakonas-dvasia Pūķis neša ugnį per dangų.",
    lv: "Auglīgie Zemgales līdzenumi, kur pūķis-gars Pūķis nes uguni pāri debesīm.",
  },
  siteType: "Seasonal festival locations",
  aura: "amber",
  deity: "aitvaras",
  significance: {
    en: "Rituals involving the 'feeding' of Pūķis were common here to secure household abundance.",
    lt: "Čia buvo įprastos Pūkio „maitinimo“ apeigos, siekiant užtikrinti namų gausą.",
    lv: "Rituāli, kas saistīti ar Pūķa 'barošanu', šeit bija izplatīti, lai nodrošinātu mājas pārticību.",
  },
  tribe: { en: "Semigallians", lt: "Žiemgaliai", lv: "Zemgaļi" },
  period: { en: "18th-19th Century Folklore", lt: "XVIII-XIX a. tautosaka", lv: "18.-19. gadsimta folklora" },
  references: [
    "Pēteris Šmits: Latviešu mitoloģija", "Latvijas Nacionālā enciklopēdija",
    "Latvijas Nacionālā enciklopēdija / Pilskalni: Rundale Fields (https://enciklopedija.lv/skirklis/Rundale%20Fields)"
  ],
};

export const turaidaSpringsMeta: LocationMeta = {
  id: "turaida-springs",
  name: {
    en: "Turaida Spring (Gūtmaņa Cave)",
    lt: "Turaidos šaltinis (Gūtmanio ola)",
    lv: "Turaidas avots (Gūtmaņa ala)",
  },
  coordinates: [57.1762, 24.8424],
  region: "Latvia",
  description: {
    en: "The spring water of Gūtmaņa Cave, a sandstone cave in the Gauja valley near Turaida.",
    lt: "Gūtmanio olos – smiltainio urvo Gaujos slėnyje prie Turaidos – šaltinio vanduo.",
    lv: "Gūtmaņa alas – smilšakmens alas Gaujas senlejā pie Turaidas – avota ūdens.",
  },
  siteType: "Sacred springs",
  aura: "moss",
  deity: "",
  significance: {
    en: "A place of worship until the 19th century with water held to heal, and the setting of the legend of the Rose of Turaida.",
    lt: "Iki XIX a. garbinimo vieta, kurios vanduo laikytas gydomuoju, ir padavimo apie Turaidos rožę veiksmo vieta.",
    lv: "Līdz 19. gadsimtam pielūgsmes vieta ar par dziedniecisku uzskatītu ūdeni un teikas par Turaidas Rozi norises vieta.",
  },
  tribe: {
    en: "Latvians",
    lt: "Latviai",
    lv: "Latvieši",
  },
  period: {
    en: "Worship until the 19th century; legend set around 1620",
    lt: "Garbinimas iki XIX a.; padavimo veiksmas apie 1620 m.",
    lv: "Pielūgsme līdz 19. gadsimtam; teikas notikumi ap 1620. gadu",
  },
  references: [
    "Visuotinė lietuvių enciklopedija: Gūtmanio ola (https://www.vle.lt/straipsnis/gutmanio-ola/)",
    "Turaidas muzejrezervāts: Kā īstenība pārvēršas mītā un mīts īstenībā (https://tmr.gov.lv/lv/ka-isteniba-parversas-mita-un-mits-isteniba)",
  ],
};

export const palangaAmberMeta: LocationMeta = {
  id: "palanga-amber",
  name: {
    en: "Palanga Amber Coast",
    lt: "Palangos gintaro krantas",
    lv: "Palangas dzintara krasts",
  },
  coordinates: [55.91, 21.06],
  region: "Lithuania",
  description: {
    en: "The white sands of Palanga, where golden amber shards are washed ashore after storms.",
    lt: "Baltas Palangos smėlis, kur po audrų į krantą išplaunamos auksinės gintaro šukės.",
    lv: "Palangas baltās smiltis, kur pēc vētrām krastā tiek izskalotas zelta dzintara lauskas.",
  },
  siteType: "Seasonal festival locations",
  aura: "amber",
  deity: "saule",
  significance: {
    en: "The site of the legendary amber palace of Jūratė, destroyed by Perkūnas.",
    lt: "Legendinių Jūratės gintaro rūmų, kuriuos sugriovė Perkūnas, vieta.",
    lv: "Leģendārās Jūrates dzintara pils vieta, kuru sagrāva Pērkons.",
  },
  tribe: { en: "Curonians / Lithuanians", lt: "Kuršiai / Lietuviai", lv: "Kurši / Lietuvieši" },
  period: { en: "19th Century Folklore", lt: "XIX a. tautosaka", lv: "19. gadsimta folklora" },
  references: [
    "Jonas Basanavičius: Lietuviškos pasakos", "VLE: Jūratė ir Kastytis",
    "Lietuvos kultūros vertybių registras / VLE: Palanga Amber Coast (https://kvr.kultura.lt/)"
  ],
};

export const sventojiOaksMeta: LocationMeta = {
  id: "sventoji-oaks",
  name: {
    en: "Šventoji Oak Sanctuary",
    lt: "Šventosios ąžuolynas",
    lv: "Sventājas ozolu svētvieta",
  },
  coordinates: [56.03, 21.08],
  region: "Lithuania",
  description: {
    en: "A grove of colossal oaks near the Šventoji river, where the eternal fire was kept.",
    lt: "Milžiniškų ąžuolų giraitė prie Šventosios upės, kur buvo saugoma amžinoji ugnis.",
    lv: "Milzīgu ozolu birzs pie Sventājas upes, kur tika glabāta mūžīgā uguns.",
  },
  siteType: "\"World tree\" analog sites",
  aura: "mist",
  deity: "perkunas",
  significance: {
    en: "The principal site for the cult of Perkūnas in the northern coastal region.",
    lt: "Pagrindinė Perkūno kulto vieta šiauriniame pajūrio regione.",
    lv: "Galvenā Pērkona kulta vieta ziemeļu piekrastes reģionā.",
  },
  tribe: { en: "Curonians", lt: "Kuršiai", lv: "Kurši" },
  period: { en: "14th-16th Century", lt: "XIV-XVI a.", lv: "14.-16. gadsimts" },
  references: [
    "Jan Łasicki: De Diis Samagitarum", "Simon Grunau: Preussische Chronik",
    "Lietuvos kultūros vertybių registras / VLE: Šventoji Oak Sanctuary (https://kvr.kultura.lt/)"
  ],
};

export const sventaragisValleyMeta: LocationMeta = {
  id: "sventaragis-valley",
  name: {
    en: "Šventaragis Valley",
    lt: "Šventaragio slėnis",
    lv: "Šventaraga ieleja",
  },
  coordinates: [54.686, 25.288],
  region: "Lithuania",
  description: {
    en: "The valley at the confluence of the Neris and Vilnia where, according to legend, Lithuanian dukes and leading nobles were cremated.",
    lt: "Slėnis Neries ir Vilnios santakoje, kur, pasak legendos, buvo deginami Lietuvos kunigaikščiai ir kilmingieji.",
    lv: "Ieleja Neres un Viļņas satekā, kur saskaņā ar teiku kremēja Lietuvas kņazus un dižciltīgos.",
  },
  siteType: "Burial/cremation sites",
  aura: "amber",
  deity: "perkunas",
  significance: {
    en: "A legendary ruler's cremation place recorded in 16th-century chronicles, where tradition also places a shrine of Perkūnas with an eternal fire.",
    lt: "XVI a. kronikose aprašyta legendinė valdovų deginimo vieta, kurioje tradicija mini ir Perkūno šventovę su amžinąja ugnimi.",
    lv: "16. gadsimta hronikās aprakstīta leģendāra valdnieku kremācijas vieta, kur tradīcija novieto arī Pērkona svētnīcu ar mūžīgo uguni.",
  },
  tribe: { en: "Lithuanians", lt: "Lietuviai", lv: "Lietuvieši" },
  period: {
    en: "16th-century chronicles (legend)",
    lt: "XVI a. kronikos (legenda)",
    lv: "16. gadsimta hronikas (teika)",
  },
  references: [
    "Visuotinė lietuvių enciklopedija: Šventaragis (https://www.vle.lt/straipsnis/sventaragis/)",
    "Perkūnui skirti ritualai ir šventovė (https://www4260.vu.lt/uploads/images/2013/Tautosakos%20darbai/PerkunuiSkirtiRitualaiIrSventove.pdf)",
    "Vytautas Urbanavičius: Vilniaus Perkūno šventovės klausimu. Iš baltų kultūros istorijos (2000) (https://lituanistika.lt/content/58482)",
    "Chronicle of Bychowiec (c. 1530)",
    "Maciej Stryjkowski: Kronika Polska, Litewska, Żmódzka (1582)",
  ],
};

export const rambynasHillMeta: LocationMeta = {
  id: "rambynas-hill",
  name: {
    en: "Rambynas Hill",
    lt: "Rambyno kalnas",
    lv: "Rambīna kalns",
  },
  coordinates: [55.0845, 21.9056],
  region: "Lithuania",
  description: {
    en: "A sacred hill in Pagėgiai municipality overlooking the Nemunas River, historically crowned with a massive sacrificial stone until its destruction in 1811.",
    lt: "Šventa kalva Pagėgių savivaldybėje prie Nemuno, kadaise vainikuota milžinišku aukuro akmeniu.",
    lv: "Svētais kalns Nemunas krastā, kuru kādreiz vainagoja milzīgs upurakmens.",
  },
  siteType: "Mythic hills / burial mounds",
  aura: "moss",
  deity: "perkunas",
  significance: {
    en: "Recorded by Matthäus Praetorius as the supreme sacred hill of the Scalvians and Lithuanians for harvest offerings to Perkūnas and Laimė.",
    lt: "M. Pretorijaus paminėtas kaip skalvių ir lietuvių šventakalnis Perkūno ir Laimės aukoms.",
    lv: "M. Pretorija pieminēts kā skalvju un lietuviešu svētkalns upuriem Pērkonam un Laimai.",
  },
  tribe: { en: "Scalvians, Lithuanians", lt: "Skalviai, lietuviai", lv: "Skalvji, lietuvieši" },
  period: { en: "14th-17th Century Records", lt: "XIV-XVII a. šaltiniai", lv: "14.-17. gadsimta avoti" },
  references: [
    "Matthäus Praetorius: Deliciae Prussicae (c. 1690)", "Visuotinė lietuvių enciklopedija: Rambynas (vle.lt)",
    "Lietuvos kultūros vertybių registras / VLE: Rambynas Hill (https://kvr.kultura.lt/)"
  ],
};

export const biruteHillMeta: LocationMeta = {
  id: "birute-hill",
  name: {
    en: "Birutė's Hill",
    lt: "Birutės kalnas",
    lv: "Birutes kalns",
  },
  coordinates: [55.9061, 21.0539],
  region: "Lithuania",
  description: {
    en: "A high coastal dune and ancient pagan sanctuary in Palanga where Grand Duchess Birutė was buried, according to 16th-century Lithuanian chronicles.",
    lt: "Aukšta pajūrio kopa ir pagonystės alka Palangoje, kur pagal XVI a. metraščius palaidota kunigaikštienė Birutė.",
    lv: "Augsta piekrastes kāpa un sena svētvieta Palangā, kur apglabāta dižkunigaitiene Birute.",
  },
  siteType: "Hearth cult zones",
  aura: "amber",
  deity: "gabija",
  significance: {
    en: "Excavations revealed an 11th–14th century pagan observatory post arrangement and hearth structure.",
    lt: "Archoeloginiai kasinėjimai atskleidė XI–XIV a. palydovinę alko krosnį ir stulpų stebyklą.",
    lv: "Arheoloģiskajos izrakumos atklāta 11.–14. gadsimta svētvietas mūra krāsns un stabu observatorija.",
  },
  tribe: { en: "Curonians, Lithuanians", lt: "Kuršiai, lietuviai", lv: "Kurši, lietuvieši" },
  period: { en: "11th-14th Century Sanctuary", lt: "XI-XIV a. alka", lv: "11.-14. gadsimta svētvieta" },
  references: [
    "Chronicle of Bychowiec (c. 1530)", "Vladas Žulkus: Palangos viduramžių gyvenvietės ir alka (1997)", "Visuotinė lietuvių enciklopedija: Birutės kalnas (vle.lt)",
    "Lietuvos kultūros vertybių registras / VLE: Birutė's Hill (https://kvr.kultura.lt/)"
  ],
};

export const lopaiciaiComplexMeta: LocationMeta = {
  id: "lopaiciai-complex",
  name: {
    en: "Lopaičiai Temple Complex",
    lt: "Lopaičių alkakalnis",
    lv: "Lopaiču svētvieta",
  },
  coordinates: [55.746, 22.186],
  region: "Lithuania",
  description: {
    en: "A multi-layered pagan sanctuary in Samogitia featuring a hillfort, dolmen-like stone arrangement, and a spring.",
    lt: "Daugiasluoksnė pagonybės šventvietė Žemaitijoje su alkakalniu, dolmeniniu akmeniu ir šaltiniu.",
    lv: "Daudzslāņu svētvieta Žemaitijā ar pilskalnu, dolmenam līdzīgu akmeni un avotu.",
  },
  siteType: "Mythic hills / burial mounds",
  aura: "moss",
  deity: "zemyna",
  significance: {
    en: "One of Samogitia's most prominent preserved sacred sites, associated with ancient earth and water rites.",
    lt: "Viena ryškiausių Žemaitijoje išlikusių šventviečių, susijusi su senovinėmis žemės ir vandens apeigomis.",
    lv: "Viena no ievērojamākajām saglabātajām Žemaitijas svētvietām.",
  },
  tribe: { en: "Samogitians", lt: "Žemaičiai", lv: "Žemaiši" },
  period: { en: "1st Millennium AD - Middle Ages", lt: "I tūkstantmetis - Viduramžiai", lv: "1. tūkstošgade - Viduslaiki" },
  references: [
    "Vykintas Vaitkevičius: Senosios Lietuvos šventvietės (1998)", "Visuotinė lietuvių enciklopedija: Lopaičių piliakalnis (vle.lt)",
    "Lietuvos kultūros vertybių registras / VLE: Lopaičiai Temple Complex (https://kvr.kultura.lt/)"
  ],
};

export const hillOfCrossesMeta: LocationMeta = {
  id: "hill-of-crosses",
  name: {
    en: "Hill of Crosses",
    lt: "Kryžių kalnas",
    lv: "Krustu kalns",
  },
  coordinates: [56.0153, 23.4167],
  region: "Lithuania",
  description: {
    en: "The historic Jurgaičiai (Domantai) hillfort near Šiauliai, repurposed since the 1831 uprising into a global site of spiritual resistance.",
    lt: "Istorinis Jurgaičių piliakalnis netoli Šiaulių, po 1831 m. sukilimo tapęs dvasinio pasipriešinimo kryžių kalnu.",
    lv: "Vēsturiskais Jurgaiču pilskalns pie Šauļiem, kas pēc 1831. gada sacelšanās kļuvis par dvasīgās pretestības vietu.",
  },
  siteType: "Mythic hills / burial mounds",
  aura: "mist",
  deity: "dievas",
  significance: {
    en: "Built on an Iron Age hillfort, blending ancient sacred mound reverence with centuries of devotional offerings.",
    lt: "Iškilo ant geležies amžiaus piliakalnio, sujungdamas senąją kalvos šventumo tradiciją su amžių aukomis.",
    lv: "Pacēlies uz dzelzs laikmeta pilskalna, apvienojot senā kalna svētumu ar gadsimtu upuriem.",
  },
  tribe: { en: "Lithuanians", lt: "Lietuviai", lv: "Lietuvieši" },
  period: { en: "14th Century Origin", lt: "XIV a. ištakos", lv: "14. gadsimta izcelsme" },
  references: [
    "VLE: Kryžių kalnas", "UNESCO: Cross-craftsmanship and its symbolism",
    "Lietuvos kultūros vertybių registras / VLE: Hill of Crosses (https://kvr.kultura.lt/)"
  ],
};

export const verkiaiGroveMeta: LocationMeta = {
  id: "verkiai-grove",
  name: {
    en: "Verkiai Sacred Grove",
    lt: "Verkių giria",
    lv: "Verķu birzs",
  },
  coordinates: [54.75, 25.29],
  region: "Lithuania",
  description: {
    en: "A lush forest on the bank of the Neris river in Vilnius, once home to a major pagan temple.",
    lt: "Tanki giria Neries pakrantėje Vilniuje, kurioje kadaise stovėjo svarbi pagoniška šventykla.",
    lv: "Bieza birzs Neris krastā Viļņā, kur kādreiz atradās nozīmīgs pagānu templis.",
  },
  siteType: "Sacred groves",
  aura: "moss",
  deity: "perkunas",
  significance: {
    en: "The legendary site of the high priest Lizdeika's discovery and the eternal flame of ancient Vilnius.",
    lt: "Legendinė vyriausiojo vaidilos Lizdeikos radimo vieta ir senojo Vilniaus amžinosios ugnies aukuras.",
    lv: "Leģendārā augstā priestera Lizdeikas atrašanas vieta un senās Viļņas mūžīgās uguns altāris.",
  },
  tribe: { en: "Lithuanians", lt: "Lietuviai", lv: "Lietuvieši" },
  period: { en: "14th Century Records", lt: "XIV a. rašytiniai šaltiniai", lv: "14. gadsimta rakstītie avoti" },
  references: [
    "Maciej Stryjkowski: Chronicle of Poland, Lithuania, Samogitia", "VLE: Verkiai",
    "Lietuvos kultūros vertybių registras / VLE: Verkiai Sacred Grove (https://kvr.kultura.lt/)"
  ],
};

export const kaunasConfluenceMeta: LocationMeta = {
  id: "kaunas-confluence",
  name: {
    en: "Kaunas Confluence",
    lt: "Kauno santaka",
    lv: "Kauņas sateka",
  },
  coordinates: [54.89, 23.88],
  region: "Lithuania",
  description: {
    en: "The strategic and mythic meeting point of Lithuania's two largest rivers, the Nemunas and the Neris.",
    lt: "Strateginė ir mitinė dviejų didžiausių Lietuvos upių – Nemuno ir Neries – susiliejimo vieta.",
    lv: "Stratēģiskais un mītiskais Lietuvas divu lielāko upju – Nemunas un Neris – satekas punkts.",
  },
  siteType: "Springs, rivers, lakes with cult significance",
  aura: "mist",
  deity: "perkunas",
  significance: {
    en: "Considered the mythic birth point of Kaunas, where fire and water rituals were held to honor Perkūnas.",
    lt: "Laikoma mitiniu Kauno gimimo tašku, kur buvo atliekamos ugnies ir vandens apeigos Perkūnui pagerbti.",
    lv: "Tiek uzskatīts par Kauņas mītisko dzimšanas vietu, kur tika veikti uguns un ūdens rituāli par godu Pērkonam.",
  },
  tribe: { en: "Lithuanians", lt: "Lietuviai", lv: "Lietuvieši" },
  period: { en: "13th-14th Century", lt: "XIII-XIV a.", lv: "13.-14. gadsimts" },
  references: [
    "VLE: Kauno santaka", "Libertas Klimka: Lietuvių papročiai ir tradicijos",
    "Lietuvos kultūros vertybių registras / VLE: Kaunas Confluence (https://kvr.kultura.lt/)"
  ],
};

export const zaltvyksleSpringMeta: LocationMeta = {
  id: "zaltvyksle-spring",
  name: {
    en: "Žaltvykslė Spring",
    lt: "Žaltvykslės šaltinis",
    lv: "Žaltvīksles avots",
  },
  coordinates: [55.3, 25.5],
  region: "Lithuania",
  description: {
    en: "A deep, bubbling spring in eastern Lithuania associated with the celestial grass-snake spirits.",
    lt: "Gilus, kunkuliuojantis šaltinis rytų Lietuvoje, siejamas su dangiškosiomis žalčių dvasiomis.",
    lv: "Dziļš, burbuļojošs avots austrumu Lietuvā, kas saistīts ar debesu zalkšu gariem.",
  },
  siteType: "Springs, rivers, lakes with cult significance",
  aura: "mist",
  deity: "zaltys",
  significance: {
    en: "Believed to be a portal where the sacred grass snake (Žaltys) interacts with the underworld and mortal plane.",
    lt: "Tikima, kad tai vartai, per kuriuos šventasis žaltys bendrauja su požemio pasauliu ir žmonėmis.",
    lv: "Tiek uzskatīts par portālu, kur svētais zalktis (Žaltys) mijiedarbojas ar pazemi un mirstīgo pasauli.",
  },
  tribe: { en: "Lithuanians", lt: "Lietuviai", lv: "Lietuvieši" },
  period: { en: "Pre-Christian Folk Tradition", lt: "Ikikrikščioniška tautosaka", lv: "Pirmskristīgā folklora" },
  references: [
    "Norbertas Vėlius: Mitinė mūsų aplinka", "Dundulienė: Gyvūnai lietuvių mitologijoje",
    "Lietuvos kultūros vertybių registras / VLE: Žaltvykslė Spring (https://kvr.kultura.lt/)"
  ],
};

export const witchesHillMeta: LocationMeta = {
  id: "witches-hill",
  name: {
    en: "Witches' Hill",
    lt: "Raganų kalnas",
    lv: "Raganu kalns",
  },
  coordinates: [55.55, 21.11],
  region: "Lithuania",
  description: {
    en: "A wooded sand dune in Juodkrantė, renowned for its gathering of carved folk-mythological figures.",
    lt: "Mišku apaugusi kopa Juodkrantėje, garsėjanti išraižytų tautosakinių ir mitologinių figūrų gausa.",
    lv: "Mežaina smilšu kāpa Juodkrantē, kas pazīstama ar savām grebtajām folkloras un mitoloģijas figūrām.",
  },
  siteType: "Mythic hills / burial mounds",
  aura: "mist",
  deity: "velnias",
  significance: {
    en: "A traditional gathering place for Midsummer rituals, hosting a wide array of spirits from light to dark.",
    lt: "Tradicinė Rasos švenčių susibūrimų vieta, kurioje sutinkamos įvairios dvasios – nuo šviesos iki tamsos.",
    lv: "Tradicionāla vasaras saulgriežu rituālu pulcēšanās vieta, kur mīt dažādi gari no gaišajiem līdz tumšajiem.",
  },
  tribe: { en: "Curonians / Lithuanians", lt: "Kuršiai / Lietuviai", lv: "Kurši / Lietuvieši" },
  period: { en: "19th c. Folklore / Current Site", lt: "XIX a. Tautosaka / Dabartinis kompleksas", lv: "19. gs. folklora / Pašreizējā vieta" },
  references: [
    "VLE: Raganų kalnas", "Lithuanian Folk Art Association Archive",
    "Lietuvos kultūros vertybių registras / VLE: Witches' Hill (https://kvr.kultura.lt/)"
  ],
};

export const satrijaHillMeta: LocationMeta = {
  id: "satrija-hill",
  name: {
    en: "Šatrija Hill",
    lt: "Šatrijos kalnas",
    lv: "Šatrijas kalns",
  },
  coordinates: [55.87, 22.55],
  region: "Lithuania",
  description: {
    en: "One of the most legendary mounds in Samogitia, long considered a center of magical activity.",
    lt: "Vienas paslaptingiausių Žemaitijos piliakalnių, nuo seno laikomas magiškos veiklos centru.",
    lv: "Viens no leģendārākajiem Žemaitijas pilskalniem, kas jau sen tiek uzskatīts par maģisku darbību centru.",
  },
  siteType: "Mythic hills / burial mounds",
  aura: "moss",
  deity: "ragana",
  significance: {
    en: "Believed to be the principal gathering place for 'witches' (Raganos) of Lithuania during the solstices.",
    lt: "Tikima, kad tai pagrindinė Lietuvos raganų susibūrimo vieta saulėgrąžų metu.",
    lv: "Tiek uzskatīta par galveno Lietuvas raganu pulcēšanās vietu saulgriežu laikā.",
  },
  tribe: { en: "Samogitians", lt: "Žemaičiai", lv: "Žemaiši" },
  period: { en: "1st Millennium AD", lt: "I tūkstantmetis po Kr.", lv: "1. tūkstošgade p.m.ē." },
  references: [
    "Gintaras Beresnevičius: Lietuvių religija ir mitologija", "VLE: Šatrijos kalva",
    "Lietuvos kultūros vertybių registras / VLE: Šatrija Hill (https://kvr.kultura.lt/)"
  ],
};

export const medvegalisHillMeta: LocationMeta = {
  id: "medvegalis-hill",
  name: {
    en: "Medvėgalis Hill",
    lt: "Medvėgalis",
    lv: "Medvēgalis",
  },
  coordinates: [55.61, 22.38],
  region: "Lithuania",
  description: {
    en: "The highest hillfort complex in Samogitia, historically acting as both a fortress and a temple.",
    lt: "Aukščiausias Žemaitijos piliakalnių kompleksas, istoriškai tarnavęs ir kaip tvirtovė, ir kaip šventykla.",
    lv: "Augstākais Žemaitijas pilskalnu komplekss, kas vēsturiski kalpojis gan par cietoksni, gan templi.",
  },
  siteType: "Mythic hills / burial mounds",
  aura: "moss",
  deity: "zemyna",
  significance: {
    en: "A central Samogitian holy site that remained a stronghold of the old faith during the Crusades.",
    lt: "Centrinė Žemaitijos šventoji vieta, išlikusi senojo tikėjimo tvirtove kryžiaus žygių metu.",
    lv: "Centrālā Žemaitijas svētvieta, kas krusta karu laikā saglabājās kā senās ticības cietoksnis.",
  },
  tribe: { en: "Samogitians", lt: "Žemaičiai", lv: "Žemaiši" },
  period: { en: "14th Century Resistance", lt: "XIV a. pasipriešinimo laikotarpis", lv: "14. gadsimta pretošanās laikmets" },
  references: [
    "Chronicle of Wigand of Marburg", "VLE: Medvėgalis",
    "Lietuvos kultūros vertybių registras / VLE: Medvėgalis Hill (https://kvr.kultura.lt/)"
  ],
};

export const puntukasBoulderMeta: LocationMeta = {
  id: "puntukas-boulder",
  name: {
    en: "Puntukas Boulder",
    lt: "Puntuko akmuo",
    lv: "Puntuka akmens",
  },
  coordinates: [55.48, 25.06],
  region: "Lithuania",
  description: {
    en: "A massive glacial erratic boulder in the Anykščiai forest, central to many devil-related legends.",
    lt: "Masyvus ledyninės kilmės riedulys Anykščių šilelyje, daugelio legendų apie velnius centras.",
    lv: "Milzīgs ledāja atvests bluķis Anīkšču silā, ap kuru vītas daudzas leģendas par velniem.",
  },
  siteType: "Ritual stones",
  aura: "moss",
  deity: "velnias",
  significance: {
    en: "Folk legends say the devil dropped the stone; it remains a site for offerings to local woodland spirits.",
    lt: "Tautosaka byloja, kad akmenį pametė velnias; tai vieta, kur nešamos aukos miško dvasioms.",
    lv: "Tautas leģendas vēsta, ka akmeni nometis velns; tā joprojām ir vieta upurēšanai vietējiem meža gariem.",
  },
  tribe: { en: "Lithuanians", lt: "Lietuviai", lv: "Lietuvieši" },
  period: { en: "Glacial / Persistent Folk Belief", lt: "Ledynmetis / Išlikusi tautosaka", lv: "Ledus laikmets / Noturīga folklora" },
  references: [
    "Antanas Baranauskas: Anykščių šilelis (Written 1858-1859)",
    "VLE: Puntukas (https://www.vle.lt/straipsnis/puntukas/)",
    "Lina Būgienė: From the Mythical Stone to the National Heritage Site (EASR 2023, https://nomadit.co.uk/conference/easr2023/paper/73617/)"
  ],
};

export const dubingiaiSanctuaryMeta: LocationMeta = {
  id: "dubingiai-sanctuary",
  name: {
    en: "Dubingiai Lake Sanctuary",
    lt: "Dubingių alkvietė",
    lv: "Dubingas svētvieta",
  },
  coordinates: [55.05, 25.45],
  region: "Lithuania",
  description: {
    en: "A high-status ritual site on the shores of Lake Asveja, yielding evidence of noble pagan rites.",
    lt: "Aukšto statuso ritualinė vieta Asvejos ežero pakrantėje, rodanti pagoniškų apeigų pėdsakus.",
    lv: "Augsta statusa rituāla vieta Asvejas ezera krastā, kur atrastas liecības par muižnieku pagānu rituāliem.",
  },
  siteType: "Sacrifice / offering sites",
  aura: "mist",
  deity: "perkunas",
  significance: {
    en: "Linked to the Radvila dynasty's lands, it remains one of the best-documented noble sacrificial sites.",
    lt: "Siejama su Radvilų tėvonija, viena geriausiai dokumentuotų kilmingųjų aukojimo vietų.",
    lv: "Saistīts ar Radvilu dinastijas zemēm, tas joprojām ir viens no vislabāk dokumentētajiem muižnieku upurēšanas punktiem.",
  },
  tribe: { en: "Lithuanians", lt: "Lietuviai", lv: "Lietuvieši" },
  period: { en: "14th-15th Century", lt: "XIV-XV a.", lv: "14.-15. gadsimts" },
  references: [
    "Albinas Kuncevičius: Dubingių pilis ir jos tyrinėjimai", "VLE: Dubingiai",
    "Lietuvos kultūros vertybių registras / VLE: Dubingiai Lake Sanctuary (https://kvr.kultura.lt/)"
  ],
};

export const zilaiskalnsHillMeta: LocationMeta = {
  id: "zilaiskalns-hill",
  name: {
    en: "Zilaiskalns (Blue Hill)",
    lt: "Mėlynasis kalnas",
    lv: "Zilaiskalns",
  },
  coordinates: [57.55, 25.21],
  region: "Latvia",
  description: {
    en: "A sand hill rising from the Vidzeme plain near Valmiera, a protected cult site with an Offering Stone and a medieval cemetery.",
    lt: "Iš Vidžemės lygumos netoli Valmieros iškylanti smėlio kalva – saugoma kulto vieta su aukų akmeniu ir viduramžių kapinėmis.",
    lv: "No Vidzemes līdzenuma pie Valmieras paceļas smilšu pakalns – aizsargāta kulta vieta ar Upurakmeni un viduslaiku kapsētu.",
  },
  siteType: "Sacred hilltops",
  aura: "mist",
  deity: "perkunas",
  significance: {
    en: "A sacred complex of holy trees, a healing spring and lesser Gods' Hills, where people gathered at Midsummer.",
    lt: "Šventasis kompleksas su šventais medžiais, gydomuoju šaltiniu ir mažesnėmis Dievų kalvomis, kur žmonės rinkdavosi per Jonines.",
    lv: "Svētvietu komplekss ar svētkokiem, dziedniecisku avotu un mazākiem Dievu kalniņiem, kur ļaudis pulcējās Jāņos.",
  },
  tribe: {
    en: "Vidzeme Latvians",
    lt: "Vidžemės latviai",
    lv: "Vidzemes latvieši",
  },
  period: {
    en: "Folk tradition; 17th-century cemetery",
    lt: "Tautosaka; XVII a. kapinės",
    lv: "Folklora; 17. gadsimta kapsēta",
  },
  references: [
    "Senvietas: Zilaiskalns Hill with the Sacrificial Stone (https://senvietas.lv/?p=2633)",
    "LSM: Arheoloģiskajā izpētē Zilākalnā atklāti 24 cilvēku apbedījumi (2023) (https://www.lsm.lv/raksts/dzive--stils/vesture/02.07.2023-arheologiskaja-izpete-zilakalna-atklati-24-cilveku-apbedijumi.a515092/)",
  ],
};

export const staburagsCliffMeta: LocationMeta = {
  id: "staburags-cliff",
  name: {
    en: "Staburags Cliff",
    lt: "Staburago uola",
    lv: "Staburags",
  },
  coordinates: [56.5786, 25.4828],
  region: "Latvia",
  description: {
    en: "A legendary 'weeping' cliff on the Daugava, built up by lime-rich springs and submerged by the Pļaviņas reservoir.",
    lt: "Legendinė „verkianti“ uola prie Dauguvos, suformuota kalkingų šaltinių ir apsemta Pliavinių tvenkinio.",
    lv: "Leģendārā „raudošā“ klints Daugavas krastā, ko veidojuši kaļķaini avoti un appludinājusi Pļaviņu ūdenskrātuve.",
  },
  siteType: "Springs, rivers, lakes with cult significance",
  aura: "mist",
  deity: "",
  significance: {
    en: "Home of the river goddess Staburadze in Pumpurs's epic Lāčplēsis and, since its flooding, a national symbol of the awakening.",
    lt: "Pumpuro epe „Lāčplēsis“ – upės deivės Staburadzės namai, o po užtvindymo – tautinio atgimimo simbolis.",
    lv: "Pumpura eposā „Lāčplēsis“ – upes dievietes Staburadzes mājvieta, bet pēc appludināšanas – tautas atmodas simbols.",
  },
  tribe: { en: "Selonians", lt: "Sėliai", lv: "Sēļi" },
  period: {
    en: "Folk legends and songs; flooded in 1965–1967",
    lt: "Padavimai ir dainos; užtvindyta 1965–1967 m.",
    lv: "Teikas un dziesmas; appludināts 1965.–1967. gadā",
  },
  references: [
    "LSM.lv: Staburags (https://www.lsm.lv/staburags)",
    "LSM.lv: Latvijā augstākās klints stāsts iemūžināts dokumentālajā filmā (2025) (https://www.lsm.lv/raksts/dzive-stils/vesture/05.11.2025-latvija-augstakas-klints-stasts-iemuzinats-dokumentalaja-filma-ieraudzit-staburagu.a621314/)",
    "Andrejs Pumpurs: Lāčplēsis (1888)",
  ],
};

export const daugavaBendsMeta: LocationMeta = {
  id: "daugava-bends",
  name: {
    en: "Daugava Bends",
    lt: "Dauguvos kilpos",
    lv: "Daugavas loki",
  },
  coordinates: [55.85, 26.85],
  region: "Latvia",
  description: {
    en: "The ancient curves of the Daugava river, often called the 'Mythological Spine' of Latvia.",
    lt: "Senovinės Dauguvos upės kilpos, dažnai vadinamos „mitologiniu Latvijos stuburu“.",
    lv: "Senie Daugavas līkumi, ko bieži dēvē par Latvijas 'mitoloģisko mugurkaulu'.",
  },
  siteType: "Springs, rivers, lakes with cult significance",
  aura: "amber",
  deity: "dievas",
  significance: {
    en: "Represent the nine twists of fate woven by the fate-gods as the river flows from the past to the future.",
    lt: "Simbolizuoja devynias likimo kilpas, kurias supynė likimo dievai upei tekant iš praeities į ateitį.",
    lv: "Simbolizē deviņus likteņa pavērsienus, ko ieauduši likteņdievi, upei plūstot no pagātnes uz nākotni.",
  },
  tribe: { en: "Latgalians", lt: "Latgaliai", lv: "Latgalieši" },
  period: { en: "Pre-Christian", lt: "Ikikrikščioniškas laikotarpis", lv: "Pirmskristīgā ēra" },
  references: [
    "Visit Latgale: Daugavas loki", "LNE: Daugava myth-scape",
    "Latvijas Nacionālā enciklopēdija / Pilskalni: Daugava Bends (https://enciklopedija.lv/skirklis/Daugava%20Bends)"
  ],
};

export const ergluKlintisMeta: LocationMeta = {
  id: "erglu-klintis",
  name: {
    en: "Ērgļu Klintis (Eagle Cliffs)",
    lt: "Erelių uolos",
    lv: "Ērgļu klintis",
  },
  coordinates: [57.36, 25.15],
  region: "Latvia",
  description: {
    en: "Majestic sandstone cliffs along the Gauja river, anciently considered a high perch for sky-spirits.",
    lt: "Didingos smiltainio uolos palei Gaujos upę, senovėje laikytos dangiškųjų dvasių buveine.",
    lv: "Viesmīlīgās smilšakmens klintis Gaujas krastā, senatnē uzskatītas par debesu garu mājvietu.",
  },
  siteType: "Mythic hills / burial mounds",
  aura: "moss",
  deity: "perkunas",
  significance: {
    en: "Once called 'God's Cliffs', they were the site of eagle-symbolism connected to Perkūnas's vigilance.",
    lt: "Kadaise vadintos „Dievo uolomis“, jos buvo erelių simbolikos, susijusios su Perkūno budrumu, vieta.",
    lv: "Kādreiz sauktas par 'Dieva klintīm', tās bija ar Pērkona modrību saistītā ērgļu simbolisma vieta.",
  },
  tribe: { en: "Vidzeme Latvians", lt: "Vidžemės latviai", lv: "Vidzemes latvieši" },
  period: { en: "Pre-Christian", lt: "Ikikrikščioniškas laikotarpis", lv: "Pirmskristīgā ēra" },
  references: [
    "Gauja National Park Archive", "Urtāns: Latvijas senās svētvietas",
    "Latvijas Nacionālā enciklopēdija / Pilskalni: Ērgļu Klintis (Eagle Cliffs) (https://enciklopedija.lv/skirklis/%C4%92rg%C4%BCu%20Klintis%20(Eagle%20Cliffs))"
  ],
};

export const mezotneMoundMeta: LocationMeta = {
  id: "mezotne-mound",
  name: {
    en: "Mežotne Sacred Mound",
    lt: "Mežotnės piliakalnis",
    lv: "Mežotnes pilskalns",
  },
  coordinates: [56.44, 24.04],
  region: "Latvia",
  description: {
    en: "A massive Semigallian hillfort complex, representing a major administrative and ritual power seat.",
    lt: "Masyvus Žiemgalių piliakalnių kompleksas, buvęs svarbus administracinės ir ritualinės galios centras.",
    lv: "Milzīgs Zemgaļu pilskalnu komplekss, kas kalpoja kā nozīmīgs administratīvās un rituālās varas centrs.",
  },
  siteType: "Mythic hills / burial mounds",
  aura: "moss",
  deity: "mara",
  significance: {
    en: "The spiritual center of Zemgale, where the earth-mother Zemes māte was honored to protect the grain stores.",
    lt: "Dvasinis Žiemgalos centras, kuriame buvo pagerbiama Žemės motina, sauganti grūdų atsargas.",
    lv: "Zemgales garīgais centrs, kur tika godināta Zemes māte, lai aizsargātu graudu krājumus.",
  },
  tribe: { en: "Semigallians", lt: "Žiemgaliai", lv: "Zemgaļi" },
  period: { en: "11th-13th Century", lt: "XI-XIII a.", lv: "11.-13. gadsimts" },
  references: [
    "Latvian Archaeological Lexicon", "VLE: Mežotne",
    "Latvijas Nacionālā enciklopēdija / Pilskalni: Mežotne Sacred Mound (https://enciklopedija.lv/skirklis/Me%C5%BEotne%20Sacred%20Mound)"
  ],
};

export const pokainiForestMeta: LocationMeta = {
  id: "pokaini-forest",
  name: {
    en: "Pokaiņi Forest",
    lt: "Pokainių miškas",
    lv: "Pokaiņu mežs",
  },
  coordinates: [56.5769, 23.0711],
  region: "Latvia",
  description: {
    en: "A woodland in Zemgale with stone piles and groups of uncertain origin, brought to light in the 1990s.",
    lt: "Žiemgalos miškas su neaiškios kilmės akmenų krūvomis ir grupėmis, atrastomis XX a. paskutiniajame dešimtmetyje.",
    lv: "Mežs Zemgalē ar neskaidras izcelsmes akmeņu krāvumiem un grupām, kas atklāti 20. gadsimta 90. gados.",
  },
  siteType: "Sacred groves",
  aura: "moss",
  deity: "",
  significance: {
    en: "Revered by many modern visitors as a sacred place; the national heritage authority regards the stones as part of an old agricultural landscape.",
    lt: "Daugelio šiuolaikinių lankytojų laikomas šventa vieta; valstybinė paveldosaugos institucija akmenis laiko seno žemdirbystės kraštovaizdžio dalimi.",
    lv: "Daudzi mūsdienu apmeklētāji to uzskata par svētvietu; valsts mantojuma iestāde akmeņus uzskata par senas lauksaimniecības ainavas daļu.",
  },
  tribe: { en: "Semigallians", lt: "Žiemgaliai", lv: "Zemgaļi" },
  period: {
    en: "Undated; stone piles noticed in the 1990s",
    lt: "Nedatuota; akmenų krūvos pastebėtos XX a. 10-ajame dešimtmetyje",
    lv: "Nedatēts; akmeņu krāvumi pamanīti 20. gs. 90. gados",
  },
  references: [
    "LSM: Pokaiņu meža takas nu ved arī gar plašiem izcirtumiem (2023) (https://www.lsm.lv/raksts/dzive--stils/vide-un-dzivnieki/17.09.2023-pokainu-meza-takas-nu-ved-ari-gar-plasiem-izcirtumiem.a524040/)",
    "LSM: Mežizstrāde posta Pokaiņu meža neoficiālās svētvietas (2024) (https://www.lsm.lv/raksts/dzive--stils/vide-un-dzivnieki/27.07.2024-mezizstrade-posta-pokainu-meza-neoficialas-svetvietas.a562932/)",
    "LVM Mammadaba: Pokaiņi Forest (https://atputa.lvm.lv/en/mammadaba-nature-objects/pokaini-forest)",
  ],
};

export const selpilsMoundMeta: LocationMeta = {
  id: "selpils-mound",
  name: {
    en: "Sēlpils Mound",
    lt: "Sėlpilio piliakalnis",
    lv: "Sēlpils pilskalns",
  },
  coordinates: [56.53, 25.64],
  region: "Latvia",
  description: {
    en: "The ancient capital of the Selonian tribe, a cultural and strategic center on the Daugava.",
    lt: "Senovinė sėlių genties sostinė, kultūrinis ir strateginis centras prie Dauguvos.",
    lv: "Senā sēļu cilts galvaspilsēta, kultūras un stratēģiskais centrs Daugavas krastā.",
  },
  siteType: "Mythic hills / burial mounds",
  aura: "moss",
  deity: "perkunas",
  significance: {
    en: "A fortress-temple hybrid where Selonian identity and defense rites were sanctified.",
    lt: "Tvirtovės ir šventyklos hibridas, kuriame buvo šventinamos sėlių tapatybės ir gynybos apeigos.",
    lv: "Cietokšņa un tempļa hibrīds, kurā tika svētīti sēļu identitātes un aizsardzības rituāli.",
  },
  tribe: { en: "Selonians", lt: "Sėliai", lv: "Sēļi" },
  period: { en: "10th-13th Century", lt: "X-XIII a.", lv: "10.-13. gadsimts" },
  references: [
    "Latvijas enciklopēdija", "Archaeological data: Sēlpils excavation",
    "Latvijas Nacionālā enciklopēdija / Pilskalni: Sēlpils Mound (https://enciklopedija.lv/skirklis/S%C4%93lpils%20Mound)"
  ],
};

export const terveteMoundMeta: LocationMeta = {
  id: "tervete-mound",
  name: {
    en: "Tērvete Castle Mound",
    lt: "Tėrvėtės piliakalnis",
    lv: "Tērvetes pilskalns",
  },
  coordinates: [56.48, 23.38],
  region: "Latvia",
  description: {
    en: "The royal seat of King Nameisis and a primary symbol of Semigallian power and resistance.",
    lt: "Karaliaus Nameisio sostas ir pagrindinis Žiemgalių galios bei pasipriešinimo simbolis.",
    lv: "Karaļa Nameja mājvieta un galvenais zemgaļu varas un pretošanās simbols.",
  },
  siteType: "Mythic hills / burial mounds",
  aura: "moss",
  deity: "dievas",
  significance: {
    en: "Regarded as a 'living hill' that protected the nation through its mythical guardians.",
    lt: "Laikomas „gyvuoju kalnu“, kuris per savo mitinius sargus saugojo tautą.",
    lv: "Tiek uzskatīts par 'dzīvo kalnu', kas aizsargāja tautu ar savu mītisko aizbildņu palīdzību.",
  },
  tribe: { en: "Semigallians", lt: "Žiemgaliai", lv: "Zemgaļi" },
  period: { en: "12th-13th Century", lt: "XII-XIII a.", lv: "12.-13. gadsimts" },
  references: [
    "Chronicle of Livonia", "Latvian Cultural Canon: Tērvete",
    "Latvijas Nacionālā enciklopēdija / Pilskalni: Tērvete Castle Mound (https://enciklopedija.lv/skirklis/T%C4%93rvete%20Castle%20Mound)"
  ],
};

export const lielvardeParkMeta: LocationMeta = {
  id: "lielvarde-park",
  name: {
    en: "Lielvārde Sacred Park",
    lt: "Lielvardės parkas",
    lv: "Lielvārdes parks",
  },
  coordinates: [56.72, 24.81],
  region: "Latvia",
  description: {
    en: "A myth-rich landscape by the Daugava, home to the stone of the epic hero Lāčplēsis.",
    lt: "Mitiškas kraštovaizdis prie Dauguvos, kuriame stūkso epinio didvyrio Lāčplėsio akmuo.",
    lv: "Mītiem bagāta ainava Daugavas krastā, kur atrodas episkā varoņa Lāčplēša akmens.",
  },
  siteType: "Ritual stones",
  aura: "amber",
  deity: "mara",
  significance: {
    en: "The center of the 'woven destiny' legacy, associated with the Lielvārde belt patterns.",
    lt: "„Austo likimo“ paveldo centras, siejamas su Lielvardės juostos raštais.",
    lv: "Mantojumā saņemtā 'austā likteņa' centrs, kas saistīts ar Lielvārdes jostas rakstiem.",
  },
  tribe: { en: "Daugava Livonians / Latgalians", lt: "Dauguvos lyviai / latgaliai", lv: "Daugavas lībieši / latgaļi" },
  period: { en: "Medieval / 19th c. National Epic", lt: "Viduramžiai / XIX a. nacionalinis epas", lv: "Viduslaiki / 19. gs. nacionālais eps" },
  references: [
    "Andrejs Pumpurs: Lāčplēsis",
    "Lielvārde Municipality archives",
    "Juris Urtāns: Daugavas kultūrvēsturiskie akmeņi (2007)",
    "Archives of Latvian Folklore (garamantas.lv)",
    "Latvijas Nacionālā enciklopēdija / Pilskalni: Lielvārde Sacred Park (https://enciklopedija.lv/skirklis/Lielv%C4%81rde%20Sacred%20Park)"
  ],
};

export const kemeriSanctuaryMeta: LocationMeta = {
  id: "kemeri-sanctuary",
  name: {
    en: "Ķemeri Nature Sanctuary",
    lt: "Kemerų draustinis",
    lv: "Ķemeru dabas svētvieta",
  },
  coordinates: [56.95, 23.51],
  region: "Latvia",
  description: {
    en: "A vast bog and sulfur-spring landscape anciently honored as a site of purification.",
    lt: "Platus pelkynas ir sieros šaltiniai, senovėje gerbti kaip apvalymo vieta.",
    lv: "Plašā purvu un sēravotu ainava, kas senatnē tika godāta kā attīrīšanās vieta.",
  },
  siteType: "Springs, rivers, lakes with cult significance",
  aura: "mist",
  deity: "velnias",
  significance: {
    en: "The 'sulfur breath' of the springs was seen as a gateway to the grounding earth spirits.",
    lt: "Šaltinių „sieros kvapas“ buvo laikomas vartais pas žemės dvasias.",
    lv: "Avotu 'sēra elpa' tika uzskatīta par vārtiem pie zemes gariem.",
  },
  tribe: { en: "Livs / Semigallians", lt: "Lyviai / Žiemgaliai", lv: "Lībieši / Zemgaļi" },
  period: { en: "Pre-Christian", lt: "Ikikrikščioniškas laikotarpis", lv: "Pirmskristīgā ēra" },
  references: [
    "Ķemeri National Park: Folklore collection", "Urtāns: Senās kulta vietas",
    "Latvijas Nacionālā enciklopēdija / Pilskalni: Ķemeri Nature Sanctuary (https://enciklopedija.lv/skirklis/%C4%B6emeri%20Nature%20Sanctuary)"
  ],
};

export const romuvaSanctuaryMeta: LocationMeta = {
  id: "romuva-sanctuary",
  name: {
    en: "Romuva Sanctuary",
    lt: "Romuvos šventovė",
    lv: "Romuvas svētvieta",
  },
  coordinates: [54.5, 21.5],
  region: "Old Prussia",
  description: {
    en: "The chief sanctuary of the Old Prussians as described by chroniclers, seat of the high priest called krivis; its site has never been securely located.",
    lt: "Kronikininkų aprašyta svarbiausia prūsų šventovė, vyriausiojo žynio krivio buveinė; tiksli jos vieta nenustatyta.",
    lv: "Hronistu aprakstītā galvenā seno prūšu svētvieta, augstā priestera krīva mājvieta; tās atrašanās vieta nav droši noteikta.",
  },
  siteType: "Sacred groves",
  aura: "moss",
  deity: "perkunas",
  significance: {
    en: "Dusburg (1326) places it in Nadruvia; a 16th-century account adds an evergreen oak with images of three gods and an undying sacred fire.",
    lt: "Dusburgietis (1326 m.) ją nurodo Nadruvoje; XVI a. pasakojimas mini visžalį ąžuolą su trijų dievų atvaizdais ir neužgęstančią šventąją ugnį.",
    lv: "Dusburgs (1326) to novieto Nadruvā; 16. gadsimta apraksts min mūžzaļu ozolu ar trīs dievu attēliem un neizdziestošu svēto uguni.",
  },
  tribe: { en: "Nadrovians / All Prussians", lt: "Nadruviai / Visi prūsai", lv: "Nadruvi / Visi prūši" },
  period: {
    en: "Chronicle accounts of the 14th–16th centuries",
    lt: "XIV–XVI a. kronikų pasakojimai",
    lv: "14.–16. gadsimta hroniku liecības",
  },
  references: [
    "Peter von Dusburg: Chronicon terrae Prussiae (1326)",
    "Simon Grunau: Preussische Chronik (c. 1529)",
    "Visuotinė lietuvių enciklopedija: Romuva (https://www.vle.lt/straipsnis/romuva/)",
    "Visuotinė lietuvių enciklopedija: Rikojotas (https://www.vle.lt/straipsnis/rikojotas/)",
  ],
};

export const balgaFortressMeta: LocationMeta = {
  id: "balga-fortress",
  name: {
    en: "Balga (Honeida)",
    lt: "Balga (Oneida)",
    lv: "Balga (Honeida)",
  },
  coordinates: [54.51, 19.97],
  region: "Old Prussia",
  description: {
    en: "An early Prussian fortification on the Vistula Lagoon, captured and transformed by the Teutonic Order.",
    lt: "Ankstyvas prūsų įtvirtinimas prie Aistmarių, užimtas ir perstatytas Vokiečių ordino.",
    lv: "Sena prūšu fortifikācija pie Vislas lagūnas, ko ieņēma un pārbūvēja Vācu ordenis.",
  },
  siteType: "Mythic hills / burial mounds",
  aura: "mist",
  deity: "",
  significance: {
    en: "Marks the definitive shift from indigenous Prussian power to the Order's naval dominance in the region.",
    lt: "Žymi galutinį posūkį nuo prūsų galios prie Ordino dominavimo jūroje šiame regione.",
    lv: "Iezīmē galīgo pāreju no prūšu varas uz ordeņa dominēšanu jūrā šajā reģionā.",
  },
  tribe: { en: "Warmians", lt: "Varmiai", lv: "Vārmi" },
  period: { en: "13th Century Crusade", lt: "XIII a. kryžiaus žygiai", lv: "13. gadsimta krusta kari" },
  references: [
    "Chronicles of the Teutonic Order", "VLE: Balga",
    "Visuotinė lietuvių enciklopedija: Balga (Honeida) (https://www.vle.lt/straipsnis/balga-fortress/)"
  ],
};

export const ragnitMoundMeta: LocationMeta = {
  id: "ragnit-mound",
  name: {
    en: "Ragnit (Ragainė)",
    lt: "Ragainė",
    lv: "Ragnīte",
  },
  coordinates: [55.03, 22.03],
  region: "Old Prussia",
  description: {
    en: "A strategic hillfort on the Nemunas, serving as the northern shield of the Skalvian people.",
    lt: "Strateginis piliakalnis prie Nemuno, tarnavęs kaip šiaurinis skalvių skydas.",
    lv: "Stratēģisks pilskalns pie Nemunas, kas kalpoja kā skalvju ziemeļu vairogs.",
  },
  siteType: "Mythic hills / burial mounds",
  aura: "moss",
  deity: "perkunas",
  significance: {
    en: "A center of Skalvian resistance, it was a site of both military power and high religious festivals.",
    lt: "Skalvių pasipriešinimo centras, buvęs ir karinės galios, ir didžiųjų religinių švenčių vieta.",
    lv: "Skalvju pretošanās centrs, kas bija gan militārās varas, gan lielu reliģisko svētku vieta.",
  },
  tribe: { en: "Skalvians", lt: "Skalviai", lv: "Skalvji" },
  period: { en: "13th Century", lt: "XIII a.", lv: "13. gadsimts" },
  references: [
    "Chronicle of Wigand of Marburg", "VLE: Ragainė",
    "Visuotinė lietuvių enciklopedija: Ragnit (Ragainė) (https://www.vle.lt/straipsnis/ragnit-mound/)"
  ],
};

export const swentomestGroveMeta: LocationMeta = {
  id: "swentomest-grove",
  name: {
    en: "Swentomest Grove",
    lt: "Swentomest šventgirė",
    lv: "Swentomest svētbirzs",
  },
  coordinates: [54.47, 19.93],
  region: "Old Prussia",
  description: {
    en: "The 'Holy Town' of ancient Natangia, centered around a legendary sacred grove and oak.",
    lt: "Senovės Notangos „šventasis miestas“, kurio centras buvo legendinė šventgirė ir ąžuolas.",
    lv: "Senās Natangas 'svētā pilsēta', kuras centrā atradās leģendāra svētbirzs un ozols.",
  },
  siteType: "Sacred groves",
  aura: "moss",
  deity: "zemyna",
  significance: {
    en: "Represented the communal and religious heart of the Natangian tribe before its destruction.",
    lt: "Atstovavo notangų genties bendruomeninę ir religinę širdį iki jos sunaikinimo.",
    lv: "Pārstāvēja natangu cilts kopienas un reliģisko sirdi līdz tās iznīcināšanai.",
  },
  tribe: { en: "Natangians", lt: "Notangai", lv: "Notangi" },
  period: { en: "Pre-Christian / 13th Century", lt: "Ikikrikščioniškas / XIII a.", lv: "Pirmskristīgā / 13. gadsimts" },
  references: [
    "VLE: Heiligenbeil", "Simon Grunau: Preussische Chronik",
    "Visuotinė lietuvių enciklopedija: Swentomest Grove (https://www.vle.lt/straipsnis/swentomest-grove/)"
  ],
};

export const kaupBurialMeta: LocationMeta = {
  id: "kaup-burial",
  name: {
    en: "Kaup (Wiskiauten)",
    lt: "Kaupas (Viskiautai)",
    lv: "Kaupa (Viskjauti)",
  },
  coordinates: [54.91, 20.48],
  region: "Old Prussia",
  description: {
    en: "A massive cemetery and trade settlement in Sambia, showing unique Baltic-Scandinavian synthesis.",
    lt: "Masyvus kapinynas ir prekybos gyvenvietė Sambijoje, rodanti unikalų baltų ir skandinavų bendradarbiavimą.",
    lv: "Milzīga kapsēta un tirgotāju apmetne Sambijā, kas liecina par unikālu baltu un skandināvu sintēzi.",
  },
  siteType: "Mythic hills / burial mounds",
  aura: "amber",
  deity: "patrimpas",
  significance: {
    en: "The primary gateway of the 'Amber Road', where wealth, trade, and burial rites intersected.",
    lt: "Pagrindiniai „Gintaro kelio“ vartai, kuriuose susikirto turtai, prekyba ir laidojimo apeigos.",
    lv: "Galvenie 'Dzintara ceļa' vārti, kur krustojās bagātība, tirdzniecība un apbedīšanas rituāli.",
  },
  tribe: { en: "Sambians", lt: "Sambiai", lv: "Sembi" },
  period: { en: "9th-11th Century", lt: "IX-XI a.", lv: "9.-11. gadsimts" },
  references: [
    "Archaeological Data: Wiskiauten excavations", "VLE: Kaupas",
    "Visuotinė lietuvių enciklopedija: Kaup (Wiskiauten) (https://www.vle.lt/straipsnis/kaup-burial/)"
  ],
};

export const trusoEmporiumMeta: LocationMeta = {
  id: "truso-emporium",
  name: {
    en: "Truso",
    lt: "Truso",
    lv: "Truso",
  },
  coordinates: [54.12, 19.45],
  region: "Old Prussia",
  description: {
    en: "The legendary Viking Age trade port on the Vistula Lagoon, famously described by Wulfstan.",
    lt: "Legendinis vikingų laikų prekybos uostas prie Aistmarių, garsiai aprašytas Vulfstano.",
    lv: "Leģendārā vikingu laikmeta tirdzniecības osta pie Vislas lagūnas, ko slaveni aprakstījis Vulfstans.",
  },
  siteType: "Springs, rivers, lakes with cult significance",
  aura: "amber",
  deity: "",
  significance: {
    en: "A hub of international exchange where Old Prussian amber and craft reached the wider world.",
    lt: "Tarptautinių mainų centras, per kurį prūsų gintaras ir dirbiniai pasiekdavo platųjį pasaulį.",
    lv: "Starptautiskās apmaiņas centrs, caur kuru prūšu dzintars un amatniecība sasniedza plašāko pasauli.",
  },
  tribe: { en: "Pomesanians", lt: "Pamedėnai", lv: "Pamedāni" },
  period: { en: "8th-10th Century", lt: "VIII-X a.", lv: "8.-10. gadsimts" },
  references: [
    "Travel of Wulfstan", "Janów Pomorski Archaeological Reports",
    "Visuotinė lietuvių enciklopedija: Truso (https://www.vle.lt/straipsnis/truso-emporium/)"
  ],
};

export const twangsteHillMeta: LocationMeta = {
  id: "twangste-hill",
  name: {
    en: "Twangste",
    lt: "Tvangstė",
    lv: "Tvangste",
  },
  coordinates: [54.71, 20.51],
  region: "Old Prussia",
  description: {
    en: "The central Sambian fortress on the Pregel river, later the foundation for Königsberg.",
    lt: "Centrinė sambių tvirtovė prie Priegliaus upės, vėliau tapusi Karaliaučiaus pamatu.",
    lv: "Centrālais sembu cietoksnis pie Prēgeles upes, kas vēlāk kļuva par Kēnigsbergas pamatu.",
  },
  siteType: "Mythic hills / burial mounds",
  aura: "moss",
  deity: "perkunas",
  significance: {
    en: "A vital military and religious center for the Sambian nobility and their tribal deities.",
    lt: "Svarbus sambių diduomenės karinis ir religinis centras, skirtas genčių dievybėms.",
    lv: "Nozīmīgs sembu muižniecības militārais un reliģiskais centrs, kas veltīts cilšu dievībām.",
  },
  tribe: { en: "Sambians", lt: "Sambiai", lv: "Sembi" },
  period: { en: "13th Century", lt: "XIII a.", lv: "13. gadsimts" },
  references: [
    "Peter von Dusburg: Chronicon terrae Prussiae", "VLE: Tvangstė",
    "Visuotinė lietuvių enciklopedija: Twangste (https://www.vle.lt/straipsnis/twangste-hill/)"
  ],
};

export const pomeranianStonesMeta: LocationMeta = {
  id: "pomeranian-stones",
  name: {
    en: "Pomesanian Ritual Stones",
    lt: "Pamedės ritualiniai akmenys",
    lv: "Pamedes rituālie akmeņi",
  },
  coordinates: [54.2, 19.1],
  region: "Old Prussia",
  description: {
    en: "Organized circles and sacrificial stones found in the forest lands of Pomesania.",
    lt: "Ritualiniai ratai ir aukojimo akmenys, rasti Pamedės miškuose.",
    lv: "Rituālie apļi un upuru akmeņi, kas atrasti Pamedes mežos.",
  },
  siteType: "Ritual stones",
  aura: "moss",
  deity: "velnias",
  significance: {
    en: "Evidence of the deep, groundwater-related rituals characteristic of the southern Prussian tribes.",
    lt: "Pietinių prūsų genčių gilių, su požeminiais vandenimis susijusių ritualų įrodymas.",
    lv: "Liecības par dienvidu prūšu ciltīm raksturīgajiem dziļajiem, ar gruntsūdeņiem saistītajiem rituāliem.",
  },
  tribe: { en: "Pomesanians", lt: "Pamedėnai", lv: "Pamedāni" },
  period: { en: "Pre-Christian", lt: "Ikikrikščioniškas laikotarpis", lv: "Pirmskristīgā ēra" },
  references: [
    "Prussian Archaeological Lexicon", "Grunau: Preussische Chronik",
    "Visuotinė lietuvių enciklopedija: Pomesanian Ritual Stones (https://www.vle.lt/straipsnis/pomeranian-stones/)"
  ],
};

export const labiauFortressMeta: LocationMeta = {
  id: "labiau-fortress",
  name: {
    en: "Labiau (Labguva)",
    lt: "Labguva",
    lv: "Labguva",
  },
  coordinates: [54.86, 21.1],
  region: "Old Prussia",
  description: {
    en: "A Skalvian fort guarding the watery paths between the Deime river and the lagoon.",
    lt: "Skalvių tvirtovė, saugojusi vandenų kelius tarp Deimenos upės ir marių.",
    lv: "Skalvju cietoksnis, kas sargāja ūdens ceļus starp Deimes upi un lagūnu.",
  },
  siteType: "Springs, rivers, lakes with cult significance",
  aura: "mist",
  deity: "patrimpas",
  significance: {
    en: "A nodal point for both defense and water-related offerings in northern Prussia.",
    lt: "Šiaurės Prūsijos gynybos ir su vandeniu susijusių aukojimų mazgas.",
    lv: "Ziemeļprūsijas aizsardzības un ar ūdeni saistītu upurēšanas vietu mezgls.",
  },
  tribe: { en: "Skalvians", lt: "Skalviai", lv: "Skalvji" },
  period: { en: "13th Century", lt: "XIII a.", lv: "13. gadsimts" },
  references: [
    "Chronicles of the Teutonic Order", "VLE: Labguva",
    "Visuotinė lietuvių enciklopedija: Labiau (Labguva) (https://www.vle.lt/straipsnis/labiau-fortress/)"
  ],
};

export const tilsitHillMeta: LocationMeta = {
  id: "tilsit-hill",
  name: {
    en: "Tilsit Hill",
    lt: "Tilžės kalnas",
    lv: "Tilzītes kalns",
  },
  coordinates: [55.08, 21.89],
  region: "Old Prussia",
  description: {
    en: "The high ground of ancient Tilsit, mirror to the sacred Rambynas across the river.",
    lt: "Senovės Tilžės aukštuma, atspindinti šventąjį Rambyną kitoje upės pusėje.",
    lv: "Senās Tilzītes augstiene, kas kalpo par spoguli svētajam Rambīnam upes otrā pusē.",
  },
  siteType: "Mythic hills / burial mounds",
  aura: "moss",
  deity: "perkunas",
  significance: {
    en: "A ceremonial high point for the Skalvian tribe, integral to the river-bank fire rituals.",
    lt: "Skalvių genties ceremoninė aukštuma, svarbi upės pakrantės ugnies ritualams.",
    lv: "Skalvju cilts ceremoniju augstiene, kas bija neatņemama upes krasta uguns rituālu sastāvdaļa.",
  },
  tribe: { en: "Skalvians", lt: "Skalviai", lv: "Skalvji" },
  period: { en: "13th Century", lt: "XIII a.", lv: "13. gadsimts" },
  references: [
    "Peter von Dusburg", "VLE: Tilžė",
    "Visuotinė lietuvių enciklopedija: Tilsit Hill (https://www.vle.lt/straipsnis/tilsit-hill/)"
  ],
};

export const turaidaHillMeta: LocationMeta = {
  id: "turaida-hill",
  name: {
    en: "Turaida Hill",
    lt: "Turaidos kalnas",
    lv: "Turaidas pilskalns",
  },
  coordinates: [57.18, 24.85],
  region: "Latvia",
  description: {
    en: "A majestic hillfort in the Gauja valley, famous for its medieval castle and the tragic 'Rose of Turaida' legend.",
    lt: "Didingas piliakalnis Gaujos slėnyje, garsėjantis viduramžių pilimi ir tragiška „Turaidos rožės“ legenda.",
    lv: "Varenais pilskalns Gaujas ielejā, kas slavens ar viduslaiku pili un traģisko 'Turaidas Rozes' leģendu.",
  },
  siteType: "Mythic hills / burial mounds",
  aura: "mist",
  deity: "mara",
  significance: {
    en: "A landscape of sacrifice and devotion, where local folk memory preserves the sanctity of the Gauja banks.",
    lt: "Aukos ir atsidavimo kraštovaizdis, kuriame liaudies atmintis saugo Gaujos pakrančių šventumą.",
    lv: "Upurēšanas un uzticības ainava, kur tautas atmiņa glabā Gaujas krastu svētumu.",
  },
  tribe: { en: "Livs / Vidzeme Latvians", lt: "Lyviai / Vidžemės latviai", lv: "Lībieši / Vidzemes latvieši" },
  period: { en: "11th-17th Century", lt: "XI-XVII a.", lv: "11.-17. gadsimts" },
  references: [
    "LNE: Turaida", "Latvian Cultural Canon: Rose of Turaida",
    "Latvijas Nacionālā enciklopēdija / Pilskalni: Turaida Hill (https://enciklopedija.lv/skirklis/Turaida%20Hill)"
  ],
};

export const talsiHillsMeta: LocationMeta = {
  id: "talsi-hills",
  name: {
    en: "Talsi Hills Complex",
    lt: "Talsų kalvų kompleksas",
    lv: "Talsu pilskalna komplekss",
  },
  coordinates: [57.24, 22.59],
  region: "Latvia",
  description: {
    en: "A cluster of nine hills in Kurzeme, centered on an ancient and powerful Curonian castle mound.",
    lt: "Devynių kalvų grupė Kurše, kurios centre stūkso senovinis ir galingas kuršių piliakalnis.",
    lv: "Deviņu pakalnu kopa Kurzemē, kuras centrā atrodas sens un varens kuršu pilskalns.",
  },
  siteType: "Mythic hills / burial mounds",
  aura: "moss",
  deity: "laima",
  significance: {
    en: "Known as the 'heart of Kurzeme', it served as a major strategic and ritual center for the Curonian tribes.",
    lt: "Vadinamas „Kuršo širdimi“, jis buvo svarbus strateginis ir ritualinis kuršių genčių centras.",
    lv: "Pazīstams kā 'Kurzemes sirds', tas kalpoja par nozīmīgu stratēģisko un rituālo centru kuršu ciltīm.",
  },
  tribe: { en: "Curonians", lt: "Kuršiai", lv: "Kurši" },
  period: { en: "10th-14th Century", lt: "X-XIV a.", lv: "10.-14. gadsimts" },
  references: [
    "Visit Talsi: History", "Urtāns: Latvijas senās svētvietas",
    "Latvijas Nacionālā enciklopēdija / Pilskalni: Talsi Hills Complex (https://enciklopedija.lv/skirklis/Talsi%20Hills%20Complex)"
  ],
};

export const kuldigaSpringMeta: LocationMeta = {
  id: "kuldiga-spring",
  name: {
    en: "Kuldīga Sacred Spring",
    lt: "Kuldīgos šventasis šaltinis",
    lv: "Kuldīgas svētavots",
  },
  coordinates: [56.96, 21.97],
  region: "Latvia",
  description: {
    en: "A site of natural wonder centered on the Venta Rapids, Europe's widest waterfall, and its healing waters.",
    lt: "Gamtos stebuklas prie Ventos rumbos – plačiausio Europos krioklio – ir jo gydomųjų vandenų.",
    lv: "Dabas brīnums, kura centrā ir Ventas rumba – Eiropas platākais ūdenskritums – un tā dziedinošie ūdeņi.",
  },
  siteType: "Springs, rivers, lakes with cult significance",
  aura: "amber",
  deity: "dievas",
  significance: {
    en: "The 'leaping fish' and pure springs are seen as signs of the land's endless prosperity and divine favor.",
    lt: "„Šokančios žuvys“ ir tyri šaltiniai laikomi begalinės krašto gerovės ir dievų palankumo ženklu.",
    lv: "Lēkājošās zivis un tīrie avoti tiek uzskatīti par zemes bezgalīgās uzplaukuma un dievišķās labvēlības zīmēm.",
  },
  tribe: { en: "Curonians", lt: "Kuršiai", lv: "Kurši" },
  period: { en: "Pre-Christian", lt: "Ikikrikščioniškas laikotarpis", lv: "Pirmskristīgā ēra" },
  references: [
    "Visit Kuldiga: Legends", "LNE: Venta mythos",
    "Latvijas Nacionālā enciklopēdija / Pilskalni: Kuldīga Sacred Spring (https://enciklopedija.lv/skirklis/Kuld%C4%ABga%20Sacred%20Spring)"
  ],
};

export const rezekneHillMeta: LocationMeta = {
  id: "rezekne-hill",
  name: {
    en: "Rēzekne Castle Hill",
    lt: "Rėzeknės piliakalnis",
    lv: "Rēzeknes pilskalns",
  },
  coordinates: [56.5, 27.33],
  region: "Latvia",
  description: {
    en: "The historic high ground of Latgale, once a major fortified settlement of the Latgalian people.",
    lt: "Istorinė Latgalos aukštuma, kadaise buvusi didelė latgalių įtvirtinta gyvenvietė.",
    lv: "Vēsturiskā Latgales augstiene, kas savulaik bija nozīmīga latgaļu tautas nocietinātā apmetne.",
  },
  siteType: "Mythic hills / burial mounds",
  aura: "moss",
  deity: "perkunas",
  significance: {
    en: "A primary symbol of Latgalian identity, where tribal congresses and sun-watch rituals were held.",
    lt: "Pagrindinis latgalių tapatybės simbolis, kuriame vykdavo genčių suvažiavimai ir saulės stebėjimo apeigos.",
    lv: "Latgaliešu identitātes galvenais simbolis, kur notika cilšu kongresi un saules vērošanas rituāli.",
  },
  tribe: { en: "Latgalians", lt: "Latgaliai", lv: "Latgalieši" },
  period: { en: "9th-13th Century", lt: "IX-XIII a.", lv: "9.-13. gadsimts" },
  references: [
    "Rēzekne Municipality: History", "VLE: Rėzeknė",
    "Latvijas Nacionālā enciklopēdija / Pilskalni: Rēzekne Castle Hill (https://enciklopedija.lv/skirklis/R%C4%93zekne%20Castle%20Hill)"
  ],
};

export const dobeleMoundMeta: LocationMeta = {
  id: "dobele-mound",
  name: {
    en: "Dobele Castle Mound",
    lt: "Duobelės piliakalnis",
    lv: "Dobeles pilskalns",
  },
  coordinates: [56.62, 23.27],
  region: "Latvia",
  description: {
    en: "A legendary Semigallian fortress that successfully resisted multiple sieges before its final fall.",
    lt: "Legendinė žiemgalių tvirtovė, sėkmingai atlaikiusi daugybę apgulčių iki pat galutinio nuosmukio.",
    lv: "Leģendārais zemgaļu cietoksnis, kas veiksmīgi izturēja vairākus aplenkumus līdz pat tā galīgajam kritumam.",
  },
  siteType: "Mythic hills / burial mounds",
  aura: "moss",
  deity: "mara",
  significance: {
    en: "Represents the defiance and ultimate survival of the Semigallian spirit through exile and rebirth.",
    lt: "Simbolizuoja žiemgalių dvasios nepaklusnumą ir išlikimą per trėmimus bei atgimimą.",
    lv: "Simbolizē zemgaļu gara nepakļāvību un galīgo izdzīvošanu caur trimdu un atdzimšanu.",
  },
  tribe: { en: "Semigallians", lt: "Žiemgaliai", lv: "Zemgaļi" },
  period: { en: "13th Century", lt: "XIII a.", lv: "13. gadsimts" },
  references: [
    "Latvia Travel Guide", "Archaeological data: Dobele",
    "Latvijas Nacionālā enciklopēdija / Pilskalni: Dobele Castle Mound (https://enciklopedija.lv/skirklis/Dobele%20Castle%20Mound)"
  ],
};

export const araisiLakeMeta: LocationMeta = {
  id: "araisi-lake",
  name: {
    en: "Āraiši Lake Dwelling",
    lt: "Araišių ežero gyvenvietė",
    lv: "Āraišu ezerpils",
  },
  coordinates: [57.25, 25.28],
  region: "Latvia",
  description: {
    en: "A unique 9th-century lake fortress built on wooden platforms in the center of the lake.",
    lt: "Unikali IX a. ežero tvirtovė, pastatyta ant medinių platformų ežero viduryje.",
    lv: "Unikāls 9. gadsimta ezera cietoksnis, kas uzbūvēts uz koka platformām ezera vidū.",
  },
  siteType: "Springs, rivers, lakes with cult significance",
  aura: "amber",
  deity: "dievas",
  significance: {
    en: "A ritualized landscape where the boundary between land and water was constantly mediated.",
    lt: "Ritualizuotas kraštovaizdis, kuriame nuolat buvo derinamos sienos tarp žemės ir vandens.",
    lv: "Rituāla ainava, kurā nepārtraukti tika nodrošināta robeža starp zemi un ūdeni.",
  },
  tribe: { en: "Latgalians", lt: "Latgaliai", lv: "Latgalieši" },
  period: { en: "9th-10th Century", lt: "IX-X a.", lv: "9.-10. gadsimts" },
  references: [
    "Āraiši Archaeological Park", "LNE: Āraišu ezerpils",
    "Latvijas Nacionālā enciklopēdija / Pilskalni: Āraiši Lake Dwelling (https://enciklopedija.lv/skirklis/%C4%80rai%C5%A1i%20Lake%20Dwelling)"
  ],
};

export const girgzduteHillMeta: LocationMeta = {
  id: "girgzdute-hill",
  name: {
    en: "Girgždūtė Hill",
    lt: "Girgždūtės kalnas",
    lv: "Girgždūtes kalns",
  },
  coordinates: [55.85, 22.41],
  region: "Lithuania",
  description: {
    en: "One of Samogitia's highest mounds, featuring dual ridges for a castle and a profound pagan shrine.",
    lt: "Vienas aukščiausių Žemaitijos piliakalnių su dviem ketromis – piliai ir pagoniškai šventvietei.",
    lv: "Viens no augstākajiem Žemaitijas pilskalniem ar divām virsotnēm – pilij un pagānu svētvietai.",
  },
  siteType: "Mythic hills / burial mounds",
  aura: "moss",
  deity: "perkunas",
  significance: {
    en: "A late-surviving ritual center where fire-sacrifices were maintained well into the medieval period.",
    lt: "Vėlyvas ritualinis centras, kuriame ugnies aukojimai vyko iki pat vėlyvųjų viduramžių.",
    lv: "Vēls rituālais centrs, kur ugunskura upurēšana tika saglabāta līdz pat viduslaiku beigām.",
  },
  tribe: { en: "Samogitians", lt: "Žemaičiai", lv: "Žemaiši" },
  period: { en: "9th-16th Century", lt: "IX-XVI a.", lv: "9.-16. gadsimts" },
  references: [
    "VLE: Girgždūtės piliakalnis", "Telšių turizmo centras",
    "Lietuvos kultūros vertybių registras / VLE: Girgždūtė Hill (https://kvr.kultura.lt/)"
  ],
};

export const sprudeHillMeta: LocationMeta = {
  id: "sprude-hill",
  name: {
    en: "Sprūdė Hillfort",
    lt: "Sprūdės piliakalnis",
    lv: "Sprūdes pilskalns",
  },
  coordinates: [55.78, 22.48],
  region: "Lithuania",
  description: {
    en: "A massive Samogitian defensive complex linked by legend to the dynastic struggles of King Mindaugas.",
    lt: "Masyvus Žemaitijos gynybinis kompleksas, legendų siejamas su karaliaus Mindaugo dinastinėmis kovomis.",
    lv: "Milzīgs Žemaitijas aizsardzības komplekss, ko leģendas saista ar karaļa Mindauga dinastiskajām cīņām.",
  },
  siteType: "Mythic hills / burial mounds",
  aura: "moss",
  deity: "dievas",
  significance: {
    en: "Guarded the spiritual heart of Žemaitija, serving as a bastion of vigilance against foreign encroachment.",
    lt: "Saugojo Žemaitijos dvasinę širdį, buvęs budrumo bastionu prieš svetimšalių veržimąsi.",
    lv: "Sargāja Žemaitijas garīgo sirdi, kalpojot par modrības bastionu pret svešinieku iebrukumiem.",
  },
  tribe: { en: "Samogitians", lt: "Žemaičiai", lv: "Žemaiši" },
  period: { en: "13th Century", lt: "XIII a.", lv: "13. gadsimts" },
  references: [
    "VLE: Sprūdė", "Saugoma.lt",
    "Lietuvos kultūros vertybių registras / VLE: Sprūdė Hillfort (https://kvr.kultura.lt/)"
  ],
};

export const birstonasSpringsMeta: LocationMeta = {
  id: "birstonas-springs",
  name: {
    en: "Birštonas Sacred Springs",
    lt: "Birštono šventieji šaltiniai",
    lv: "Birštonas svētavoti",
  },
  coordinates: [54.6, 24.03],
  region: "Lithuania",
  description: {
    en: "An ancient healing sanctuary situated in the scenic loops of the Nemunas river.",
    lt: "Senovinė gydomoji šventovė, įsikūrusi vaizdingose Nemuno kilpose.",
    lv: "Sena dziedniecības svētvieta, kas atrodas gleznainajos Nemunas lokos.",
  },
  siteType: "Springs, rivers, lakes with cult significance",
  aura: "mist",
  deity: "zemyna",
  significance: {
    en: "The mineral-rich waters were seen as the medicinal milk of the earth goddess Žemyna.",
    lt: "Mineralų turtingi vandenys buvo laikomi gydomuoju žemės deivės Žemynos pienu.",
    lv: "Minerālvielām bagātie ūdeņi tika uzskatīti par zemes dievietes Žemīnas dziedinošo pienu.",
  },
  tribe: { en: "Lithuanians (Aukštaičiai)", lt: "Aukštaičiai", lv: "Lietuvieši (Augštaieši)" },
  period: { en: "Pre-Christian", lt: "Ikikrikščioniškas laikotarpis", lv: "Pirmskristīgā ēra" },
  references: [
    "Birstonas.lt: History", "VLE: Birštonas",
    "Lietuvos kultūros vertybių registras / VLE: Birštonas Sacred Springs (https://kvr.kultura.lt/)"
  ],
};

export const durbeSiteMeta: LocationMeta = {
  id: "durbe-site",
  name: {
    en: "Durbė Battle Site",
    lt: "Durbės mūšio vieta",
    lv: "Durbes kaujas vieta",
  },
  coordinates: [56.62, 21.36],
  region: "Latvia",
  description: {
    en: "The landscape of the greatest pagan victory over the combined crusader orders in 1260.",
    lt: "Didžiausios pagonių pergalės prieš jungtines kryžiuočių pajėgas (1260 m.) vieta.",
    lv: "Vieta, kur 1260. gadā notika lielākā pagānu uzvara pār apvienotajiem krustnešu ordeņiem.",
  },
  siteType: "Mythic hills / burial mounds",
  aura: "amber",
  deity: "perkunas",
  significance: {
    en: "A sacred battlefield that sparked a Baltic-wide uprising and preserved indigenous culture for centuries.",
    lt: "Šventas mūšio laukas, įžiebęs visų baltų sukilimą ir šimtmečiams išsaugojęs čiabuvių kultūrą.",
    lv: "Svētā kaujas vieta, kas izraisīja visas Baltijas mēroga sacelšanos un gadsimtiem ilgi saglabāja vietējo kultūru.",
  },
  tribe: { en: "Samogitians / Curonians", lt: "Žemaičiai / Kuršiai", lv: "Žemaiši / Kurši" },
  period: { en: "1260 AD", lt: "1260 m.", lv: "1260. gads" },
  references: [
    "Livonian Rhymed Chronicle", "VLE: Durbės mūšis",
    "Latvijas Nacionālā enciklopēdija / Pilskalni: Durbė Battle Site (https://enciklopedija.lv/skirklis/Durb%C4%97%20Battle%20Site)"
  ],
};

export const alkaHillsMeta: LocationMeta = {
  id: "alka-hills",
  name: {
    en: "Alka Hills / Alkos",
    lt: "Alkos kalnai",
    lv: "Alkas kalni",
  },
  coordinates: [56.0, 21.8],
  region: "Lithuania",
  description: {
    en: "A generic term for sacred sacrificial hills and groves found across Samogitia and the Curonian regions.",
    lt: "Bendrinis terminas, apibūdinantis šventas aukojimo kalvas ir giraites visoje Žemaitijoje bei kuršių kraštuose.",
    lv: "Vispārējs apzīmējums svētajiem upurkalniem un birzīm, kas sastopami visā Kurzeme un Žemaitijā.",
  },
  siteType: "Sacred groves",
  aura: "moss",
  deity: "dievas",
  significance: {
    en: "Represent the widespread network of ritual spaces where the community mediated with the divine in nature.",
    lt: "Simbolizuoja platų ritualinių erdvių tinklą, kuriame bendruomenė bendravo su dievybėmis gamtoje.",
    lv: "Pārstāv plašo rituālo telpu tīklu, kurā kopiena sazinājās ar dievišķo dabā.",
  },
  tribe: { en: "Samogitians / Curonians", lt: "Žemaičiai / Kuršiai", lv: "Žemaiši / Kurši" },
  period: { en: "Pre-Christian", lt: "Ikikrikščioniškas laikotarpis", lv: "Pirmskristīgā ēra" },
  references: [
    "VLE: Alka", "Vaitkevičius: Senosios Lietuvos šventvietės",
    "Lietuvos kultūros vertybių registras / VLE: Alka Hills / Alkos (https://kvr.kultura.lt/)"
  ],
};



export const sventojiShrineMeta: LocationMeta = {
  id: "sventoji-shrine",
  name: {
    en: "Šventoji Pagan Sanctuary",
    lt: "Šventosios pagonių šventykla",
    lv: "Sventājas pagānu svētvieta",
  },
  coordinates: [56.03, 21.08],
  region: "Lithuania",
  description: {
    en: "A modern reconstruction of a Samogitian pagan observatory (*alke*) based on archaeological finds at the Baltic coast.",
    lt: "Moderni žemaičių pagoniškos observatorijos (alkos) rekonstrukcija, pagrįsta archeologiniais radiniais Baltijos pakrantėje.",
    lv: "Mūsdienīga Žemaitijas pagānu observatorijas (alkas) rekonstrukcija, kuras pamatā ir arheoloģiskie atradumi Baltijas piekrastē.",
  },
  siteType: "Sacred groves",
  aura: "amber",
  deity: "dievas",
  significance: {
    en: "Demonstrates the sophisticated celestial observations and ritual geometry used by ancient Baltic priests.",
    lt: "Parodo sudėtingus dangaus kūnų stebėjimus ir ritualinę geometriją, kurią naudojo senovės baltų žyniai.",
    lv: "Parāda sarežģītos debess novērojumus un rituālo ģeometriju, ko izmantoja senie baltu priesteri.",
  },
  tribe: { en: "Samogitians", lt: "Žemaičiai", lv: "Žemaiši" },
  period: { en: "Neolithic to Medieval (Reconstructed)", lt: "Nuo neolito iki viduramžių (rekonstruota)", lv: "No neolīta līdz viduslaikiem (rekonstruēta)" },
  references: [
    "Archaeology of Šventoji: Rimutė Rimantienė", "Palanga Tourism",
    "Lietuvos kultūros vertybių registras / VLE: Šventoji Pagan Sanctuary (https://kvr.kultura.lt/)"
  ],
};

export const seimyniskeliaiFortMeta: LocationMeta = {
  id: "seimyniskeliai-fort",
  name: {
    en: "Šeimyniškėliai Hill Fort",
    lt: "Šeimyniškėlių piliakalnis",
    lv: "Šeimīnišķēļu pilskalns",
  },
  coordinates: [54.89, 24.85],
  region: "Lithuania",
  description: {
    en: "One of the largest hill forts in Lithuania, often identified as the site of Mindaugas's legendary capital, Voruta.",
    lt: "Vienas didžiausių piliakalnių Lietuvoje, dažnai tapatinamas su legendine Mindaugo sostine Voruta.",
    lv: "Viens no lielākajiem pilskalniem Lietuvā, ko bieži identificē kā Mindauga leģendāro galvaspilsētu Vorutu.",
  },
  siteType: "Mythic hills / burial mounds",
  aura: "moss",
  deity: "perkunas",
  significance: {
    en: "A symbol of the unification of Lithuanian tribes and the emergence of a protected, sovereign spiritual center.",
    lt: "Lietuvos genčių susivienijimo ir saugaus, suverenus dvasinio centro atsiradimo simbolis.",
    lv: "Lietuvas cilšu apvienošanās un aizsargāta, suverēna garīgā centra rašanās simbols.",
  },
  tribe: { en: "Lithuanians (Aukštaičiai)", lt: "Aukštaičiai", lv: "Lietuvieši (Augštaieši)" },
  period: { en: "13th Century", lt: "XIII a.", lv: "13. gadsimts" },
  references: [
    "VLE: Šeimyniškėliai", "Baranauskas: Vorutos paieškos",
    "Lietuvos kultūros vertybių registras / VLE: Šeimyniškėliai Hill Fort (https://kvr.kultura.lt/)"
  ],
};

export const panemuneMoundMeta: LocationMeta = {
  id: "panemune-mound",
  name: {
    en: "Panemunė Castle Mound",
    lt: "Panemunės piliakalnis",
    lv: "Panemunes pilskalns",
  },
  coordinates: [55.1, 22.96],
  region: "Lithuania",
  description: {
    en: "A strategic and ritual hill fort on the banks of the Nemunas, linked to the early defense against the Teutonic Order.",
    lt: "Strateginis ir ritualinis piliakalnis Nemuno pakrantėje, susijęs su ankstyvąja gynyba nuo Vokiečių ordino.",
    lv: "Stratēģisks un rituāls pilskalns Nemunas krastos, kas saistīts ar agrīno aizsardzību pret Vācu ordeni.",
  },
  siteType: "Mythic hills / burial mounds",
  aura: "moss",
  deity: "perkunas",
  significance: {
    en: "Represented the vigilant frontier of the Grand Duchy, where fire signals were used as both military and ritual tools.",
    lt: "Atstovavo akylą Didžiosios Kunigaikštystės pasienį, kur ugnies signalai buvo naudojami kaip karinė ir ritualinė priemonė.",
    lv: "Pārstāvēja modro Lielkunigaitijas robežu, kur uguns signāli tika izmantoti gan kā militāri, gan rituāli rīki.",
  },
  tribe: { en: "Lithuanians", lt: "Lietuviai", lv: "Lietuvieši" },
  period: { en: "13th-14th Century", lt: "XIII-XIV a.", lv: "13.-14. gadsimts" },
  references: [
    "Panemunespilis.lt", "Archaeological data: Panemunė",
    "Lietuvos kultūros vertybių registras / VLE: Panemunė Castle Mound (https://kvr.kultura.lt/)"
  ],
};

export const zagareStonesMeta: LocationMeta = {
  id: "zagare-stones",
  name: {
    en: "Žagarė Mythological Stones",
    lt: "Žagarės mitologiniai akmenys",
    lv: "Žagares mitoloģiskie akmeņi",
  },
  coordinates: [56.36, 23.25],
  region: "Lithuania",
  description: {
    en: "A series of ritual boulders and outcrops in northern Lithuania, central to local stone-cult traditions.",
    lt: "Ritualinių akmenų ir atodangų grupė Šiaurės Lietuvoje, svarbi vietinėms akmenų kulto tradicijoms.",
    lv: "Rituālo akmeņu un atsegumu grupa Ziemeļlietuvā, kas ir nozīmīga vietējām akmens kulta tradīcijām.",
  },
  siteType: "Ritual stones",
  aura: "moss",
  deity: "zemyna",
  significance: {
    en: "Stones here were believed to be petrified giants or guardians of the border between worlds.",
    lt: "Tikėta, kad šie akmenys yra suakmenėję milžinai arba pasaulių ribos saugotojai.",
    lv: "Tika uzskatīts, ka šie akmeņi ir pārakmeņojušies milži vai pasauļu robežas sargi.",
  },
  tribe: { en: "Semigallians / Lithuanians", lt: "Žiemgaliai / Lietuviai", lv: "Zemgaļi / Lietuvieši" },
  period: { en: "Pre-Christian", lt: "Ikikrikščioniškas laikotarpis", lv: "Pirmskristīgā ēra" },
  references: [
    "VLE: Žagarė", "Lithuanian mythological stones registry",
    "Lietuvos kultūros vertybių registras / VLE: Žagarė Mythological Stones (https://kvr.kultura.lt/)"
  ],
};

export const pagramantisOakMeta: LocationMeta = {
  id: "pagramantis-oak",
  name: {
    en: "Pagramantis Sacred Oak",
    lt: "Pagramančio šventasis ąžuolas",
    lv: "Pagramantes svētais ozols",
  },
  coordinates: [55.36, 22.23],
  region: "Lithuania",
  description: {
    en: "A majestic ancient oak in the Pagramantis Regional Park, venerated as a living link to the heavens.",
    lt: "Didingas senovinis ąžuolas Pagramančio regioniniame parke, gerbiamas kaip gyva jungtis su dangumi.",
    lv: "Varens sens ozols Pagramantes reģionālajā parkā, kas tiek godināts kā dzīva saikne ar debesīm.",
  },
  siteType: "Sacred groves",
  aura: "moss",
  deity: "perkunas",
  significance: {
    en: "The oak is seen as the residence of the sky-god's thunder, representing strength, wisdom, and cosmic axis.",
    lt: "Ąžuolas laikomas dangaus dievo perkūnijos buveine, simbolizuojančia stiprybę, išmintį ir kosminę ašį.",
    lv: "Ozols tiek uzskatīts par debesu dieva pērkona mājvietu, kas simbolizē spēku, gudrību un kosmisko asi.",
  },
  tribe: { en: "Samogitians", lt: "Žemaičiai", lv: "Žemaiši" },
  period: { en: "Pre-Christian (Tradition)", lt: "Ikikrikščioniškas laikotarpis (tradicija)", lv: "Pirmskristīgā ēra (tradīcija)" },
  references: [
    "Saugoma.lt", "Pagramančio regioninio parko direkcija",
    "Lietuvos kultūros vertybių registras / VLE: Pagramantis Sacred Oak (https://kvr.kultura.lt/)"
  ],
};

export const anyksciaiSilelisMeta: LocationMeta = {
  id: "anyksciai-silelis",
  name: {
    en: "Anykščių šilelis",
    lt: "Anykščių šilelis",
    lv: "Anīkšču šilelis",
  },
  coordinates: [55.48, 25.06],
  region: "Lithuania",
  description: {
    en: "A sacred pine forest immortalized in literature, representing the spiritual essence of the Lithuanian landscape.",
    lt: "Šventas pušynas, įamžintas literatūroje, įkūnijantis dvasinę Lietuvos kraštovaizdžio esmę.",
    lv: "Svēts priežu mežs, kas iemūžināts literatūrā, pārstāvot Lietuvas ainavas garīgo būtību.",
  },
  siteType: "Sacred groves",
  aura: "amber",
  deity: "zemyna",
  significance: {
    en: "A symbol of the deep, mystical bond between the people and the forest, governed by the earth mother.",
    lt: "Gilaus, mistinio ryšio tarp žmonių ir miško, kurį valdo žemės motina, simbolis.",
    lv: "Simbols dziļai, mistiskai saiknei starp cilvēkiem un mežu, ko pārvalda zemes māte.",
  },
  tribe: { en: "Lithuanians (Aukštaičiai)", lt: "Aukštaičiai", lv: "Lietuvieši (Augštaieši)" },
  period: { en: "Pre-Christian", lt: "Ikikrikščioniškas laikotarpis", lv: "Pirmskristīgā ēra" },
  references: [
    "Baranauskas: Anykščių šilelis", "VLE: Anykščių šilelis",
    "Lietuvos kultūros vertybių registras / VLE: Anykščių šilelis (https://kvr.kultura.lt/)"
  ],
};

export const joniskisGroveMeta: LocationMeta = {
  id: "joniskis-grove",
  name: {
    en: "Joniškis Sacred Grove",
    lt: "Joniškio šventoji giraitė",
    lv: "Jonišķu svētā birzs",
  },
  coordinates: [56.24, 23.61],
  region: "Lithuania",
  description: {
    en: "A preserved remnant of ancient ritual landscape near the border of Samogitia and Zemgale.",
    lt: "Išlikusi senovinio ritualinio kraštovaizdžio liekana netoli Žemaitijos ir Žiemgalos ribos.",
    lv: "Saglabājusies sena rituāla ainava netālu no Žemaitijas un Zemgales robežas.",
  },
  siteType: "Sacred groves",
  aura: "moss",
  deity: "dievas",
  significance: {
    en: "A boundary site where rituals were held to ensure the peace and fertility of the overlapping tribal lands.",
    lt: "Pasienio vieta, kurioje vykdavo apeigos, užtikrinančios taiką ir derlingumą susiliečiančiose genčių žemėse.",
    lv: "Robežvieta, kur notika rituāli, lai nodrošinātu mieru un auglību abās cilšu zemēs.",
  },
  tribe: { en: "Semigallians / Lithuanians", lt: "Žiemgaliai / Lietuviai", lv: "Zemgaļi / Lietuvieši" },
  period: { en: "Pre-Christian", lt: "Ikikrikščioniškas laikotarpis", lv: "Pirmskristīgā ēra" },
  references: [
    "VLE: Joniškis", "Local ethnographic records",
    "Lietuvos kultūros vertybių registras / VLE: Joniškis Sacred Grove (https://kvr.kultura.lt/)"
  ],
};

export const tytuvenaiSpringMeta: LocationMeta = {
  id: "tytuvenai-spring",
  name: {
    en: "Tytuvėnai Sacred Spring",
    lt: "Tytuvėnų šventasis šaltinis",
    lv: "Tūtuvenas svētavots",
  },
  coordinates: [55.6, 23.2],
  region: "Lithuania",
  description: {
    en: "A healing spring in Samogitia with long-standing traditions of water veneration and offerings.",
    lt: "Gydomasis šaltinis Žemaitijoje su senomis vandens gerbimo ir aukojimo tradicijomis.",
    lv: "Dziedniecības avots Žemaitijā ar senām ūdens godāšanas un upurēšanas tradīcijām.",
  },
  siteType: "Springs, rivers, lakes with cult significance",
  aura: "mist",
  deity: "mara",
  significance: {
    en: "The waters are believed to wash away spiritual and physical ailments, a gift from the feminine divine.",
    lt: "Tikima, kad vandenys nuplauna dvasinius ir fizinius negalavimus – tai moteriškos dievybės dovana.",
    lv: "Tiek uzskatīts, ka ūdeņi aizskalo garīgās un fiziskās kaites – tā ir sievišķās dievības dāvana.",
  },
  tribe: { en: "Samogitians", lt: "Žemaičiai", lv: "Žemaiši" },
  period: { en: "Pre-Christian", lt: "Ikikrikščioniškas laikotarpis", lv: "Pirmskristīgā ēra" },
  references: [
    "VLE: Tytuvėnai", "Local folklore collections",
    "Lietuvos kultūros vertybių registras / VLE: Tytuvėnai Sacred Spring (https://kvr.kultura.lt/)"
  ],
};

export const imbareFortMeta: LocationMeta = {
  id: "imbare-fort",
  name: {
    en: "Imbarė Hill Fort",
    lt: "Imbarės piliakalnis",
    lv: "Imbares pilskalns",
  },
  coordinates: [56.03, 21.55],
  region: "Lithuania",
  description: {
    en: "A major administrative and ritual center of the Curonian Ceklis land, rivaling the power of Apuolė.",
    lt: "Svarbus kuršių Ceklio žemės administracinis ir ritualinis centras, savo galia pranokęs Apuolę.",
    lv: "Nozīmīgs kuršu Ceklis zemes administratīvais un rituālais centrs, kas konkurēja ar Apuoli.",
  },
  siteType: "Mythic hills / burial mounds",
  aura: "moss",
  deity: "perkunas",
  significance: {
    en: "Represented the peak of Curonian iron-age prosperity and their sophisticated defensive and cult infrastructure.",
    lt: "Simbolizavo kuršių geležies amžiaus klestėjimo viršūnę bei jų sudėtingą gynybinę ir kulto infrastruktūrą.",
    lv: "Pārstāvēja kuršu dzelzs laikmeta uzplaukuma virsotni un viņu sarežģīto aizsardzības un kulta infrastruktūru.",
  },
  tribe: { en: "Curonians", lt: "Kuršiai", lv: "Kurši" },
  period: { en: "10th-13th Century", lt: "X-XIII a.", lv: "10.-13. gadsimts" },
  references: [
    "VLE: Imbarė", "Archaeology of Curonian lands",
    "Lietuvos kultūros vertybių registras / VLE: Imbarė Hill Fort (https://kvr.kultura.lt/)"
  ],
};

export const limbazuEzersMeta: LocationMeta = {
  id: "limbazu-ezers",
  name: {
    en: "Limbažu Ezers",
    lt: "Limbažių ežeras",
    lv: "Limbažu ezers",
  },
  coordinates: [57.51, 24.71],
  region: "Latvia",
  description: {
    en: "A lake in Vidzeme associated with ancient traditions of sacrificial offerings and water spirits.",
    lt: "Ežeras Vidžemėje, siejamas su senovinėmis aukojimo tradicijomis ir vandens dvasiomis.",
    lv: "Ezers Vidzemē, ko saista ar senām upurēšanas tradīcijām un ūdens gariem.",
  },
  siteType: "Springs, rivers, lakes with cult significance",
  aura: "mist",
  deity: "dievas",
  significance: {
    en: "The lake was seen as a living entity that required respect and offerings to ensure the prosperity of the surrounding lands.",
    lt: "Ežeras buvo laikomas gyva būtybe, kuriai reikėjo pagarbos ir aukų, siekiant užtikrinti aplinkinių žemių klestėjimą.",
    lv: "Ezers tika uzskatīts par dzīvu būtni, kurai bija nepieciešama cieņa un upuri, lai nodrošinātu apkārtējo zemju uzplaukumu.",
  },
  tribe: { en: "Vidzeme Latvians / Livs", lt: "Vidžemės latviai / Lyviai", lv: "Vidzemes latvieši / Lībieši" },
  period: { en: "Pre-Christian", lt: "Ikikrikščioniškas laikotarpis", lv: "Pirmskristīgā ēra" },
  references: [
    "LNE: Limbaži folklore", "Urtāns: Latvijas senās svētvietas",
    "Latvijas Nacionālā enciklopēdija / Pilskalni: Limbažu Ezers (https://enciklopedija.lv/skirklis/Limba%C5%BEu%20Ezers)"
  ],
};

export const sabileHillMeta: LocationMeta = {
  id: "sabile-hill",
  name: {
    en: "Sabile Wine Hill",
    lt: "Sabilės vyno kalnas",
    lv: "Sabiles Vīna kalns",
  },
  coordinates: [57.04, 22.57],
  region: "Latvia",
  description: {
    en: "A historic hill in the Abava valley, used for agriculture and ritual gathering since the medieval period.",
    lt: "Istorinė kalva Abavos slėnyje, naudojama žemdirbystei ir ritualiniams susibūrimams nuo viduramžių.",
    lv: "Vēsturisks pakalns Abavas ielejā, kas kopš viduslaikiem izmantots lauksaimniecībai un rituālām pulcēšanās vietām.",
  },
  siteType: "Mythic hills / burial mounds",
  aura: "moss",
  deity: "zemyna",
  significance: {
    en: "Represents the ancient Baltic tradition of sacred agriculture and the blessing of the vine and harvest.",
    lt: "Simbolizuoja senovės baltų šventosios žemdirbystės tradiciją ir vynuogienojų bei derliaus palaiminimą.",
    lv: "Pārstāv seno baltu svētās lauksaimniecības tradīciju un vīnogulāju un ražas svētību.",
  },
  tribe: { en: "Curonians", lt: "Kuršiai", lv: "Kurši" },
  period: { en: "Medieval to Modern", lt: "Nuo viduramžių iki dabar", lv: "No viduslaikiem līdz mūsdienām" },
  references: [
    "Sabiles Vīna kalns official", "LNE: Sabile",
    "Latvijas Nacionālā enciklopēdija / Pilskalni: Sabile Wine Hill (https://enciklopedija.lv/skirklis/Sabile%20Wine%20Hill)"
  ],
};

export const aizkraukleCenterMeta: LocationMeta = {
  id: "aizkraukle-center",
  name: {
    en: "Aizkraukle Tribal Center",
    lt: "Aizkrauklės genčių centras",
    lv: "Aizkraukles pilskalns",
  },
  coordinates: [56.6, 25.2],
  region: "Latvia",
  description: {
    en: "A major ancient stronghold of the Daugava Livs, serving as a hub for trade and ritual defense.",
    lt: "Svarbi senovinė Dauguvos lyvių tvirtovė, buvusi prekybos ir ritualinės gynybos centru.",
    lv: "Varena sena Daugavas lībiešu apmetne, kas kalpoja kā tirdzniecības un rituālās aizsardzības centrs.",
  },
  siteType: "Mythic hills / burial mounds",
  aura: "moss",
  deity: "perkunas",
  significance: {
    en: "A strategic high point that guarded the river-way, blessed by the thunder-god to repel foreign invaders.",
    lt: "Strateginė aukštuma, saugojusi upės kelią, palaiminta Perkūno, kad atremtų svetimšalių veržimąsi.",
    lv: "Stratēģisks augstiene, kas sargāja upes ceļu, Pērkona svētīta, lai atvairītu svešus iebrucējus.",
  },
  tribe: { en: "Vidzeme Latvians / Livs", lt: "Vidžemės latviai / Lyviai", lv: "Vidzemes latvieši / Lībieši" },
  period: { en: "9th-13th Century", lt: "IX-XIII a.", lv: "9.-13. gadsimts" },
  references: [
    "LNE: Aizkraukle", "Chronicle of Henry of Livonia",
    "Latvijas Nacionālā enciklopēdija / Pilskalni: Aizkraukle Tribal Center (https://enciklopedija.lv/skirklis/Aizkraukle%20Tribal%20Center)"
  ],
};

export const beverinaCastleMeta: LocationMeta = {
  id: "beverina-castle",
  name: {
    en: "Beverīna Castle Site",
    lt: "Beverynos piliavietė",
    lv: "Beverīnas pilskalns",
  },
  coordinates: [57.5, 25.5],
  region: "Latvia",
  description: {
    en: "The legendary, elusive castle of Tālava, mentioned in ancient chronicles as a site of divine musical protection.",
    lt: "Legendinė, sunkiai apčiuopiama Talavos pilis, senovės kronikose minima kaip dieviškos muzikinės apsaugos vieta.",
    lv: "Leģendārā, netveramā Tālavas pils, kas senajās hronikās minēta kā dievišķās muzikālās aizsardzības vieta.",
  },
  siteType: "Mythic hills / burial mounds",
  aura: "mist",
  deity: "dievas",
  significance: {
    en: "Associated with the myth of priest-singers who averted a siege through the power of sacred song.",
    lt: "Siejama su mitu apie kunigus-dainius, kurie šventos dainos galia atvėrė apgultį.",
    lv: "Saistīts ar mītu par priesteriem-dziedātājiem, kuri ar svētās dziesmas spēku novērsa aplenkumu.",
  },
  tribe: { en: "Latgalians", lt: "Latgaliai", lv: "Latgalieši" },
  period: { en: "12th-13th Century", lt: "XII-XIII a.", lv: "12.-13. gadsimts" },
  references: [
    "Chronicle of Henry of Livonia", "Latvian Mythological Songs",
    "Latvijas Nacionālā enciklopēdija / Pilskalni: Beverīna Castle Site (https://enciklopedija.lv/skirklis/Bever%C4%ABna%20Castle%20Site)"
  ],
};

export const cesisHillMeta: LocationMeta = {
  id: "cesis-hill",
  name: {
    en: "Cēsis Castle Hill",
    lt: "Cėsių piliakalnis",
    lv: "Cēsu Riekstu kalns",
  },
  coordinates: [57.31, 25.27],
  region: "Latvia",
  description: {
    en: "The ancient 'Nut Hill' (*Riekstu kalns*), site of a wooden castle built by the Vend tribe before the arrival of the Order.",
    lt: "Senovinis „Riešutų kalnas“ (Riekstu kalns), kur stovėjo vendų genties medinė pilis dar prieš atvykstant ordinui.",
    lv: "Senais Riekstu kalns – vieta, kur atradās vendu cilts koka pils pirms Ordeņa ierašanās.",
  },
  siteType: "Mythic hills / burial mounds",
  aura: "moss",
  deity: "perkunas",
  significance: {
    en: "Represents the displacement and survival of the Vend people and their connection to the high landscape of Vidzeme.",
    lt: "Atspindi vendų tautos išstūmimą ir išlikimą bei jų ryšį su aukštuminiu Vidžemės kraštovaizdžiu.",
    lv: "Pārstāv vendu tautas pārvietošanu un izdzīvošanu, kā arī viņu saikni ar Vidzemes augstienēm.",
  },
  tribe: { en: "Vends / Latgalians", lt: "Vendai / Latgaliai", lv: "Vendi / Latgalieši" },
  period: { en: "11th-13th Century", lt: "XI-XIII a.", lv: "11.-13. gadsimts" },
  references: [
    "Cēsis History Museum", "LNE: Cēsis pilskalns",
    "Latvijas Nacionālā enciklopēdija / Pilskalni: Cēsis Castle Hill (https://enciklopedija.lv/skirklis/C%C4%93sis%20Castle%20Hill)"
  ],
};

export const krustpilsMoundMeta: LocationMeta = {
  id: "krustpils-mound",
  name: {
    en: "Krustpils Castle Mound",
    lt: "Krustpilio piliakalnis",
    lv: "Krustpils pilskalns",
  },
  coordinates: [56.51, 25.86],
  region: "Latvia",
  description: {
    en: "A strategic and ritual hill overseeing the Daugava, marking the intersection of Selonian and Latgalian lands.",
    lt: "Strateginis ir ritualinis piliakalnis prie Dauguvos, žymintis sėlių ir latgalių žemių sankirtą.",
    lv: "Stratēģisks un rituāls pakalns pie Daugavas, kas iezīmē sēļu un latgaliešu zemju krustpunktu.",
  },
  siteType: "Mythic hills / burial mounds",
  aura: "moss",
  deity: "dievas",
  significance: {
    en: "A gateway site between the major tribal regions of eastern Latvia, blessed for protection and commerce.",
    lt: "Vartų vieta tarp pagrindinių genčių regionų Rytų Latvijoje, palaiminta apsaugai ir prekybai.",
    lv: "Vārtu vieta starp nozīmīgākajiem Austrumlatvijas cilšu reģioniem, svētīta aizsardzībai un tirdzniecībai.",
  },
  tribe: { en: "Selonians / Latgalians", lt: "Sėliai / Latgaliai", lv: "Sēļi / Latgalieši" },
  period: { en: "Pre-Christian to 13th Century", lt: "Nuo ikikrikščioniškų laikų iki XIII a.", lv: "Pirmskristīgā ēra līdz 13. gadsimtam" },
  references: [
    "LNE: Jēkabpils/Krustpils", "Archaeological surveys of Daugava valley",
    "Latvijas Nacionālā enciklopēdija / Pilskalni: Krustpils Castle Mound (https://enciklopedija.lv/skirklis/Krustpils%20Castle%20Mound)"
  ],
};


export const alytusConfluenceMeta: LocationMeta = {
  id: "alytus-confluence",
  name: {
    en: "Alytus Confluence",
    lt: "Alytaus santaka",
    lv: "Alītas sateka",
  },
  coordinates: [54.4, 24.05],
  region: "Lithuania",
  description: {
    en: "The meeting point of the Nemunas and Alytupis rivers, traditionally seen as a sacred 'marriage' of waters.",
    lt: "Nemuno ir Alytupio upių susiliejimo vieta, tradiciškai laikoma šventomis vandenų „vestuvėmis“.",
    lv: "Nemunas un Alītupes upju sateka, kas tradicionāli tiek uzskatīta par svētām ūdeņu 'kāzām'.",
  },
  siteType: "Springs, rivers, lakes with cult significance",
  aura: "mist",
  deity: "upinis",
  significance: {
    en: "Confluences were considered highly volatile and powerful sites where offerings were made to ensure safe passage and fertility.",
    lt: "Santakos buvo laikomos labai nepastoviomis ir galingomis vietomis, kuriose buvo aukojama siekiant užtikrinti saugią kelionę ir derlingumą.",
    lv: "Satekas tika uzskatītas par ļoti nepastāvīgām un spēcīgām vietām, kur tika veikti upuri, lai nodrošinātu drošu ceļu un auglību.",
  },
  tribe: { en: "Lithuanians / Sudovians", lt: "Lietuviai / Jotvingiai", lv: "Lietuvieši / Jātvingi" },
  period: { en: "Pre-Christian", lt: "Ikikrikščioniškas laikotarpis", lv: "Pirmskristīgā ēra" },
  references: [
    "Vaitkevičius: Lietuva. 101 legendinė vieta", "Local folklore",
    "Lietuvos kultūros vertybių registras / VLE: Alytus Confluence (https://kvr.kultura.lt/)"
  ],
};

export const kaunoMariosMeta: LocationMeta = {
  id: "kauno-marios",
  name: {
    en: "Kauno marios / Sunken Villages",
    lt: "Kauno marios / nuskendę kaimai",
    lv: "Kauņas jūra / nogrimušie ciemi",
  },
  coordinates: [54.85, 24.15],
  region: "Lithuania",
  description: {
    en: "The area of the Kaunas Reservoir, which flooded decades of historical villages and sacred sites along the Nemunas valley.",
    lt: "Kauno marių teritorija, užliejusi dešimtmečius skaičiavusius istorinius kaimus ir šventvietes Nemuno slėnyje.",
    lv: "Kauņas ūdenskrātuves teritorija, kas appludināja gadu desmitiem senus vēsturiskus ciematus un svētvietas Nemunas ielejā.",
  },
  siteType: "Springs, rivers, lakes with cult significance",
  aura: "mist",
  deity: "mara",
  significance: {
    en: "Represents the modern loss of ritual landscape and the legends of river spirits that now dwell beneath the artificial sea.",
    lt: "Simbolizuoja modernų ritualinio kraštovaizdžio praradimą ir legendas apie upių dvasias, kurios dabar gyvena po dirbtine jūra.",
    lv: "Pārstāv mūsdienu rituālās ainavas zaudēšanu un leģendas par upju gariem, kas tagad mīt zem mākslīgās jūras.",
  },
  tribe: { en: "Lithuanians", lt: "Lietuviai", lv: "Lietuvieši" },
  period: { en: "Late 20th Century (Modern Mythos)", lt: "XX a. pabaiga (modernioji mitologija)", lv: "20. gadsimta beigas (modernā mitoloģija)" },
  references: [
    "Kaunomarios.lt", "Lithuanian folklore archives",
    "Lietuvos kultūros vertybių registras / VLE: Kauno marios / Sunken Villages (https://kvr.kultura.lt/)"
  ],
};

export const romuvaGroveMeta: LocationMeta = {
  id: "romuva-grove",
  name: {
    en: "Romuva Sacred Grove",
    lt: "Romuvos šventovė",
    lv: "Romuvas svētbirzs",
  },
  coordinates: [54.5, 21.5], // Nadruvia area
  region: "Latvia", // Using Latvia as proxy for Prussia
  description: {
    en: "The hypothesized central sanctuary of the Baltic peoples in Nadruvia (Old Prussia), home to the eternal flame and the high priest Kriwe.",
    lt: "Hipotetinė centrinė baltų šventovė Nadruvoje (Prūsuose), kurioje degė amžinoji ugnis ir gyveno vyriausiasis žynys Krivis.",
    lv: "Hipotētiskā centrālā baltu svētvieta Nadruvā (Prūsijā), kur dega mūžīgā uguns un mita augstais priesteris Krīvs.",
  },
  siteType: "Sacred groves",
  aura: "amber",
  deity: "dievas",
  significance: {
    en: "The supreme spiritual nexus of the Baltic world, where the laws of gods and men were interpreted for all tribes.",
    lt: "Aukščiausias baltų pasaulio dvasinis centras, kuriame visoms gentims buvo aiškinami dievų ir žmonių įstatymai.",
    lv: "Augstākais baltu pasaules garīgais mezgls, kur visām ciltīm tika skaidroti dievu un cilvēku likumi.",
  },
  tribe: { en: "Pruthenians / Nadruvians", lt: "Prūsai / Nadruviai", lv: "Prūši / Nadruvieši" },
  period: { en: "Ancient to 13th Century", lt: "Antika - XIII a.", lv: "Senatne līdz 13. gadsimtam" },
  references: [
    "Peter of Dusburg: Chronicon Terrae Prussiae", "Simon Grunau: Preussische Chronik",
    "Latvijas Nacionālā enciklopēdija / Pilskalni: Romuva Sacred Grove (https://enciklopedija.lv/skirklis/Romuva%20Sacred%20Grove)"
  ],
};

export const rundaleSurroundingsMeta: LocationMeta = {
  id: "rundale-surroundings",
  name: {
    en: "Rundāle Surroundings",
    lt: "Rundalės apylinkės",
    lv: "Rundāles apkārtne",
  },
  coordinates: [56.41, 24.02],
  region: "Latvia",
  description: {
    en: "The ritual landscape surrounding the later Rundāle Palace, traditionally associated with the legend of the White Lady and ancient Zemgalian rites.",
    lt: "Ritualinis kraštovaizdis aplink vėlesnius Rundalės rūmus, tradiciškai siejamas su Baltosios ponios legenda ir senovės žiemgalių apeigomis.",
    lv: "Rituālā ainava ap vēlāko Rundāles pili, kas tradicionāli tiek saistīta ar Baltās dāmas leģendu un senajiem zemgaļu rituāliem.",
  },
  siteType: "Mythic hills / burial mounds",
  aura: "mist",
  deity: "laima",
  significance: {
    en: "Reflects the layered spiritual history of Zemgale, where courtly elegance masks deep, earth-bound ancestry.",
    lt: "Atspindi sluoksniuotą Žiemgalos dvasinę istoriją, kur dvariška elegancija maskuoja gilias, žemiškas protėvių šaknis.",
    lv: "Atspoguļo Zemgales daudzslāņaino garīgo vēsturi, kur galma elegance maskē dziļas, zemes spēka saknes.",
  },
  tribe: { en: "Semigallians", lt: "Žiemgaliai", lv: "Zemgaļi" },
  period: { en: "Pre-Christian to 18th Century", lt: "Nuo ikikrikščioniškų laikų iki XVIII a.", lv: "Pirmskristīgā ēra līdz 18. gadsimtam" },
  references: [
    "Local folklore of Rundāle", "LNE: Rundāles pils",
    "Latvijas Nacionālā enciklopēdija / Pilskalni: Rundāle Surroundings (https://enciklopedija.lv/skirklis/Rund%C4%81le%20Surroundings)"
  ],
};

export const grobinaSiteMeta: LocationMeta = {
  id: "grobina-site",
  name: {
    en: "Grobiņa Archeological Site",
    lt: "Gruobinios archeologinė vietovė",
    lv: "Grobiņas arheoloģiskais ansamblis",
  },
  coordinates: [56.53, 21.16],
  region: "Latvia",
  description: {
    en: "The ancient Seeburg, a vital Curonian and Scandinavian settlement known for its unique 'ship-setting' burials and amber wealth.",
    lt: "Senovės Seeburgas, svarbi kuršių ir skandinavų gyvenvietė, garsėjanti unikaliais laivų formos kapais ir gintaro turtais.",
    lv: "Senā Zēburga, nozīmīga kuršu un skandināvu apmetne, kas pazīstama ar unikālajiem kuģu tipa apbedījumiem un dzintara bagātību.",
  },
  siteType: "Mythic hills / burial mounds",
  aura: "amber",
  deity: "bangputys",
  significance: {
    en: "A UNESCO-listed testament to the Northmen-Baltic symbiosis and the maritime spirit of the Curonian kings.",
    lt: "UNESCO paveldo sąrašo liudijimas apie skandinavų ir baltų simbiozę bei jūrinę kuršių karalių dvasią.",
    lv: "UNESCO sarakstā iekļauta liecība par ziemeļnieku un baltu simbiozi un kuršu ķēniņu jūrniecības garu.",
  },
  tribe: { en: "Curonians / Norsemen", lt: "Kuršiai / Skandinavai", lv: "Kurši / Skandināvi" },
  period: { en: "7th-9th Century", lt: "VII-IX a.", lv: "7.-9. gadsimts" },
  references: [
    "UNESCO World Heritage nomination: Grobiņa", "Vaitkevičius: Amber Road",
    "Latvijas Nacionālā enciklopēdija / Pilskalni: Grobiņa Archeological Site (https://enciklopedija.lv/skirklis/Grobi%C5%86a%20Archeological%20Site)"
  ],
};

export const rumsiskesMuseumMeta: LocationMeta = {
  id: "rumsiskes-museum",
  name: {
    en: "Rumšiškės Open Air Museum",
    lt: "Rumšiškių liaudies buities muziejus",
    lv: "Rumšišķu brīvdabas muzejs",
  },
  coordinates: [54.86, 24.21],
  region: "Lithuania",
  description: {
    en: "One of the largest ethnographic museums in Europe, preserving authentic buildings and ritual spaces from all historic regions of Lithuania.",
    lt: "Vienas didžiausių Europoje etnografinių muziejų po atviru dangumi, saugantis autentiškus pastatus ir ritualines erdves iš visų Lietuvos regionų.",
    lv: "Viens no lielākajiem brīvdabas etnogrāfiskajiem muzejiem Eiropā, kurā saglabātas autentiskas ēkas un rituālās vietas no visiem Lietuvas reģioniem.",
  },
  siteType: "Hearth cult zones",
  aura: "amber",
  deity: "gabija",
  significance: {
    en: "A living sanctuary of Baltic folk culture, where the cycle of life, calendar festivals, and the spirit of the 'home-fire' are kept alive.",
    lt: "Gyvoji baltų liaudies kultūros šventovė, kurioje palaikomas gyvybės ciklas, kalendorinės šventės ir „namų ugnies“ dvasia.",
    lv: "Dzīva baltu tautas kultūras svētvieta, kurā tiek uzturēts dzīvības cikls, kalendārie svētki un mājas pavarda gars.",
  },
  tribe: { en: "All Lithuanians", lt: "Visi lietuviai", lv: "Visi lietuvieši" },
  period: { en: "18th-20th Century (Preservation)", lt: "XVIII-XX a. (išsaugojimas)", lv: "18.-20. gadsimts (saglabāšana)" },
  references: [
    "Rumšiškės Museum Official Site", "Laimutė Dundulienė: Lietuvos etnografija",
    "Lietuvos kultūros vertybių registras / VLE: Rumšiškės Open Air Museum (https://kvr.kultura.lt/)"
  ],
};

export const plateliaLakeMeta: LocationMeta = {
  id: "platelia-lake",
  name: {
    en: "Lake Plateliai",
    lt: "Platelių ežeras",
    lv: "Plateļu ezers",
  },
  coordinates: [56.04, 21.84],
  region: "Lithuania",
  description: {
    en: "The largest lake in Samogitia and one of the most sacred bodies of water in Lithuanian folk belief. Local legend holds that a sunken city lies beneath its waters, and the lake was a site of offerings to water spirits and the earth goddess.",
    lt: "Didžiausias Žemaitijos ežeras ir vienas švenčiausių vandens telkinių lietuvių liaudies tikėjime. Vietinė legenda byloja, kad po jo vandenimis slepiasi nuskendęs miestas, o ežeras buvo aukojimų vandens dvasioms ir žemės deivei vieta.",
    lv: "Lielākais ezers Žemaitijā un viens no svētākajiem ūdens objektiem lietuviešu tautas ticējumos. Vietējā leģenda vēsta, ka zem tā ūdeņiem slēpjas nogrimusi pilsēta, un ezers bija ziedojumu vieta ūdens gariem un zemes dievietei.",
  },
  siteType: "Springs, rivers, lakes with cult significance",
  aura: "mist",
  deity: "zemyna",
  significance: {
    en: "A site of midsummer raft ceremonies and offerings. The lake island of Pilies Sala was a refuge and possibly an ancient cult center associated with the Samogitian resistance to Christianization.",
    lt: "Joninių plausto ceremonijų ir aukojimų vieta. Pilies salos ežere buvo prieglobstis ir galbūt senovinis kulto centras, susijęs su žemaičių pasipriešinimu krikščionybei.",
    lv: "Vasaras saulgriežu plosta ceremoniju un ziedojumu vieta. Ezera sala Pilies Sala bija patvērums un, iespējams, sena kulta vieta, kas saistīta ar žemaiču pretestību kristianizācijai.",
  },
  tribe: { en: "Samogitians", lt: "Žemaičiai", lv: "Žemaiši" },
  period: { en: "Pre-Christian / Medieval", lt: "Ikikrikščioniška / Viduramžiai", lv: "Pirmskristīgā / Viduslaiki" },
  references: [
    "Norbertas Vėlius: Baltų religijos ir mitologijos šaltiniai",
    "Algirdas Julius Greimas: Of Gods and Men (Apie dievus ir žmones)",
    "Vaitkevičius: Senosios Lietuvos šventvietės – Žemaitija",
    "Lietuvos kultūros vertybių registras / VLE: Lake Plateliai (https://kvr.kultura.lt/)"
  ],
};

export const stelmuzeOakMeta: LocationMeta = {
  id: "stelmuze-oak",
  name: {
    en: "Stelmuže Sacred Oak",
    lt: "Stelmužės šventasis ąžuolas",
    lv: "Stelmuzes svētais ozols",
  },
  coordinates: [55.98, 26.13],
  region: "Lithuania",
  description: {
    en: "The oldest oak tree in Lithuania and one of the oldest living trees in Europe, estimated to be over 1,500 years old. Venerated as a living sanctuary of Perkūnas, it stands in Stelmužė village in Zarasai district, Aukštaitija.",
    lt: "Seniausias Lietuvos ąžuolas ir vienas seniausių gyvų medžių Europoje, kurio amžius, manoma, viršija 1 500 metų. Gerbiamas kaip gyva Perkūno šventovė, stovi Stelmužės kaime Zarasų rajone, Aukštaitijoje.",
    lv: "Vecākais ozols Lietuvā un viens no vecākajiem dzīvajiem kokiem Eiropā, kura vecums tiek lēsts vairāk nekā 1500 gadus. Cienīts kā dzīva Pērkona svētvieta, tas atrodas Stelmuzes ciemā Zarasu rajonā, Augštaitijā.",
  },
  siteType: "Sacred groves",
  aura: "amber",
  deity: "perkunas",
  significance: {
    en: "The oak was historically surrounded by smaller sacred trees forming a natural grove (alka). Pilgrims left offerings of iron, grain, and cloth at its roots. Christianization failed to fully suppress the veneration, and the tree remains a protected natural monument.",
    lt: "Ąžuolą istoriškai supo mažesni šventieji medžiai, sudarantys natūralią giraitę (alką). Piligrimai paliko geležies, grūdų ir audinio aukas prie jo šaknų. Krikščionybė nesugebėjo visiškai nuslopinti garbinimo, ir medis tebėra saugomas gamtos paminklas.",
    lv: "Vēsturiski ozolu ieskauja mazāki svētie koki, veidojot dabīgu birzīti (alka). Svētceļnieki pie tā saknēm atstāja dzelzs, graudu un auduma ziedojumus. Kristianizācija nespēja pilnībā apspiest pagodināšanu, un koks joprojām ir aizsargāts dabas piemineklis.",
  },
  tribe: { en: "Lithuanians (Aukštaitians)", lt: "Lietuviai (Aukštaičiai)", lv: "Lietuvieši (Augštaiši)" },
  period: { en: "Pre-Christian (estimated 1st millennium CE)", lt: "Ikikrikščioniška (apytiksliai I tūkstantmečio m. e.)", lv: "Pirmskristīgā (aptuveni 1. gadu tūkstotis m. ē.)" },
  references: [
    "Vaitkevičius: Senosios Lietuvos šventvietės – Aukštaitija",
    "Norbertas Vėlius: Baltų religijos ir mitologijos šaltiniai",
    "Lithuanian Department of Cultural Heritage: Stelmuže Oak Registry",
    "Lietuvos kultūros vertybių registras / VLE: Stelmuže Sacred Oak (https://kvr.kultura.lt/)"
  ],
};

export const aglonaBasilicaSiteMeta: LocationMeta = {
  id: "aglona-basilica-site",
  name: {
    en: "Aglona Sacred Hill",
    lt: "Agluonos šventasis kalnas",
    lv: "Aglonas svētais kalns",
  },
  coordinates: [56.14, 27.0],
  region: "Latvia",
  description: {
    en: "Before the Catholic Basilica of Aglona was built, this hill in Latgale was a pre-Christian sacred site associated with Laima and water cult veneration. The hilltop spring was considered to possess healing and prophetic powers.",
    lt: "Prieš pastatant Agluonos katalikų baziliką, šis Latgalos kalnas buvo ikikrikščioniškas šventasis kalnas, susijęs su Laimos garbinimu ir vandens kultais. Kalvos viršūnės šaltinis buvo laikomas turinčiu gydomųjų ir pranašiškų galių.",
    lv: "Pirms katoļu Aglonas bazilikas uzcelšanas šis Latgales kalns bija pirmskristīgā svētvieta, kas saistīta ar Laimas un ūdens kulta godināšanu. Paugura virsotnes avots tika uzskatīts par dziedniecisku un pravietisku.",
  },
  siteType: "Sacred springs",
  aura: "mist",
  deity: "laima",
  significance: {
    en: "The sacred spring at the foot of the hill continues to draw pilgrims to this day. Ethnographic records document pre-Christian healing rituals, ribbon-tying at the spring, and night-long vigils during midsummer that predate the Christian overlay.",
    lt: "Šventasis šaltinis kalvos papėdėje ir šiandien traukia piligrimus. Etnografiniuose šaltiniuose užfiksuoti ikikrikščioniški gydymo ritualai, juostelių rišimas prie šaltinio ir naktinės vigilijos vasarvidžio metu, ankstesnės už krikščioniškus papildus.",
    lv: "Svētais avots kalna pakājē turpina piesaistīt svētceļniekus līdz pat mūsdienām. Etnogrāfiskie ieraksti dokumentē pirmskristīgos dziedinošos rituālus, lentīšu sēšanu pie avota un nakts vigīlijas vasaras saulgriežu laikā, kas ir senākas par kristīgo pārklājumu.",
  },
  tribe: { en: "Latgalians", lt: "Latgaliai", lv: "Latgalieši" },
  period: { en: "Pre-Christian / 18th Century Syncretic", lt: "Ikikrikščioniška / XVIII a. sinkretizmas", lv: "Pirmskristīgā / 18. gadsimta sinkrētisms" },
  references: [
    "Pēteris Šmits: Latviešu mitoloģija",
    "Krišjānis Barons: Latvju Dainas",
    "Urtāns: Latvijas senā svētvietas (Ancient Sacred Sites of Latvia)",
    "Latvijas Nacionālā enciklopēdija / Pilskalni: Aglona Sacred Hill (https://enciklopedija.lv/skirklis/Aglona%20Sacred%20Hill)"
  ],
};

export const lielupeConfluenceMeta: LocationMeta = {
  id: "lielupe-confluence",
  name: {
    en: "Lielupe River Confluence",
    lt: "Lielupės upių santaka",
    lv: "Lielupes upes satekas",
  },
  coordinates: [56.59, 24.37],
  region: "Latvia",
  description: {
    en: "The confluence of the Mūsa and Mēmele rivers at Bauska, forming the Lielupe ('Great River'), was a sacred boundary site in Semigallian tradition. The meeting of waters was associated with fate-weaving and seasonal transition rites.",
    lt: "Mūsos ir Mēmele upių santaka Bauskoje, sudaranti Lielupę ('Didžiąją upę'), buvo šventas ribinis taškas žiemgalių tradicijoje. Vandenų susitikimas buvo siejamas su likimo audimo ir sezoninių pereinamųjų apeigomis.",
    lv: "Mūsas un Mēmeles upju saplūšana Bauskā, veidojot Lielupi ('Lielo upi'), bija svēta robežvieta zemgaļu tradīcijā. Ūdeņu tikšanās bija saistīta ar likteņa vērpšanu un sezonālo pārejas rituāliem.",
  },
  siteType: "Springs, rivers, lakes with cult significance",
  aura: "moss",
  deity: "laima",
  significance: {
    en: "The Semigallians performed seasonal sacrifice rites at river confluences, reading omens in the mixing of waters. Archaeological finds at Bauska indicate pre-Christian ritual deposits including amber beads and animal bones.",
    lt: "Žiemgaliai atliko sezoninių aukojimų apeigas upių santakose, skaitydami ženklus vandenyse maišantis. Archeologiniai radiniai Bauskoje rodo ikikrikščioniškus ritualinius indėlius, įskaitant gintaro karolius ir gyvūnų kaulus.",
    lv: "Zemgaļi veica sezonālos upurēšanas rituālus upju saplūšanas vietās, lasot zīmes ūdeņu sajaukšanā. Arheoloģiskie atradumi Bauskā norāda uz pirmskristīgajiem rituālajiem noguldījumiem, tostarp dzintara krellēm un dzīvnieku kauliem.",
  },
  tribe: { en: "Semigallians", lt: "Žiemgaliai", lv: "Zemgaļi" },
  period: { en: "Pre-Christian / Early Medieval", lt: "Ikikrikščioniška / Ankstyvieji viduramžiai", lv: "Pirmskristīgā / Agrie Viduslaiki" },
  references: [
    "Pēteris Šmits: Latviešu mitoloģija",
    "Urtāns: Latvijas senā svētvietas",
    "Mugurēvičs: Archaeology of Medieval Latvia",
    "Latvijas Nacionālā enciklopēdija / Pilskalni: Lielupe River Confluence (https://enciklopedija.lv/skirklis/Lielupe%20River%20Confluence)"
  ],
};

export const lubanaLakeMeta: LocationMeta = {
  id: "lubana-lake",
  name: {
    en: "Lake Lubāns",
    lt: "Lubānos ežeras",
    lv: "Lubāna ezers",
  },
  coordinates: [56.74, 26.72],
  region: "Latvia",
  description: {
    en: "The largest lake in Latvia, located in Latgale, Lake Lubāns was a major sacred site in Latvian folk tradition. Its broad, mist-covered surface was associated with Dievas and the primordial waters from which the world emerged.",
    lt: "Didžiausias Latvijos ežeras, esantis Latgaloje. Lubānos ežeras buvo svarbi šventovė latvių liaudies tradicijoje. Jo platus, rūku dengtas paviršius buvo siejamas su Dievu ir pirminiais vandenimis, iš kurių atsirado pasaulis.",
    lv: "Latvijas lielākais ezers Latgalē, Lubāna ezers bija nozīmīga svētvieta latviešu tautas tradīcijā. Tā platā, miglas klātā virsma bija saistīta ar Dievu un pirmatnējiem ūdeņiem, no kuriem radās pasaule.",
  },
  siteType: "Springs, rivers, lakes with cult significance",
  aura: "mist",
  deity: "dievas",
  significance: {
    en: "Fishermen made offerings at the lake shore before setting out, addressing the 'lake mother' (ezera māte). Midsummer fires were lit on the surrounding marshland ridges. The lake was also associated with the souls of the dead passing through watery realms.",
    lt: "Žvejai aukojo ežero pakrantėje prieš išplaukdami, kreipdamiesi į 'ežero motiną' (ezera māte). Joninių ugniakurai buvo uždegami ant supančių pelkių aukštumų. Ežeras taip pat buvo siejamas su mirusiųjų sielomis, pereinančiomis per vandeningus pasaulius.",
    lv: "Zvejnieki upurēja ezera krastā pirms izgāšanas, uzrunājot 'ezera māti' (ezera māte). Jāņu ugunskuri tika dedzināti uz apkārtējo purvu grēdām. Ezers tika saistīts arī ar mirušo dvēselēm, kas ceļo caur ūdens valstībām.",
  },
  tribe: { en: "Latgalians / Latvians", lt: "Latgaliai / Latviai", lv: "Latgalieši / Latvieši" },
  period: { en: "Pre-Christian / Folk Tradition", lt: "Ikikrikščioniška / Tautosakinė tradicija", lv: "Pirmskristīgā / Folkloras tradīcija" },
  references: [
    "Krišjānis Barons: Latvju Dainas",
    "Pēteris Šmits: Latviešu mitoloģija",
    "Haralds Biezais: Die Hauptgöttinnen der alten Letten",
    "Latvijas Nacionālā enciklopēdija / Pilskalni: Lake Lubāns (https://enciklopedija.lv/skirklis/Lake%20Lub%C4%81ns)"
  ],
};

export const burtnieksLakeMeta: LocationMeta = {
  id: "burtnieks-lake",
  name: {
    en: "Lake Burtnieks",
    lt: "Burtnieko ežeras",
    lv: "Burtnieku ezers",
  },
  coordinates: [57.73, 25.23],
  region: "Latvia",
  description: {
    en: "Lake Burtnieks in northern Latvia was associated with oracular and divination practices in Latvian folk tradition. Its name derives from an old Latvian word for 'seer' or 'wise man,' suggesting it was a center of prophetic ritual.",
    lt: "Burtnieko ežeras šiaurinėje Latvijoje buvo siejamas su orakulo ir būrimo praktikomis latvių liaudies tradicijoje. Jo pavadinimas kilęs iš seno latvių žodžio, reiškiančio 'regėtojas' arba 'išminčius', rodant, kad tai buvo pranašiškų ritualų centras.",
    lv: "Burtnieku ezers Latvijas ziemeļos tika saistīts ar pravietošanas un zīlēšanas praksi latviešu tautas tradīcijā. Tā nosaukums cēlies no sena latviešu vārda, kas nozīmē 'gaišreģis' vai 'gudrais', liekot domāt, ka tas bija pravietojumu rituālu centrs.",
  },
  siteType: "Springs, rivers, lakes with cult significance",
  aura: "sky",
  deity: "laima",
  significance: {
    en: "The lake shore was a gathering place for seasonal divination rites performed by wise women (burtnīcas). Women waded into the shallow waters on Midsummer morning to divine the fates of newborns and marriages in the coming year.",
    lt: "Ežero pakrantė buvo sezoninių būrimo apeigų, atliekamų išmintingų moterų (burtnīcas), susirinkimo vieta. Moterys brisdavo į seklų vandenį Joninių rytą, spėdamos naujagimių ir santuokų likimus ateinančiais metais.",
    lv: "Ezera krasts bija sezonālo zīlēšanas rituālu sapulcēšanās vieta, ko veica gudras sievietes (burtnīcas). Sievietes brida seklajos ūdeņos Jāņu rītā, lai zīlētu jaundzimušo un laulību likteni nākamajā gadā.",
  },
  tribe: { en: "Latvians / Vends", lt: "Latviai / Vendai", lv: "Latvieši / Vendi" },
  period: { en: "Pre-Christian / Medieval", lt: "Ikikrikščioniška / Viduramžiai", lv: "Pirmskristīgā / Viduslaiki" },
  references: [
    "Pēteris Šmits: Latviešu mitoloģija",
    "Haralds Biezais: Die Hauptgöttinnen der alten Letten",
    "Urtāns: Latvijas senā svētvietas",
    "Latvijas Nacionālā enciklopēdija / Pilskalni: Lake Burtnieks (https://enciklopedija.lv/skirklis/Lake%20Burtnieks)"
  ],
};

export const ikskileIslandMeta: LocationMeta = {
  id: "ikskile-island",
  name: {
    en: "Ikšķile Sacred Island",
    lt: "Ikšķilės šventoji sala",
    lv: "Ikšķiles svētā sala",
  },
  coordinates: [56.84, 24.49],
  region: "Latvia",
  description: {
    en: "The ancient island site on the Daugava River at Ikšķile, now partially submerged by the Ķegums hydroelectric reservoir. Archaeological evidence and historical records confirm it was a major Livonian and Baltic cult site long before the German crusaders built a church there in 1185.",
    lt: "Senoji salos vietovė ant Dauguvos upės ties Ikšķile, dabar iš dalies panardinta po Ķegumo hidroelektrinės rezervuaru. Archeologiniai įrodymai ir istoriniai šaltiniai patvirtina, kad tai buvo svarbus Livų ir baltų kulto centras, dar prieš vokiečių kryžiuočiams ten pastatant bažnyčią 1185 m.",
    lv: "Senā salas vieta uz Daugavas Ikšķilē, kas tagad daļēji ir appludināta ar Ķeguma hidroelektrostacijas rezervuāru. Arheoloģiskie liecinieki un vēsturiskie avoti apliecina, ka tā bija nozīmīga lībiešu un baltu kulta vieta ilgi pirms vācu krustnešu baznīcas celtniecības tur 1185. gadā.",
  },
  siteType: "Sacrifice / offering sites",
  aura: "mist",
  deity: "dievas",
  significance: {
    en: "The river island served as a naturally bounded ritual space. Offerings including pottery, weapons, and ornaments have been recovered from the riverbed around the island. The site represents the confluence of indigenous Baltic spiritual practice and the earliest phase of Christian mission in Latvia.",
    lt: "Upės sala tarnavo kaip natūraliai apibrėžta ritualinė erdvė. Iš upės dugno aplink salą išgauta keramikos, ginklų ir puošmenų. Vietovė atspindi vietinės baltų dvasinės praktikos ir ankstyviausiojo krikščionybės misijų Latvijoje fazės sankirtą.",
    lv: "Upessala kalpoja kā dabiski norobežota rituālā telpa. No upes gultnes ap salu ir iegūti keramika, ieroči un rotaslietas. Vieta pārstāv vietējo baltu garīgās prakses un agrākās kristīgās misijas Latvijā sākumposma saskari.",
  },
  tribe: { en: "Livonians / Latvians", lt: "Livai / Latviai", lv: "Lībieši / Latvieši" },
  period: { en: "Pre-Christian / 12th Century", lt: "Ikikrikščioniška / XII a.", lv: "Pirmskristīgā / 12. gadsimts" },
  references: [
    "Mugurēvičs: Archaeology of Medieval Latvia",
    "Urtāns: Latvijas senā svētvietas",
    "Heinricus Lettus: Chronicon Livoniae (c. 1225)",
    "Latvijas Nacionālā enciklopēdija / Pilskalni: Ikšķile Sacred Island (https://enciklopedija.lv/skirklis/Ik%C5%A1%C4%B7ile%20Sacred%20Island)"
  ],
};

export const koknesesFordMeta: LocationMeta = {
  id: "koknese-ford",
  name: {
    en: "Koknese Sacred Ford",
    lt: "Koknese šventoji brasta",
    lv: "Koknese svētā brasta",
  },
  coordinates: [56.65, 25.44],
  region: "Latvia",
  description: {
    en: "The ancient hill fort and sacred ford at Koknese on the Daugava River was a major center of Latvian Semigallian and Selonian spiritual life. The promontory overlooking the river confluence was used for seasonal fire rites and offerings to the river deity.",
    lt: "Senasis piliakalnis ir šventoji brasta Koknese ant Dauguvos upės buvo svarbus latvių žiemgalių ir selių dvasinio gyvenimo centras. Kyšulys, žvelgiantis į upių santaką, buvo naudojamas sezoninėms ugnies apeigoms ir aukojimui upės dievybei.",
    lv: "Senais pilskalns un svētā brasta Koknesē uz Daugavas bija nozīmīgs latviešu zemgaļu un sēļu garīgās dzīves centrs. Ragains, kas skatās uz upju saplūšanu, tika izmantots sezonālo uguns rituāliem un ziedojumiem upes dievībai.",
  },
  siteType: "Ritual fire sites",
  aura: "amber",
  deity: "perkunas",
  significance: {
    en: "The hillfort controlled a strategic Daugava ford. Seasonal fire festivals were held on the promontory at midsummer and winter solstice. The ford itself was a sacred boundary where travelers made offerings before crossing into 'other' territory.",
    lt: "Piliakalnis kontroliavo strateginę Dauguvos brastą. Sezoniniai ugnies festivaliai vyko ant kyšulio vasarvidžio ir žiemos saulėgrįžos metu. Pati brasta buvo šventoji riba, kur keliauninkai atnešdavo aukas prieš kirsdami į 'kitą' teritoriją.",
    lv: "Pilskalns kontrolēja stratēģisko Daugavas braslu. Sezonālie uguns festivāli notika uz ragāna vasaras saulgriežu un ziemas saulgriežu laikā. Brasta pati bija svēta robeža, kur ceļotāji atnesa ziedojumus pirms pāriešanas 'citā' teritorijā.",
  },
  tribe: { en: "Semigallians / Selonians", lt: "Žiemgaliai / Seliai", lv: "Zemgaļi / Sēļi" },
  period: { en: "Pre-Christian / Early Medieval", lt: "Ikikrikščioniška / Ankstyvieji viduramžiai", lv: "Pirmskristīgā / Agrie Viduslaiki" },
  references: [
    "Mugurēvičs: Archaeology of Medieval Latvia",
    "Urtāns: Latvijas senā svētvietas",
    "Latvijas vēstures avoti (Sources of Latvian History), vol. I",
    "Latvijas Nacionālā enciklopēdija / Pilskalni: Koknese Sacred Ford (https://enciklopedija.lv/skirklis/Koknese%20Sacred%20Ford)"
  ],
};

export const veliuonaMoundMeta: LocationMeta = {
  id: "veliuona-mound",
  name: {
    en: "Veliuona Sacred Mound",
    lt: "Veliuonos šventasis piliakalnis",
    lv: "Veļuonas svētais pilskalns",
  },
  coordinates: [55.09, 23.15],
  region: "Lithuania",
  description: {
    en: "The hill fort of Veliuona on the Nemunas River is associated with the cult of the dead and ancestor veneration in Lithuanian tradition. Its name derives from the Lithuanian word 'vėlės' (souls of the dead), linking it to the underworld deity Velnias.",
    lt: "Veliuonos piliakalnis ant Nemuno upės yra siejamas su mirusiųjų kultu ir protėvių garbinimu lietuvių tradicijoje. Jo pavadinimas kilęs iš lietuviško žodžio 'vėlės' (mirusiųjų sielos), jungiant jį su požemio dievybe Velniu.",
    lv: "Veļuonas pilskalns uz Nemuno upes ir saistīts ar mirušo kultu un senču godināšanu lietuviešu tradīcijā. Tā nosaukums cēlies no lietuviešu vārda 'vėlės' (mirušo dvēseles), saistot to ar pazemes dievību Velni.",
  },
  siteType: "Burial/cremation sites",
  aura: "mist",
  deity: "velnias",
  significance: {
    en: "The mound was a site of ancestral soul propitiation (Vėlinės/Ilgės). Ritual feasts for the dead were held here each autumn, when the boundary between worlds was thin. Archaeological excavations have revealed cremation burials and ritual deposits spanning the 1st millennium CE.",
    lt: "Piliakalnis buvo protėvių sielų numalšinimo (Vėlinės/Ilgės) vieta. Kiekvieną rudenį čia vykdavo ritualinės puotos mirusiesiems, kai riba tarp pasaulių buvo plona. Archeologiniai kasinėjimai atskleidė kremacijos kapus ir ritualinius indėlius, apimančius I tūkstantmetį m. e.",
    lv: "Pilskalns bija senču dvēseļu nomierināšanas (Vėlinės/Ilgės) vieta. Ik rudeni šeit notika rituālās mielasts mirušajiem, kad robeža starp pasaulēm bija plāna. Arheoloģiskās izrakumi atklāja kremācijas apbedījumus un rituālos noguldījumus, kas aptver 1. gadu tūkstoti m. ē.",
  },
  tribe: { en: "Lithuanians", lt: "Lietuviai", lv: "Lietuvieši" },
  period: { en: "Pre-Christian / 1st Millennium CE", lt: "Ikikrikščioniška / I tūkstantmetis m. e.", lv: "Pirmskristīgā / 1. gadu tūkstotis m. ē." },
  references: [
    "Norbertas Vėlius: Baltų religijos ir mitologijos šaltiniai",
    "Beresnevičius: Lietuvių religija ir mitologija",
    "Vaitkevičius: Senosios Lietuvos šventvietės – Vidurio Lietuva",
    "Lietuvos kultūros vertybių registras / VLE: Veliuona Sacred Mound (https://kvr.kultura.lt/)"
  ],
};

export const medininkaiCastleMeta: LocationMeta = {
  id: "medininkai-castle",
  name: {
    en: "Medininkai Hill Fort",
    lt: "Medininkų piliakalnis",
    lv: "Mediņinku pilskalns",
  },
  coordinates: [54.61, 25.66],
  region: "Lithuania",
  description: {
    en: "The medieval castle and earlier hill fort at Medininkai near Vilnius occupies a site with deep pre-Christian significance. The name derives from 'medis' (tree/forest), and the surrounding forest was considered a sacred domain of Medeina, the forest goddess.",
    lt: "Vidurinio laikmečio pilis ir ankstesnis piliakalnis Medininkuose netoli Vilniaus užima vietovę su giliu ikikrikščionišku reikšmingumu. Pavadinimas kilęs iš žodžio 'medis' (medis/miškas), o aplinkiniai miškai buvo laikomi šventąja Miškinės valdų zona.",
    lv: "Viduslaiku pils un agrākais pilskalns Mediņinkos netālu no Viļņas atrodas vietā ar dziļu pirmskristīgo nozīmi. Nosaukums cēlies no 'medis' (koks/mežs), un apkārtējais mežs tika uzskatīts par meža dievietes Medeinas svēto valdījumu.",
  },
  siteType: "Sacred groves",
  aura: "green",
  deity: "medine",
  significance: {
    en: "The forest surrounding Medininkai was one of the last great sacred forests of Lithuania proper. The hill fort itself may have served as a ritual boundary marker between settled lands and the sacred woodland. Hunters performed propitiation rites to Medeina before entering.",
    lt: "Miškai aplink Medininkus buvo vienas paskutinių didžiųjų šventųjų Lietuvos miškų. Pats piliakalnis galėjo tarnauti kaip ritualinis riboženklis tarp apgyvendintos žemės ir šventojo miško. Medžiotojai atlikdavo numalšinimo apeigas Miškinei prieš įeidami.",
    lv: "Mežs ap Mediņinkiem bija viens no pēdējiem lielajiem svētajiem Lietuvas meža masīviem. Pats pilskalns varēja kalpot kā rituāla robežzīme starp apdzīvotajām zemēm un svēto mežu. Mednieki veica nomierināšanas rituālus Medeinai pirms iebraukšanas.",
  },
  tribe: { en: "Lithuanians", lt: "Lietuviai", lv: "Lietuvieši" },
  period: { en: "Pre-Christian / Medieval (14th Century)", lt: "Ikikrikščioniška / Viduramžiai (XIV a.)", lv: "Pirmskristīgā / Viduslaiki (14. gadsimts)" },
  references: [
    "Vaitkevičius: Senosios Lietuvos šventvietės",
    "Norbertas Vėlius: Baltų religijos ir mitologijos šaltiniai",
    "Jan Łasicki: De Diis Samagitarum (1582)",
    "Lietuvos kultūros vertybių registras / VLE: Medininkai Hill Fort (https://kvr.kultura.lt/)"
  ],
};

export const birzaiGroveMeta: LocationMeta = {
  id: "birzai-grove",
  name: {
    en: "Biržai Sacred Grove",
    lt: "Biržų šventoji giraitė",
    lv: "Biržu svētā birzīte",
  },
  coordinates: [56.2, 24.75],
  region: "Lithuania",
  description: {
    en: "The karst landscape around Biržai in northern Lithuania, with its sinkholes, springs, and sacred birch groves, was a significant cult site in Baltic tradition. The area's unusual geography — ground that opens unexpectedly — was associated with Velnias and the entrance to the underworld.",
    lt: "Karsto kraštovaizdis aplink Biržus Šiaurės Lietuvoje, su savo įgriuvomis, šaltiniais ir šventomis beržų giraitėmis, buvo svarbus kulto centras baltų tradicijoje. Neįprasta teritorijos geografija — žemė, kuri netikėtai atsiveria — buvo siejama su Velniu ir įėjimu į požemio pasaulį.",
    lv: "Karsta ainava ap Biržiem Lietuvas ziemeļos ar savām bedres, avotiem un svētajām bērzu birzīm bija nozīmīga kulta vieta baltu tradīcijā. Apvidus neparastā ģeogrāfija — zeme, kas netikēti atveras — bija saistīta ar Velni un ieeju pazemes pasaulē.",
  },
  siteType: "Sacred groves",
  aura: "green",
  deity: "velnias",
  significance: {
    en: "The sinkholes (karstic depressions) were considered portals to the underworld realm of Velnias. Offerings of dairy products, grain, and small figurines were deposited in the sinkholes as petitions to the dead. The birch groves surrounding the depressions were sacred boundary markers.",
    lt: "Įgriuvos (karsto įdubimai) buvo laikomos vartais į Velnio požemio valdas. Pieno produktų, grūdų ir mažų figūrėlių aukos buvo dedamos į įgriuvas kaip prašymai mirusiesiems. Beržų giraitės aplink įdubes buvo šventieji ribų ženklai.",
    lv: "Iedobes (karstas ieplakas) tika uzskatītas par vārtiem uz Velna pazemes valstību. Piena produktu, graudu un mazu figūriņu ziedojumus noguldīja iedobēs kā lūgumus mirušajiem. Bērzu birzes ap iedobēm bija svētas robežzīmes.",
  },
  tribe: { en: "Lithuanians (Northern Aukštaitians)", lt: "Lietuviai (Šiaurės aukštaičiai)", lv: "Lietuvieši (Ziemeļu augštaiši)" },
  period: { en: "Pre-Christian / Folk Tradition", lt: "Ikikrikščioniška / Tautosakinė tradicija", lv: "Pirmskristīgā / Folkloras tradīcija" },
  references: [
    "Vaitkevičius: Senosios Lietuvos šventvietės – Aukštaitija",
    "Jonas Balys: Lietuvių mitologiškos sakmės",
    "Norbertas Vėlius: Baltų religijos ir mitologijos šaltiniai",
    "Lietuvos kultūros vertybių registras / VLE: Biržai Sacred Grove (https://kvr.kultura.lt/)"
  ],
};

export const daugmaleHillfortMeta: LocationMeta = {
  id: "daugmale-hillfort",
  name: {
    en: "Daugmale Ancient Center",
    lt: "Daugmalės senovės centras",
    lv: "Daugmales senovisko centrs",
  },
  coordinates: [56.87, 24.06],
  region: "Latvia",
  description: {
    en: "Daugmale, on the lower Daugava River near Riga, was one of the most important centers of pre-Christian Latvian spiritual and commercial life. Its hilltop commanded a view of the river delta and was a site of seasonal gatherings, trade, and ritual.",
    lt: "Daugmalė, žemupio Dauguvos upėje netoli Rygos, buvo vienas svarbiausių ikikrikščioniškojo latvių dvasinio ir komercinio gyvenimo centrų. Kalvos viršūnė valdė vaizdą į upės deltą ir buvo sezoninių susibūrimų, prekybos ir ritualų vieta.",
    lv: "Daugmale, uz lejteces Daugavas netālu no Rīgas, bija viens no nozīmīgākajiem pirmskristīgās latviešu garīgās un komerciālās dzīves centriem. Paugura virsotne dominēja pār upes deltas skatu un bija sezonālo pulcēšanās, tirdzniecības un rituālu vieta.",
  },
  siteType: "Communal feast sites",
  aura: "amber",
  deity: "dievas",
  significance: {
    en: "Extensive archaeological finds at Daugmale include amber artifacts, ritual deposits, and evidence of communal feasts. The site functioned as a seasonal gathering point for Baltic tribes exchanging goods and conducting religious ceremonies under the supervision of priests (vaidilai).",
    lt: "Platūs archeologiniai radiniai Daugmalėje apima gintaro artefaktus, ritualinius indėlius ir bendruomeninių puotų įrodymus. Vietovė funkcionavo kaip sezoninis baltų genčių susirinkimo taškas, kuriame buvo keičiamasi prekėmis ir vedamos religinės ceremonijos prižiūrint kunigams (vaidilai).",
    lv: "Plaši arheoloģiskie atradumi Daugmalē ietver dzintara artefaktus, rituālos noguldījumus un kopienas mielastu liecības. Vieta funkcionēja kā sezonāls baltu cilšu pulcēšanās punkts, kur apmainījās ar precēm un veica reliģiskās ceremonijas priesteru (vaidilai) uzraudzībā.",
  },
  tribe: { en: "Latvians / Livonians", lt: "Latviai / Livai", lv: "Latvieši / Lībieši" },
  period: { en: "7th–12th Century", lt: "VII–XII a.", lv: "7.–12. gadsimts" },
  references: [
    "Mugurēvičs: Archaeology of Medieval Latvia",
    "Urtāns: Latvijas senā svētvietas",
    "Šnore: Daugmale un tās vieta Latvijas aizvēsturē",
    "Latvijas Nacionālā enciklopēdija / Pilskalni: Daugmale Ancient Center (https://enciklopedija.lv/skirklis/Daugmale%20Ancient%20Center)"
  ],
};

export const zuvintasWetlandMeta: LocationMeta = {
  id: "zuvintas-wetland",
  name: {
    en: "Žuvintas Sacred Wetland",
    lt: "Žuvinto šventoji pelkė",
    lv: "Žuvinto svētais purvs",
  },
  coordinates: [54.36, 23.63],
  region: "Lithuania",
  description: {
    en: "Lake Žuvintas and the surrounding wetlands in Dzūkija (southern Lithuania) form one of the oldest protected natural sanctuaries in the Baltic region. Rich in waterfowl and amber-colored bog water, the site was associated with Laima and the prophetic powers of birds.",
    lt: "Žuvinto ežeras ir aplinkinės pelkės Dzūkijoje (pietų Lietuvoje) yra viena seniausių saugomų gamtos šventovių Baltijos regione. Turtinga vandens paukščiais ir gintarinės spalvos durpyno vandeniu, vietovė buvo siejama su Laima ir pranašiškomis paukščių galiomis.",
    lv: "Žuvinto ezers un apkārtējie purvi Dzūkijā (Lietuvas dienvidos) veido vienu no vecākajām aizsargātajām dabas svētvietām Baltijas reģionā. Bagāts ūdensputniem un dzintara krāsas purva ūdeni, vieta bija saistīta ar Laimu un putnu pravietiskajām spējām.",
  },
  siteType: "Springs, rivers, lakes with cult significance",
  aura: "mist",
  deity: "laima",
  significance: {
    en: "Augury from waterfowl flight patterns was a traditional practice here. Women gathered at the lake shore in spring to observe the arrival of migratory birds, reading the omens for the agricultural year. The bog was also associated with the souls of the dead in Dzūkian tradition.",
    lt: "Vandens paukščių skrydžio modelių augurija buvo tradicinė praktika čia. Moterys rinkosi prie ežero kranto pavasarį stebėti klajoklių paukščių atskridimą, skaitydamos žemės ūkio metų ženklus. Pelkė taip pat buvo siejama su mirusiųjų sielomis Dzūkijos tradicijoje.",
    lv: "Ūdensputnu lidojuma modeļu augurija bija tradicionāla prakse šeit. Sievietes pulcējās pie ezera krasta pavasarī, lai novērotu migrējošo putnu ierašanos, lasot lauksaimniecības gada zīmes. Purvs bija saistīts arī ar mirušo dvēselēm Dzūkijas tradīcijā.",
  },
  tribe: { en: "Lithuanians (Dzukians)", lt: "Lietuviai (Dzūkai)", lv: "Lietuvieši (Dzūki)" },
  period: { en: "Pre-Christian / Folk Tradition", lt: "Ikikrikščioniška / Tautosakinė tradicija", lv: "Pirmskristīgā / Folkloras tradīcija" },
  references: [
    "Jonas Balys: Lietuvių mitologiškos sakmės",
    "Dundulienė: Pagonybė Lietuvoje",
    "Norbertas Vėlius: Baltų religijos ir mitologijos šaltiniai",
    "Lietuvos kultūros vertybių registras / VLE: Žuvintas Sacred Wetland (https://kvr.kultura.lt/)"
  ],
};

export const heiligenbeilGroveMeta: LocationMeta = {
  id: "heiligenbeil-grove",
  name: {
    en: "Heiligenbeil Sacred Grove",
    lt: "Heiligenbeilo šventoji giraitė",
    lv: "Heiligenbeiles svētā birzs",
  },
  coordinates: [54.63, 19.9],
  region: "Old Prussia",
  description: {
    en: "Heiligenbeil (modern Mamonovo, Kaliningrad Oblast) was a major sacred site of the Old Prussians, known to medieval chroniclers as a center of Baltic paganism in Sambia. The name 'Holy Axe' (German: heilige Beil) may refer to the Prussian thunder cult of Perkūnas and his sacred instrument.",
    lt: "Heiligenbeilis (šiuolaikinis Mamonovas, Kaliningrado sritis) buvo pagrindinis senųjų prūsų šventovė, žinoma viduramžių kronikų rašytojams kaip baltų pagoniškumo centras Semboje. Pavadinimas 'Šventasis kirvis' (vok.: heilige Beil) gali nurodyti prūsų griaustinio kultą Perkūnui ir jo šventajam instrumentui.",
    lv: "Heiligenbeile (mūsdienu Mamonovs, Kaļiņingradas apgabals) bija nozīmīga senprūšu svētvieta, ko viduslaiku hronistu raksti pazīst kā baltu pagānisma centru Sambijā. Nosaukums 'Svētais cirvis' (vācu: heilige Beil) var attiekties uz prūšu pērkona kultu Pērkona un viņa svētajam instrumentam.",
  },
  siteType: "Sacrifice / offering sites",
  aura: "amber",
  deity: "perkunas",
  significance: {
    en: "Medieval chronicles record the site as a place of seasonal animal sacrifice and communal feasts. The proximity to the Baltic coast made it a node on the amber trade route, and amber offerings were made at the sacred grove. The site was destroyed during the Teutonic Knights' conquest of Prussia.",
    lt: "Viduramžių kronikos fiksuoja vietovę kaip sezoninių gyvūnų aukojimų ir bendruomeninių puotų vietą. Artumas prie Baltijos jūros pakrantės padarė jį mazgu gintaro prekybos kelyje, o gintaro aukos buvo aukojamos šventojoje giraitėje. Vietovė buvo sunaikinta Kryžiuočių ordino konkysto metu.",
    lv: "Viduslaiku hronikas atzīmē vietu kā sezonālo dzīvnieku upurēšanas un kopienas mielastu vietu. Tuvums Baltijas jūras krastam padarīja to par mezglu dzintara tirdzniecības ceļā, un dzintara ziedojumi tika ziedoti svētajā birzī. Vieta tika iznīcināta Vācu ordeņa Prūsijas iekarošanas laikā.",
  },
  tribe: { en: "Old Prussians (Sambians)", lt: "Senprūsai (Sembai)", lv: "Senprūši (Sambieši)" },
  period: { en: "Pre-Christian / 13th Century Records", lt: "Ikikrikščioniška / XIII a. šaltiniai", lv: "Pirmskristīgā / 13. gadsimta avoti" },
  references: [
    "Peter of Dusburg: Chronica Terrae Prussiae (c. 1326)",
    "Simon Grunau: Preussische Chronik (c. 1526)",
    "Boockmann: The Teutonic Order in Prussia",
    "Visuotinė lietuvių enciklopedija: Heiligenbeil Sacred Grove (https://www.vle.lt/straipsnis/heiligenbeil-grove/)"
  ],
};

export const honedaSanctuaryMeta: LocationMeta = {
  id: "honeda-sanctuary",
  name: {
    en: "Honeda Prussian Sanctuary",
    lt: "Honedos prūsų šventovė",
    lv: "Honedas prūšu svētvieta",
  },
  coordinates: [54.05, 21.45],
  region: "Old Prussia",
  description: {
    en: "Honeda (sometimes Honedis) was an important sacred forest grove of the Old Prussian tribe in Galindian territory, mentioned in 13th-century Teutonic chronicles as a major pagan sanctuary where the god Curcho was venerated alongside fire and oak rituals.",
    lt: "Honeda (kartais Honedis) buvo svarbi senųjų prūsų genties šventoji miško giraitė Galindinų teritorijoje, minima XIII a. Kryžiuočių kronikose kaip pagrindinė pagonių šventovė, kur dievas Curcho buvo gerbiamas kartu su ugnies ir ąžuolo ritualais.",
    lv: "Honeda (dažreiz Honedis) bija svarīga senprūšu cilts svētā meža birze Galindiesu teritorijā, kas minēta 13. gadsimta Vācu ordeņa hronikās kā galvenā pagānu svētvieta, kur dievs Kurcho tika godināts kopā ar uguns un ozola rituāliem.",
  },
  siteType: "Sacred groves",
  aura: "green",
  deity: "perkunas",
  significance: {
    en: "Honeda was described by Teutonic chroniclers as a sacred grove with a perpetual fire tended by priests. Tribal assemblies and seasonal sacrifices were performed here. The site represents the Galindian variant of the widespread Baltic sacred oak and fire cult.",
    lt: "Honeda buvo aprašyta Kryžiuočių kronikų rašytojų kaip šventa giraitė su amžina ugnimi, kurią kūreno kunigai. Čia buvo rengiami genčių susirinkimai ir sezoniniai aukojimai. Vietovė atspindi Galindinų variantą plačiai paplitusio baltų šventojo ąžuolo ir ugnies kulto.",
    lv: "Honeda tika aprakstīta Vācu ordeņa hronistu kā svēta birze ar mūžīgu uguni, ko kopj priesteri. Šeit notika cilts sapulces un sezonālie upurējumi. Vieta pārstāv Galindiesu variantu plaši izplatītā baltu svētā ozola un uguns kultā.",
  },
  tribe: { en: "Old Prussians (Galindians)", lt: "Senprūsai (Galindai)", lv: "Senprūši (Galindieši)" },
  period: { en: "Pre-Christian / 13th Century Records", lt: "Ikikrikščioniška / XIII a. šaltiniai", lv: "Pirmskristīgā / 13. gadsimta avoti" },
  references: [
    "Peter of Dusburg: Chronica Terrae Prussiae (c. 1326)",
    "Hartknoch: Alt und Neues Preussen (1684)",
    "Marija Gimbutas: The Balts (1963)",
    "Visuotinė lietuvių enciklopedija: Honeda Prussian Sanctuary (https://www.vle.lt/straipsnis/honeda-sanctuary/)"
  ],
};

export const panevezysSpringsMeta: LocationMeta = {
  id: "panevezys-springs",
  name: {
    en: "Panevėžys Valley Springs",
    lt: "Panevėžio slėnio šaltiniai",
    lv: "Panevēžas ielejas avoti",
  },
  coordinates: [55.73, 24.36],
  region: "Lithuania",
  description: {
    en: "The spring-rich valley of the Nevėžis River at Panevėžys was a sacred water site in northern Lithuanian tradition. Multiple spring sources were associated with different healing deities and fates, and the river bend was used for seasonal rites of purification.",
    lt: "Šaltiniais turtingas Nevėžio upės slėnis ties Panevėžiu buvo šventoji vandens vieta šiaurinėje lietuvių tradicijoje. Keli šaltinių šaltiniai buvo siejami su skirtingomis gydančiomis dievybėmis ir likimais, o upės posūkis buvo naudojamas sezoninėms apsivalymo apeigoms.",
    lv: "Avotiem bagātā Nevēžio upes ieleja pie Panevēžas bija svēta ūdens vieta Lietuvas ziemeļu tradīcijā. Vairāki avotu šaltieni bija saistīti ar dažādiem dziedinošiem dieviem un likteņiem, un upes līkums tika izmantots sezonāliem šķīstīšanās rituāliem.",
  },
  siteType: "Sacred springs",
  aura: "sky",
  deity: "laima",
  significance: {
    en: "Spring waters were considered 'fate-water' (likimingas vanduo) — water that carried the blessings or curses of fate spirits. Women visited specific springs on the eve of major calendar festivals to divine personal futures and seek healing for illness.",
    lt: "Šaltinio vandenys buvo laikomi 'likimingas vanduo' (likimo vanduo) — vandeniu, nešančiu likimo dvasių palaiminimus ar prakeikimus. Moterys lankydavosi konkrečiuose šaltiniuose svarbių kalendorinių švenčių išvakarėse, spėdamos asmenines ateities ir ieškodamos gydymo nuo ligų.",
    lv: "Avota ūdeņi tika uzskatīti par 'likteņūdeni' (likimingas vanduo) — ūdeni, kas nesa likteņa garu svētības vai lāstus. Sievietes apmeklēja konkrētus avotus lielo kalendāra svētku priekšvakarā, lai pareģotu personīgo nākotni un meklētu dziedināšanu no slimībām.",
  },
  tribe: { en: "Lithuanians (Northern Aukštaitians)", lt: "Lietuviai (Šiaurės aukštaičiai)", lv: "Lietuvieši (Ziemeļu augštaiši)" },
  period: { en: "Pre-Christian / Folk Tradition", lt: "Ikikrikščioniška / Tautosakinė tradicija", lv: "Pirmskristīgā / Folkloras tradīcija" },
  references: [
    "Jonas Balys: Lietuvių mitologiškos sakmės",
    "Norbertas Vėlius: Baltų religijos ir mitologijos šaltiniai",
    "Dundulienė: Pagonybė Lietuvoje",
    "Lietuvos kultūros vertybių registras / VLE: Panevėžys Valley Springs (https://kvr.kultura.lt/)"
  ],
};

export const sambiaPeninsulaShrineMeta: LocationMeta = {
  id: "sambia-peninsula-shrine",
  name: {
    en: "Sambia Peninsula Amber Shrine",
    lt: "Sembos pusiasalio gintaro šventovė",
    lv: "Sambijas pussalas dzintara svētvieta",
  },
  coordinates: [54.85, 20.4],
  region: "Old Prussia",
  description: {
    en: "The Sambia (Zemland) Peninsula in Old Prussia was the world's greatest source of amber and a sacred landscape for Baltic peoples. The amber-rich coast from Königsberg to Palmniken (Yantarny) was considered a dwelling place of gods and spirits, where the tears of Saulė (the Sun goddess) washed ashore.",
    lt: "Semba (Žemlandas) pusiasalis Senojoje Prūsijoje buvo didžiausias pasaulio gintaro šaltinis ir šventasis kraštovaizdis baltų tautoms. Gintaru turtinga pakrantė nuo Karaliaučiaus iki Palmnikeno (Jantarny) buvo laikoma dievų ir dvasių buveine, kur Saulės deivės ašaros plovė krantą.",
    lv: "Sambijas (Žemļandes) pussala Senprūsijā bija pasaules lielākais dzintara avots un svēts ainaviskais objekts baltu tautām. Dzintariem bagātais krasts no Kēnigsbergas līdz Palmnīkenai (Jantarny) tika uzskatīts par dievu un garu mājvietu, kur Saules dievietes asaras skāla krastu.",
  },
  siteType: "Sacrifice / offering sites",
  aura: "amber",
  deity: "saule",
  significance: {
    en: "Amber was the most sacred material in Baltic religion, believed to be the crystallized tears or ornaments of the Sun goddess Saulė. The coastal sites of Sambia were pilgrimage points where amber was collected as a gift from the gods and ceremonial deposits of amber were made in return.",
    lt: "Gintaras buvo švenčiausia medžiaga baltų religijoje, tikima, kad tai Saulės deivės sukietėjusios ašaros arba papuošalai. Sembos pakrantės vietos buvo piligrimystės taškai, kur gintaras buvo renkamas kaip dovana iš dievų, o atsakant buvo daromos ceremoninės gintaro aukos.",
    lv: "Dzintars bija svētākais materiāls baltu reliģijā, uzskatīts par Saules dievietes kristalizētajām asarām vai rotaslietām. Sambijas krasta vietas bija svētceļojumu punkti, kur dzintars tika savākts kā dievu dāvana un apmaiņā tika veikti ceremoniāli dzintara noguldījumi.",
  },
  tribe: { en: "Old Prussians (Sambians)", lt: "Senprūsai (Sembai)", lv: "Senprūši (Sambieši)" },
  period: { en: "Pre-Christian / Amber Age through Medieval", lt: "Ikikrikščioniška / Gintaro amžius iki viduramžių", lv: "Pirmskristīgā / Dzintara laikmets līdz viduslaikiem" },
  references: [
    "Matthäus Praetorius: Deliciae Prussicae (c. 1690)",
    "Peter of Dusburg: Chronica Terrae Prussiae (c. 1326)",
    "Marija Gimbutas: The Balts (1963)",
    "Cynthia Eller: Amber Cult and Baltic Paganism",
    "Visuotinė lietuvių enciklopedija: Sambia Peninsula Amber Shrine (https://www.vle.lt/straipsnis/sambia-peninsula-shrine/)"
  ],
};

export const vidoAkmuoMeta: LocationMeta = {
  id: "vido-akmuo",
  name: {
    en: "Vido Stone",
    lt: "Vido akmuo",
    lv: "Vido akmens",
  },
  coordinates: [54.6865, 25.3524],
  region: "Lithuania",
  description: {
    en: "A massive granite gneiss boulder split in half, located in the Pūčkoriai forest within Pavilniai Regional Park. Officially protected as a state geological monument.",
    lt: "Masyvus perpus skilęs granito gneiso riedulys, esantis Pūčkorių miške Pavilnių regioniniame parke. Oficialiai saugomas kaip valstybinis geologinis paminklas.",
    lv: "Milzīgs uz pusēm sašķelts granīta gneisa laukakmens, kas atrodas Pūčkori mežā Pāvilnu reģionālajā parkā. Oficiāli aizsargāts kā valsts ģeoloģijas piemineklis.",
  },
  siteType: "Ritual stones",
  aura: "moss",
  deity: "zemyna",
  significance: {
    en: "The central natural erratic of the Vilnia river valley, representing the raw geological power of the earth.",
    lt: "Centrinis Vilnios upės slėnio riedulys, reprezentuojantis pirminę žemės geologinę galią.",
    lv: "Centrālais Viļņas upes ielejas laukakmens, kas reprezentē zemes pirmatnējo ģeoloģisko spēku.",
  },
  tribe: { en: "Lithuanians", lt: "Lietuviai", lv: "Lietuvieši" },
  period: { en: "Glacial Erratic / Protected 2022", lt: "Ledynmetis / Saugomas nuo 2022 m.", lv: "Ledus laikmets / Aizsargāts kopš 2022. gada" },
  references: [
    "State Geotopes Database of Lithuania",
    "Pavilniai Regional Park Directorate",
    "Lietuvos kultūros vertybių registras / VLE: Vido Stone (https://kvr.kultura.lt/)"
  ],
};

export const puckoriuAukurasMeta: LocationMeta = {
  id: "puckoriu-aukuras",
  name: {
    en: "Pūčkoriai Hillfort Fire Altar",
    lt: "Pūčkorių piliakalnio aukuras",
    lv: "Pūčkori pilskalna ugunsaltāris",
  },
  coordinates: [54.6881, 25.3615],
  region: "Lithuania",
  description: {
    en: "A modern ceremonial fire altar built by Baltic neopagans (Romuva) on top of the ancient Pūčkoriai Hillfort, which dates from the 1st millennium BC to the 14th century AD.",
    lt: "Šiuolaikinis apeiginis aukuras, įrengtas baltų neopagonių (Romuvos) ant senovinio Pūčkorių piliakalnio, datuojamo nuo I tūkst. pr. m. e. iki XIV a. po m. e.",
    lv: "Mūsdienu ceremoniālais ugunsaltāris, ko baltu neopagāni (Romuva) uzbūvējuši senā Pūčkori pilskalna galotnē, kas datēts no 1. tūkstošgades p.m.e. līdz 14. gadsimtam m.e.",
  },
  siteType: "Sacrifice / offering sites",
  aura: "amber",
  deity: "gabija",
  significance: {
    en: "Used for seasonal fire rituals, singing dainas, and making symbolic offerings of grain and mead to honor the ancient Baltic deities.",
    lt: "Naudojamas sezoninėms ugnies apeigoms, dainų dainavimui ir simbolinėms grūdų bei midaus aukoms, pagerbiant senovės baltų dievybes.",
    lv: "Izmantots sezonāliem uguns rituāliem, dainu dziedāšanai un simboliskām graudu un alus/miesta dāvanām, godinot senos baltu dievus.",
  },
  tribe: { en: "Lithuanians (Aukštaičiai)", lt: "Aukštaičiai", lv: "Lietuvieši (Augštaieši)" },
  period: { en: "Ancient Hillfort / Modern Romuva Rituals", lt: "Senovinis piliakalnis / Šiuolaikinės Romuvos apeigos", lv: "Senais pilskalns / Mūsdienu Romuvas rituāli" },
  references: [
    "Vykintas Vaitkevičius: Senosios Lietuvos šventvietės",
    "Romuva Community Archives (romuva.lt)",
    "Lietuvos kultūros vertybių registras / VLE: Pūčkoriai Hillfort Fire Altar (https://kvr.kultura.lt/)"
  ],
};



export const dzukstePienavaKurbadsMeta: LocationMeta = {
  id: "dzukste-pienava-kurbads",
  name: {
    en: "Džūkste–Pienava Folktale Landscape",
    lt: "Džūkste–Pienavos pasakų kraštovaizdis",
    lv: "Džūkstes–Pienavas pasaku ainava",
  },
  coordinates: [56.79, 23.25],
  region: "Latvia",
  description: {
    en: "Semigallian countryside around Džūkste and Pienava where Ansis Lerhis-Puškaitis recorded the long Kurbads cycle featuring a meadow-owning Sumpurnis.",
    lt: "Žiemgalos kraštas aplink Džūkstę ir Pienavą, kur Ansis Lerhis-Puškaitis užrašė ilgąjį Kurbado ciklą su pievas valdančiu Sumpurniu.",
    lv: "Zemgales apvidus ap Džūksti un Pienavu, kur Ansis Lerhis-Puškaitis pierakstīja garo Kurbada ciklu ar pļavu saimnieku sumpurni.",
  },
  siteType: "Legendary creation sites",
  aura: "moss",
  deity: "sumpurnis",
  significance: {
    en: "Primary recorded arena for Sumpurnis as a named antagonist; later etched by Rihards Zariņš as Kurbads un sumpurnis (1908–1911).",
    lt: "Pagrindinė užrašyta arena, kur Sumpurnis pasirodo kaip vardu įvardytas antagonistas; vėliau įamžinta Rihardo Zariņo oforte Kurbads un sumpurnis (1908–1911).",
    lv: "Galvenā pierakstītā aina, kur sumpurnis parādās kā vārdā saukts antagonists; vēlāk iecirsts Riharda Zariņa ofortā Kurbads un sumpurnis (1908–1911).",
  },
  tribe: { en: "Semigallians / Latvians", lt: "Žiemgaliai / Latviai", lv: "Zemgaļi / Latvieši" },
  period: { en: "Recorded 1891 (Lerhis-Puškaitis)", lt: "Užrašyta 1891 m. (Lerhis-Puškaitis)", lv: "Pierakstīts 1891 (Lerhis-Puškaitis)" },
  references: [
    "Ansis Lerhis-Puškaitis: Latviešu tautas pasakas (1891)",
    "Ķēves dēls Kurbads cycle texts",
    "https://satori.lv/article/keves-dels-kurbads",
  ],
};

export const vecpiebalgaAtu327aMeta: LocationMeta = {
  id: "vecpiebalga-atu327a",
  name: {
    en: "Vecpiebalga Oven-Escape Tale Landscape",
    lt: "Vecpiebalgos krosnies išsigelbėjimo pasakos kraštas",
    lv: "Vecpiebalgas krāsns-izbēgšanas pasaku ainava",
  },
  coordinates: [57.06, 25.82],
  region: "Latvia",
  description: {
    en: "Vidzeme parish where the ATU 327A tale Cilvēku bērni pie sumpurņiem was recorded: fattened girl, oven trick, ash-filled reverse shoes.",
    lt: "Vidžemės parapija, kur užrašyta ATU 327A pasaka Cilvēku bērni pie sumpurņiem: penima mergaitė, krosnies gudrybė, pelenais pripildyti atvirkšti batai.",
    lv: "Vidzemes pagasts, kur pierakstīta ATU 327A pasaka Cilvēku bērni pie sumpurņiem: nobarota meitene, krāsns triks, pelniem pildītas otrādi kurpes.",
  },
  siteType: "Legendary creation sites",
  aura: "moss",
  deity: "sumpurnis",
  significance: {
    en: "Key Šmits / Lerhis-Puškaitis provenance for the oven-escape cycle (LP VII, I, 998).",
    lt: "Pagrindinė Šmito / Lerhio-Puškaičio provenencija krosnies išsigelbėjimo ciklui (LP VII, I, 998).",
    lv: "Galvenā Šmita / Lerha-Puškaiša provenience krāsns-izbēgšanas ciklam (LP VII, I, 998).",
  },
  tribe: { en: "Latvians (Vidzeme)", lt: "Latviai (Vidžemė)", lv: "Latvieši (Vidzeme)" },
  period: { en: "19th–early 20th c. folklore collection", lt: "XIX–XX a. pr. tautosakos rinkimas", lv: "19.–20. gs. sāk. folkloras vākšana" },
  references: [
    "Pēteris Šmits: Latviešu pasakas un teikas — Cilvēku bērni pie sumpurņiem",
    "http://valoda.ailab.lv/folklora/pasakas/gr03/088p.htm",
  ],
};

export const cesvaineSumpurnuZemeMeta: LocationMeta = {
  id: "cesvaine-sumpurnu-zeme",
  name: {
    en: "Cesvaine — Land of Dogsnouts Beliefs",
    lt: "Cesvainė — šunsnukių žemės tikėjimai",
    lv: "Cesvaine — Sumpurņu zemes ticējumi",
  },
  coordinates: [56.97, 26.32],
  region: "Latvia",
  description: {
    en: "Vidzeme town linked to Šmits belief texts on Sumpurņu zeme: dog-snout people, bark-speech, and paired one-limbed runners who move like the wind.",
    lt: "Vidžemės miestas, siejamas su Šmito tikėjimais apie Sumpurņu zeme: šunsnukiai, lojimas ir poromis bėgantys vienakojai kaip vėjas.",
    lv: "Vidzemes pilsēta, saistīta ar Šmita ticējumiem par Sumpurņu zemi: suņpurni, riešana un pāros skrienoši vienkāji kā vējš.",
  },
  siteType: "Legendary creation sites",
  aura: "mist",
  deity: "sumpurnis",
  significance: {
    en: "J. Karps / Šmits belief texts (LP VII, I, 994,1) describing the dogsnout land.",
    lt: "J. Karpo / Šmito tikėjimų tekstai (LP VII, I, 994,1) apie šunsnukių žemę.",
    lv: "J. Karpa / Šmita ticējumu teksti (LP VII, I, 994,1) par sumpurņu zemi.",
  },
  tribe: { en: "Latvians (Vidzeme)", lt: "Latviai (Vidžemė)", lv: "Latvieši (Vidzeme)" },
  period: { en: "19th–early 20th c. belief collection", lt: "XIX–XX a. pr. tikėjimų rinkimas", lv: "19.–20. gs. sāk. ticējumu vākšana" },
  references: [
    "Pēteris Šmits: Latviešu tautas ticējumi — Sumpurņi",
    "http://valoda.ailab.lv/folklora/pasakas/gr15/15E0101.htm",
    "http://valoda.ailab.lv/folklora/ticejumi/sumpurni.htm",
  ],
};

export const gulbeneTicejumiMeta: LocationMeta = {
  id: "gulbene-ticejumi",
  name: {
    en: "Gulbene Sumpurņi Belief Provenance",
    lt: "Gulbenės sumpurņių tikėjimų provenencija",
    lv: "Gulbenes sumpurņu ticējumu provenience",
  },
  coordinates: [57.18, 26.75],
  region: "Latvia",
  description: {
    en: "NE Vidzeme town cited in Šmits ticējumi entries on sumpurņi (LTT ~28992–28993; J. Banga).",
    lt: "Šiaurės rytų Vidžemės miestas, minimas Šmito ticējumi įrašuose apie sumpurņius (LTT ~28992–28993; J. Banga).",
    lv: "ZA Vidzemes pilsēta, minēta Šmita ticējumu ierakstos par sumpurņiem (LTT ~28992–28993; J. Banga).",
  },
  siteType: "Legendary creation sites",
  aura: "moss",
  deity: "sumpurnis",
  significance: {
    en: "Closest major town to the Alūksne area with attested belief texts — a folklore provenance, not a cult shrine.",
    lt: "Artimiausias didesnis miestas Alūksnės apylinkėms su patvirtintais tikėjimų tekstais — tautosakos provenencija, ne kulto šventykla.",
    lv: "Tuvākā lielāka pilsēta Alūksnes apkaimei ar apliecinātiem ticējumu tekstiem — folkloras provenience, ne kulta svētnīca.",
  },
  tribe: { en: "Latvians (Vidzeme)", lt: "Latviai (Vidžemė)", lv: "Latvieši (Vidzeme)" },
  period: { en: "19th–early 20th c. belief collection", lt: "XIX–XX a. pr. tikėjimų rinkimas", lv: "19.–20. gs. sāk. ticējumu vākšana" },
  references: [
    "Pēteris Šmits: Latviešu tautas ticējumi — Sumpurņi",
    "http://valoda.ailab.lv/folklora/ticejumi/sumpurni.htm",
  ],
};

export const raunaSumpurneneMeta: LocationMeta = {
  id: "rauna-sumpurnene",
  name: {
    en: "Rauna (Ronneburg) Sumpurnene Attestation",
    lt: "Raunos (Ronneburg) Sumpurnene paliudijimas",
    lv: "Raunas (Ronneburg) sumpurnenes liecība",
  },
  coordinates: [57.33, 25.61],
  region: "Latvia",
  description: {
    en: "Vidzeme locality where Mühlenbachs–Endzelīns cites sumpurnene from Pas. III, 491 (Rauna / Ronneburg area).",
    lt: "Vidžemės vietovė, kur Mühlenbachs–Endzelīns cituoja sumpurnene iš Pas. III, 491 (Raunos / Ronneburgo apyl.).",
    lv: "Vidzemes apvidus, kur Mīlenbachs–Endzelīns citē sumpurnene no Pas. III, 491 (Raunas / Ronneburgas puse).",
  },
  siteType: "Legendary creation sites",
  aura: "mist",
  deity: "sumpurnis",
  significance: {
    en: "Lexical-folklore attestation of the female dogsnout form in Vidzeme.",
    lt: "Leksikos–tautosakos paliudijimas apie moteriškąją šunsnukio formą Vidžemėje.",
    lv: "Leksikas–folkloras liecība par sieviešu kārtas suņpurna formu Vidzemē.",
  },
  tribe: { en: "Latvians (Vidzeme)", lt: "Latviai (Vidžemė)", lv: "Latvieši (Vidzeme)" },
  period: { en: "19th c. dictionary / tale citation", lt: "XIX a. žodyno / pasakos citata", lv: "19. gs. vārdnīcas / pasakas citāts" },
  references: [
    "Mühlenbachs–Endzelīns: ME III sùmpur̂nis / sumpurnene",
    "https://mev.tezaurs.lv/sumpurnis",
  ],
};

export const bauskaBeltCurseMeta: LocationMeta = {
  id: "bauska-belt-curse",
  name: {
    en: "Bauska Belt-Curse Provenance",
    lt: "Bauskos diržo kerų provenencija",
    lv: "Bauskas jostas burvestības provenience",
  },
  coordinates: [56.41, 24.19],
  region: "Latvia",
  description: {
    en: "Semigallian district linked to the sorcerer’s belt curse that turns people into sumpurņi or vilkači (LTT ~3902; G. Pols).",
    lt: "Žiemgalos apskritis, siejama su burtininko diržo kerais, paverčiančiais žmones sumpurņiais ar vilkačiais (LTT ~3902; G. Pols).",
    lv: "Zemgales apgabals, saistīts ar burvju jostas burvestību, kas pārvērš cilvēkus par sumpurņiem vai vilkačiem (LTT ~3902; G. Pols).",
  },
  siteType: "Legendary creation sites",
  aura: "amber",
  deity: "sumpurnis",
  significance: {
    en: "Documents the werewolf-overlap transformation rite: the belt must be untied or torn to break the spell.",
    lt: "Dokumentuoja vilkolakių sutapimo virsmo apeigą: diržą reikia atrišti ar perplėšti, kad kerai nutrūktų.",
    lv: "Dokumentē vilkaču pārklāšanās pārvērtības rituālu: josta jāatraisa vai jāpārplēš, lai burvestība beigtos.",
  },
  tribe: { en: "Semigallians / Latvians", lt: "Žiemgaliai / Latviai", lv: "Zemgaļi / Latvieši" },
  period: { en: "19th–early 20th c. belief collection", lt: "XIX–XX a. pr. tikėjimų rinkimas", lv: "19.–20. gs. sāk. ticējumu vākšana" },
  references: [
    "Pēteris Šmits: Latviešu tautas ticējumi — burvji (LTT ~3902)",
    "http://valoda.ailab.lv/folklora/ticejumi/burvj.htm",
    "https://lv.wikipedia.org/wiki/Sumpurnis",
  ],
};

export const kronvaldaParksMaursMeta: LocationMeta = {
  id: "kronvalda-parks-maurs",
  name: {
    en: "Kronvalda Park — Maurs Fountain Group",
    lt: "Kronvaldo parkas — Mauro fontano grupė",
    lv: "Kronvalda parks — Maura strūklakas grupa",
  },
  coordinates: [56.96, 24.11],
  region: "Latvia",
  description: {
    en: "Riga park site of Rihards Maurs’s 1933 artificial-stone fountain sculptures Sumpurnis, Bārenīte, and Mātesmeita — a modern fairy-tale monument, not a folk cult shrine.",
    lt: "Rygos parko vieta, kur 1933 m. Rihards Maurs pastatė dirbtinio akmens fontano skulptūras Sumpurnis, Bārenīte ir Mātesmeita — šiuolaikinis pasakų paminklas, ne tautosakos kulto šventykla.",
    lv: "Rīgas parka vieta, kur 1933. gadā Rihards Maurs uzcēla mākslīgā akmens strūklakas skulptūras Sumpurnis, Bārenīte un Mātesmeita — mūsdienu pasaku piemineklis, ne tautas kulta svētnīca.",
  },
  siteType: "Legendary creation sites",
  aura: "amber",
  deity: "sumpurnis",
  significance: {
    en: "Twentieth-century urban reception of the dogsnout figure in Latvian public art, paired with the orphan / witch-daughter tale cycle.",
    lt: "XX a. miesto recepcija šunsnukio figūrai Latvijos viešojoje dailėje, siejama su našlaitės / raganos dukters pasakų ciklu.",
    lv: "20. gadsimta pilsētas uztvere suņpurna tēlam latviešu publiskajā mākslā, saistīta ar sērdienītes / raganas meitas pasaku ciklu.",
  },
  tribe: { en: "Latvians", lt: "Latviai", lv: "Latvieši" },
  period: { en: "1933 public sculpture", lt: "1933 m. viešoji skulptūra", lv: "1933. gada publiskā skulptūra" },
  references: [
    "Latvijas Nacionālā enciklopēdija: Rihards Maurs (https://enciklopedija.lv/skirklis/170249)",
    "https://www.rigaspieminekli.lv/?id=107&lapa=piemineklis&rajons=1&zanrs=5",
  ],
};
