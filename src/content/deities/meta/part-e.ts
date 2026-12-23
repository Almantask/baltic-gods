import type { DeityMeta } from "@/types/content";

export const deklaMeta: DeityMeta = {
  slug: "dekla",
  name: "Dēkla",
  altNames: {
    en: "Dekla",
    lt: "Dėkla",
    lv: "Dēkla",
  },
  domain: "God",
  epithet: {
    en: "Guardian of the Cradle and Infant Luck",
    lt: "Šūpučio ir kūdikių laimės globėja",
    lv: "Šūpuļa un zīdaiņu laimes sargātāja",
  },
  summary: {
    en: "Dēkla is the Baltic (Kurzemian) fate goddess of newborns, cradles, and infant health. A core member of the fate triad alongside Laima and Kārta, she lays silk cloths over the cradle at birth.",
    lt: "Dēkla yra baltų (Kuršo) likimo deivė, globojanti naujagimius, šūpulius ir kūdikių sveikatą. Kartu su Laima ir Karta ji priklauso likimo triadai ir užtiesia šilko drobę virš gimstančio šūpučio.",
    lv: "Dēkla ir baltu (Kurzemes) likteņa dieviete, kas rūpējas par jaundzimušajiem, šūpuli un bērna veselību. Kopā ar Laimu un Kārtu viņa veido likteņa triādi, klājot zīda drānu pār jaundzimušo šūpuli.",
  },
  heroImage: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1600&q=80",
  overlay: "rgba(107, 156, 126, 0.26)",
  accent: "#9cc29b",
  keywords: [
    "cradle",
    "fate",
    "newborn",
    "infant luck",
    "Kurzeme",
  ],
  symbols: [
    {
      label: "Sacred symbols",
      detail: "Cradle, Silk cloth, Spindle, Silver coin",
    },
  ],
  locations: [
    {
      id: "kurzeme-cradle-spring",
      name: "Kurzeme Cradle Spring, Kuldīga",
      coordinates: [56.97, 21.96],
      region: "Latvia",
      description: "A sacred spring near Kuldīga where Kurzemian mothers and midwives washed newborn swaddling clothes and offered silver coins to Dēkla.",
      siteType: "Sacred springs",
      aura: "moss",
      deity: "dekla",
      significance: "Midwives performed the post-natal pirtsāža sauna rite here, seeking Dēkla's blessing for the baby's cradle and long health.",
    },
  ],
  gallery: [],
  materialLegacy: [
    "Pattern-woven cradle ribbons",
    "Silver post-natal sauna coins",
  ],
  regionDetails: {
    en: "Latvia (Kurzeme, Western Vidzeme)",
    lt: "Latvija (Kuršas, Vakarų Vidžemė)",
    lv: "Latvija (Kurzeme, Rietumvidzeme)",
  },
  tribe: {
    en: "Curonians, Latvians",
    lt: "Kuršiai, latviai",
    lv: "Kurši, latvieši",
  },
  period: {
    en: "Ancient Oral Tradition (Latvju dainas)",
    lt: "Archajiška tautosaka (Latvju dainas)",
    lv: "Senatnē – Latvju dainas",
  },
  references: [
    "Krišjānis Barons: Latvju dainas (1894–1915)",
    "Haralds Biezais: Die Hauptgöttinnen der alten Letten (Uppsala, 1955)",
    "Pēteris Šmits: Latviešu mitoloģija (Rīga, 1926)",
    "Visuotinė lietuvių enciklopedija: Dēkla (https://www.vle.lt/)",
    "Latvijas Nacionālā enciklopēdija: Laima (https://enciklopedija.lv/skirklis/135948)",
  ],
};

export const kartaMeta: DeityMeta = {
  slug: "karta",
  name: "Kārta",
  altNames: {
    en: "Karta",
    lt: "Karta",
    lv: "Kārta",
  },
  domain: "God",
  epithet: {
    en: "Weaver of Life Strands and Duration",
    lt: "Gyvenimo gijų ir trukmės audėja",
    lv: "Mūža pavedienu un ilguma audēja",
  },
  summary: {
    en: "Kārta is the Baltic fate goddess of life thread duration and lot arrangement. Operating in the Kurzemian fate triad with Laima and Dēkla, she sets the pillow and determines the span of human life.",
    lt: "Kārta yra baltų likimo deivė, tvarkanti gyvenimo gijų trukmę ir lemties eilę. Kuršo likimo triadoje su Laima ir Dėkla ji sudeda pagalvėlę ir nustato žmogaus amžiaus trukmę.",
    lv: "Kārta ir baltu likteņa dieviete, kas kārto mūža pavedienu ilgumu un kārtību. Kurzemes triādē līdzās Laimai un Dēklai viņa liek pagalvi un nosaka cilvēka mūža ilgumu.",
  },
  heroImage: "https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=1600&q=80",
  overlay: "rgba(107, 156, 126, 0.26)",
  accent: "#9cc29b",
  keywords: [
    "fate",
    "weaving",
    "life strand",
    "duration",
    "lot",
  ],
  symbols: [
    {
      label: "Sacred symbols",
      detail: "Warp beam, Spindle, Thread strand, Pillow",
    },
  ],
  locations: [
    {
      id: "kurzeme-loom-hill",
      name: "Kurzeme Loom Ridge, Saldus",
      coordinates: [56.66, 22.49],
      region: "Latvia",
      description: "A hill ridge near Saldus where traditional weavers gathered on solstice eves to invoke Kārta for smooth thread spinning.",
      siteType: "Sacred hilltops",
      aura: "amber",
      deity: "karta",
      significance: "Woven patterns created here reflected Kārta's life-strand decrees and protected households from sudden misfortune.",
    },
  ],
  gallery: [],
  materialLegacy: [
    "Warp-beam fate tokens",
    "Pattern-woven linen belts",
  ],
  regionDetails: {
    en: "Latvia (Kurzeme)",
    lt: "Latvija (Kuršas)",
    lv: "Latvija (Kurzeme)",
  },
  tribe: {
    en: "Curonians, Latvians",
    lt: "Kuršiai, latviai",
    lv: "Kurši, latvieši",
  },
  period: {
    en: "Ancient Oral Tradition (Latvju dainas)",
    lt: "Archajiška tautosaka (Latvju dainas)",
    lv: "Senatnē – Latvju dainas",
  },
  references: [
    "Krišjānis Barons: Latvju dainas (1894–1915)",
    "Haralds Biezais: Die Hauptgöttinnen der alten Letten (Uppsala, 1955)",
    "Pēteris Šmits: Latviešu mitoloģija (Rīga, 1926)",
    "Visuotinė lietuvių enciklopedija: Kārta (https://www.vle.lt/)",
  ],
};

export const cerklicingMeta: DeityMeta = {
  slug: "cerklicing",
  name: "Cerklicing",
  altNames: {
    en: "Ceroklis",
    lt: "Ceroklis",
    lv: "Ceroklis",
  },
  domain: "God",
  epithet: {
    en: "Latgalian Spirit of Agricultural Harvest and Kitchen Hearth",
    lt: "Latgalos žemdirbystės ir virtuvės židinio dvasia",
    lv: "Latgales lauksaimniecības un virtuves pavarda gars",
  },
  summary: {
    en: "Cerklicing (Ceroklis) is an East Latvian (Latgalian) agricultural and kitchen fire spirit documented in 1606 Jesuit reports by Joannes Stribingus and 1649 records by Paul Einhorn. Farmers offered him black roosters, beer, and first food morsels.",
    lt: "Ceroklis (Cerklicing) yra Rytų Latvijos (Latgalos) žemdirbystės ir virtuvės židinio dvasia, užregistruota 1606 m. jezuito Jono Stribingo ir 1649 m. Paulo Einhorno. Žemdirbiai jam aukojo juodus gaidžius, alų ir pirmus maisto kąsnius.",
    lv: "Ceroklis (Cerklicing) ir Austrumlatvijas (Latgales) lauksaimniecības un virtuves pavarda gars, ko 1606. gadā dokumentēja jezuīts Joanns Stribings un 1649. gadā Pauls Einhorns. Zemnieki viņam ziedoja melnus gaiļus, alu un pirmos ēdiena kaukus.",
  },
  heroImage: "https://images.unsplash.com/photo-1509023464722-18d996393ca8?auto=format&fit=crop&w=1600&q=80",
  overlay: "rgba(210, 126, 66, 0.26)",
  accent: "#d78d52",
  keywords: [
    "agriculture",
    "kitchen hearth",
    "harvest",
    "Latgale",
    "offerings",
  ],
  symbols: [
    {
      label: "Sacred symbols",
      detail: "Black rooster, Cooking pot, First morsel, Ale drop",
    },
  ],
  locations: [
    {
      id: "rezekne-ceroklis-hearth",
      name: "Rēzekne Ritual Hearth, Latgale",
      coordinates: [56.5, 27.33],
      region: "Latvia",
      description: "An ancient Latgalian farmstead hearth site near Rēzekne where 17th-century farmers threw sacrificial food morsels to Ceroklis.",
      siteType: "Household ritual sites",
      aura: "amber",
      deity: "cerklicing",
      significance: "The primary site where Joannes Stribingus observed black rooster sacrifices made to Ceroklis before communal harvest meals.",
    },
  ],
  gallery: [],
  materialLegacy: [
    "Sacrificial hearth spoons",
    "Iron cooking tripods",
  ],
  regionDetails: {
    en: "Latvia (Latgale / Rēzekne / Ludza)",
    lt: "Latvija (Latgala / Rėzeknė / Ludza)",
    lv: "Latvija (Latgale / Rēzekne / Ludza)",
  },
  tribe: {
    en: "Latgalians, Latvians",
    lt: "Latgaliai, latviai",
    lv: "Latgaļi, latvieši",
  },
  period: {
    en: "17th Century Records (1606 Stribingus, 1649 Einhorn)",
    lt: "XVII a. šaltiniai (1606 m. Stribingas, 1649 m. Einhornas)",
    lv: "17. gadsimta avoti (1606. g. Stribings, 1649. g. Einhorns)",
  },
  references: [
    "Joannes Stribingus: Relatio de initio et progressu missionis Livonicae (1606)",
    "Paul Einhorn: Historia Lettica (Dorpat, 1649)",
    "Pēteris Šmits: Latviešu mitoloģija (Rīga, 1926)",
    "Haralds Biezais: Die Hauptgöttinnen der alten Letten (Uppsala, 1955)",
  ],
};

export const puskaitisMeta: DeityMeta = {
  slug: "puskaitis",
  name: "Puškaitis",
  altNames: {
    en: "Puschkayts, Puschkaitis, Putscetus, Puszkaitis",
    lt: "Puschkayts, Puschkaitis, Putscetus, Puszkaitis",
    lv: "Puschkayts, Puschkaitis, Putscetus, Puszkaitis",
  },
  domain: "God",
  epithet: {
    en: "Old Prussian Earth God Who Dwells under the Elder",
    lt: "Po šeivamedžiu gyvenantis prūsų žemės dievas",
    lv: "Zem plūškoka mītošais prūšu zemes dievs",
  },
  summary: {
    en: "Puškaitis is an Old Prussian earth god first recorded in the Sudovian Book (c. 1520–1530) as living in the ground under the elder tree. He commands the underground folk, the barstukai and markopoliai, and offerings of bread and beer were laid under the elder for him. Later writers also describe him as a guardian of sacred trees and groves.",
    lt: "Puškaitis – senovės prūsų žemės dievas, pirmą kartą minimas Sūduvių knygelėje (apie 1520–1530 m.) kaip gyvenantis žemėje po šeivamedžiu. Jam paklūsta požemio gyventojai barstukai ir markopoliai, o po šeivamedžiu jam būdavo padedama duonos ir alaus. Vėlesni autoriai jį aprašo ir kaip šventų medžių bei giraičių globėją.",
    lv: "Puškaitis ir senprūšu zemes dievs, kas pirmoreiz minēts Sūduvu grāmatiņā (ap 1520–1530) kā zemē zem plūškoka mītošs. Viņam pakļaujas pazemes ļaudis barstuki un markopoļi, un zem plūškoka viņam lika maizi un alu. Vēlāki autori viņu apraksta arī kā svēto koku un biršu sargu.",
  },
  heroImage: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1600&q=80",
  overlay: "rgba(118, 148, 110, 0.24)",
  accent: "#9bb07a",
  keywords: [
    "Puškaitis",
    "earth god",
    "elder tree",
    "barstukai",
    "markopoliai",
    "juniper",
    "Old Prussia",
  ],
  symbols: [
    {
      label: {
        en: "Sacred symbols",
        lt: "Šventieji simboliai",
        lv: "Svētie simboli",
      },
      detail: {
        en: "Elder tree, juniper, bread and beer, barn table",
        lt: "Šeivamedis, kadagys, duona ir alus, stalas klojime",
        lv: "Plūškoks, kadiķis, maize un alus, galds rijā",
      },
    },
  ],
  locations: [],
  gallery: [],
  materialLegacy: [],
  regionDetails: {
    en: "Old Prussia; belief in him in the juniper also recorded for Samogitia, Prussia and Skalva",
    lt: "Senovės Prūsija; tikėjimas, kad jis gyvena kadagyje, minimas Žemaitijoje, Prūsijoje ir Skalvoje",
    lv: "Senprūsija; ticējums, ka viņš mīt kadiķī, minēts Žemaitijā, Prūsijā un Skalvā",
  },
  tribe: {
    en: "Old Prussians (also Samogitians and Skalvians)",
    lt: "Prūsai (taip pat žemaičiai ir skalviai)",
    lv: "Prūši (arī žemaiši un skalvji)",
  },
  period: {
    en: "c. 1520–1530 (Sudovian Book) to the late 17th century (Praetorius)",
    lt: "apie 1520–1530 m. (Sūduvių knygelė) – XVII a. pabaiga (Pretorijus)",
    lv: "ap 1520–1530 (Sūduvu grāmatiņa) – 17. gs. beigas (Pretorijs)",
  },
  references: [
    "Visuotinė lietuvių enciklopedija: Puškaitis (https://www.vle.lt/straipsnis/puskaitis-1/)",
    "Jan Malecki: Epistola de sacrificiis et idolatria veterum Borussorum, in W. Mannhardt (ed.), J. Łasicki, De diis Samagitarum libellus (Riga, 1868) (https://archive.org/stream/lasicki-de-diis-samagitarum-libellus-1866/Lasicki%2C%20De%20Diis%20Samagitarum%20libellus%2C%201866_djvu.txt)",
    "Jan Łasicki: De diis Samagitarum (written 1582; printed Basel 1615)",
    "Sudauer Büchlein / Sudovian Book (c. 1520–1530; ed. N. Vėlius, Baltų religijos ir mitologijos šaltiniai II, Vilnius, 2001)",
    "Matthäus Praetorius: Deliciae Prussicae (late 17th c.; BRMŠ III, 2003)",
  ],
  keywordsByLang: {
    Puškaitis: {
      en: "Puškaitis",
      lt: "Puškaitis",
      lv: "Puškaitis",
    },
    "earth god": {
      en: "earth god",
      lt: "žemės dievas",
      lv: "zemes dievs",
    },
    "elder tree": {
      en: "elder tree",
      lt: "šeivamedis",
      lv: "plūškoks",
    },
    barstukai: {
      en: "barstukai",
      lt: "barstukai",
      lv: "barstuki",
    },
    markopoliai: {
      en: "Markopole",
      lt: "markopoliai",
      lv: "markopoļi",
    },
    juniper: {
      en: "juniper",
      lt: "kadagys",
      lv: "kadiķis",
    },
    "Old Prussia": {
      en: "Old Prussia",
      lt: "Senovės Prūsija",
      lv: "Senprūsija",
    },
  },
};

export const sumpurnisMeta: DeityMeta = {
  slug: "sumpurnis",
  name: "Sumpurnis",
  altNames: {
    en: "Sumpurnis / Suņpurnis / Sumpuris (Dogsnout); fem. Sumpurniene",
    lt: "Sumpurnis / Suņpurnis / Šunburnis; mot. Sumpurniene",
    lv: "Sumpurnis / Suņpurnis / Sumpuris; siev. Sumpurniene / Sumpurnene",
  },
  domain: "Creature",
  epithet: {
    en: "Dog-Snouted Man-Eating Forest Beings",
    lt: "Šuns snukį turintys miško žmogėdros",
    lv: "Suņpurnainie meža cilvēkēdāji",
  },
  summary: {
    en: "Sumpurņi (also Suņpurni / dialect Sumpuris, \"dogsnouts\") are malevolent Latvian forest beings—human body, dog head (sometimes bird head, one eye, or one leg)—who fatten captives, drink blood, and stand as hunter-outsiders opposite farmers. Classed among lower spirits beside vilkači and vadātājs; hero Kurbads throttles one by the dog throat.",
    lt: "Sumpurņi (taip pat Suņpurni / tarm. Sumpuris, „šunsnukiai“) — pikti latvių miško padarai su žmogaus kūnu ir šuns galva (kartais paukščio galva, viena akimi ar koja), penintys belaisvius ir geriantys kraują. Priskiriami žemesniųjų dvasių grupei šalia vilkači ir vadātājs; herojus Kurbadas griebia Sumpurnį už šuns gerklės.",
    lv: "Sumpurņi (arī suņpurni / dial. sumpuris) ir ļaunas latviešu meža būtnes — cilvēka rumpi, suņa galvu (dažkārt putna galvu, vienu aci vai kāju) —, kas nobaro gūstekņus un izdzer asinis. Ierindoti zemākā līmeņa būtnēs līdzās vilkačiem un vadātājam; Kurbads satver sumpurni aiz suņa rīkles.",
  },
  heroImage: "https://images.unsplash.com/photo-1509024121564-13f14ac0b9b9?auto=format&fit=crop&w=1600&q=80",
  overlay: "rgba(86, 102, 90, 0.3)",
  accent: "#8fa687",
  keywords: [
    "sumpurņi",
    "suņpurnis",
    "dogsnout",
    "dog-headed",
    "man-eater",
    "ATU 327A",
    "Kurbads",
    "vilkatis",
    "vadātājs",
    "sumpurņa pils",
    "Latvia",
  ],
  symbols: [
    {
      label: {
        en: "Sacred symbols",
        lt: "Šventieji simboliai",
        lv: "Svētie simboli",
      },
      detail: {
        en: "Dog snout, Leaf cloak, Long noble tail, Ash-filled reverse shoes, Enchanted belt, Iron claws (dzelzs nagi)",
        lt: "Šuns snukis, lapų apsiaustas, ilga uodega, pelenais pripildyti atvirkšti batai, užburtas diržas, geležiniai nagai",
        lv: "Suņa purns, lapu tērps, gara aste, pelniem pildītas otrādi kurpes, burvju josta, dzelzs nagi",
      },
    },
  ],
  locations: [
    {
      id: "dzukste-pienava-kurbads",
      name: "Džūkste–Pienava Folktale Landscape, Semigallia",
      coordinates: [56.79, 23.25],
      region: "Latvia",
      description: "District where Ansis Lerhis-Puškaitis recorded the long Kurbads cycle in which the hero fights a meadow-owning Sumpurnis and his guardian bird.",
      siteType: "Legendary creation sites",
      aura: "moss",
      deity: "sumpurnis",
      significance: "Primary recorded narrative arena for Sumpurnis as a named antagonist; later etched by Rihards Zariņš as Kurbads un sumpurnis (1908–1911).",
    },
    {
      id: "vecpiebalga-atu327a",
      name: "Vecpiebalga, Vidzeme",
      coordinates: [57.06, 25.82],
      region: "Latvia",
      description: "Recording place of Cilvēku bērni pie sumpurņiem (ATU 327A): fattened girl, oven trick, ash-filled reverse shoes.",
      siteType: "Legendary creation sites",
      aura: "moss",
      deity: "sumpurnis",
      significance: "Key Šmits / Lerhis-Puškaitis tale provenance for the oven-escape cycle (LP VII, I, 998).",
    },
    {
      id: "cesvaine-sumpurnu-zeme",
      name: "Cesvaine, Vidzeme",
      coordinates: [56.97, 26.32],
      region: "Latvia",
      description: "Belief recording locus for Sumpurņu zeme: dog-snout people, bark-speech, and paired one-limbed runners who move like the wind.",
      siteType: "Legendary creation sites",
      aura: "mist",
      deity: "sumpurnis",
      significance: "J. Karps / Šmits belief texts (LP VII, I, 994,1) describing the dogsnout land.",
    },
    {
      id: "gulbene-ticejumi",
      name: "Gulbene, NE Vidzeme",
      coordinates: [57.18, 26.75],
      region: "Latvia",
      description: "NE Vidzeme provenance for Šmits ticējumi entries on sumpurņi (LTT ~28992–28993; J. Banga).",
      siteType: "Legendary creation sites",
      aura: "moss",
      deity: "sumpurnis",
      significance: "Closest major town to the Alūksne area with attested belief texts—not a cult shrine.",
    },
    {
      id: "rauna-sumpurnene",
      name: "Rauna (Ronneburg), Vidzeme",
      coordinates: [57.33, 25.61],
      region: "Latvia",
      description: "ME dictionary cites sumpurnene from Pas. III, 491 in the Rauna / Ronneburg area.",
      siteType: "Legendary creation sites",
      aura: "mist",
      deity: "sumpurnis",
      significance: "Lexical-folklore attestation of the female form in Vidzeme.",
    },
    {
      id: "bauska-belt-curse",
      name: "Bauska District, Semigallia",
      coordinates: [56.41, 24.19],
      region: "Latvia",
      description: "Provenance for the sorcerer’s belt curse that turns people into sumpurņi or vilkači (LTT ~3902; G. Pols).",
      siteType: "Legendary creation sites",
      aura: "amber",
      deity: "sumpurnis",
      significance: "Documents the werewolf-overlap transformation rite: belt untied or torn to break the spell.",
    },
    {
      id: "kronvalda-parks-maurs",
      name: "Kronvalda Park Fountain Group, Riga",
      coordinates: [56.96, 24.11],
      region: "Latvia",
      description: "Site of Rihards Maurs's 1933 artificial-stone fountain sculptures Sumpurnis, Bārenīte, Mātesmeita — a modern fairy-tale monument, not a folk cult shrine.",
      siteType: "Legendary creation sites",
      aura: "amber",
      deity: "sumpurnis",
      significance: "Twentieth-century urban reception of the dogsnout figure in Latvian public art.",
    },
  ],
  gallery: [
    {
      title: {
        en: "Kurbads and the Sumpurnis",
        lt: "Kurbadas ir Sumpurnis",
        lv: "Kurbads un sumpurnis",
      },
      medium: {
        en: "Etching (Rihards Zariņš, 1908–1911)",
        lt: "Ofortas (Rihards Zariņš, 1908–1911)",
        lv: "Oforts (Rihards Zariņš, 1908–1911)",
      },
      note: {
        en: "From the cycle Ko Latvijas meži šalc; held by the Latvian National Museum of Art.",
        lt: "Iš ciklo Ko Latvijas meži šalc; Latvijos nacionalinis dailės muziejus.",
        lv: "No cikla Ko Latvijas meži šalc; Latvijas Nacionālais mākslas muzejs.",
      },
    },
    {
      title: {
        en: "Sumpurnis, Bārenīte, Mātesmeita",
        lt: "Sumpurnis, Bārenīte, Mātesmeita",
        lv: "Sumpurnis, Bārenīte, Mātesmeita",
      },
      medium: {
        en: "Artificial-stone fountain group (Rihards Maurs, 1933)",
        lt: "Dirbtinio akmens fontano skulptūrų grupė (Rihards Maurs, 1933)",
        lv: "Mākslīgā akmens strūklakas skulptūru grupa (Rihards Maurs, 1933)",
      },
      note: {
        en: "Kronvalda Park, Riga — fairy-tale scene with the orphan / witch-daughter cycle, not ethnographic idol.",
        lt: "Kronvaldo parkas, Ryga — pasakų scena su našlaitės / raganos dukters ciklu, ne etnografinis kultas.",
        lv: "Kronvalda parks, Rīga — pasaku aina ar sērdienītes / raganas meitas ciklu, ne etnogrāfisks kults.",
      },
    },
  ],
  materialLegacy: [
    {
      en: "Rihards Zariņš etching Kurbads un sumpurnis",
      lt: "Rihardo Zariņo ofortas Kurbads un sumpurnis",
      lv: "Riharda Zariņa oforts Kurbads un sumpurnis",
    },
    {
      en: "Rihards Maurs fountain group, Kronvalda Park (1933)",
      lt: "Rihardo Mauro fontano skulptūros Kronvaldo parke (1933)",
      lv: "Riharda Maura strūklakas skulptūras Kronvalda parkā (1933)",
    },
    {
      en: "Latvian Art Academy carnival Sumpurņa pils (1929, 2019)",
      lt: "Latvijos dailės akademijos karnavalas Sumpurņa pils (1929, 2019)",
      lv: "Latvijas Mākslas akadēmijas karnevāls Sumpurņa pils (1929, 2019)",
    },
    {
      en: "Modern oak woodcarvings of fairy-tale sumpurņi (literary craft motif)",
      lt: "Šiuolaikiniai ąžuolo drožiniai su pasakų sumpurņiais (literatūrinis amato motyvas)",
      lv: "Mūsdienu ozolkoka kokgriezumi ar pasaku sumpurņiem (literārs amata motīvs)",
    },
    {
      en: "Fairy-tale and encyclopedia illustrations of dog-headed sumpurņi",
      lt: "Pasakų ir enciklopedijų iliustracijos su šuns galvos sumpurņiais",
      lv: "Pasaku un enciklopēdiju ilustrācijas ar suņa galvas sumpurņiem",
    },
  ],
  regionDetails: {
    en: "Latvia (pan-regional; Vidzeme — Cesvaine, Gulbene, Vecpiebalga, Rauna, Salaca; Semigallia — Bauska belt beliefs, Džūkste–Pienava Kurbads; also Nīgrande lexical note)",
    lt: "Latvija (visame krašte; Vidžemė — Cesvainė, Gulbene, Vecpiebalga, Rauna, Salaca; Žiemgala — Bauskos diržas, Džūkste–Pienava; taip pat Nīgrandes leksika)",
    lv: "Latvija (visā teritorijā; Vidzeme — Cesvaine, Gulbene, Vecpiebalga, Rauna, Salaca; Zemgale — Bauskas josta, Džūkste–Pienava; arī Nīgrandes leksika)",
  },
  tribe: {
    en: "Latvians",
    lt: "Latviai",
    lv: "Latvieši",
  },
  period: {
    en: "19th–early 20th c. oral tradition (Šmits beliefs & Lerhis-Puškaitis / Šmits tale collections)",
    lt: "XIX–XX a. pr. tautosaka (Šmito ticējumi ir Lerhio-Puškaičio / Šmito pasakos)",
    lv: "19.–20. gs. sāk. mutvārdu tradīcija (Šmita ticējumi un Lerha-Puškaiša / Šmita pasakas)",
  },
  references: [
    "Pēteris Šmits: Latviešu tautas ticējumi — Sumpurņi (http://valoda.ailab.lv/folklora/ticejumi/sumpurni.htm; Cesvaine, Gulbene, Kuldīga)",
    "Pēteris Šmits: Latviešu pasakas un teikas — Cilvēku bērni pie sumpurņiem (ATU 327A; LP VII, I, 998; Vecpiebalga; http://valoda.ailab.lv/folklora/pasakas/gr03/088p.htm)",
    "Šmits corpus: chicken-legged sumpurņa pils cycles (http://valoda.ailab.lv/folklora/pasakas/gr05/0502501.htm ; …/0502503.htm)",
    "Šmits: burvji → sumpurņi/vilkači belt curse (LTT ~3902; Bauska; http://valoda.ailab.lv/folklora/ticejumi/burvj.htm)",
    "Mitoloģijas enciklopēdija, 2. sēj. (Rīga: Latvijas enciklopēdija, 1994), 220. lpp.",
    "Janīna Kursīte: Latviešu dievības un gari (Rīga: Rundas, 2020), 212. lpp.",
    "Mühlenbachs–Endzelīns (ME III): sùmpur̂nis / suņpurnis (https://mev.tezaurs.lv/sumpurnis)",
    "Latvijas Nacionālā enciklopēdija: latviešu mitoloģija (https://enciklopedija.lv/skirklis/242766)",
    "Latvijas Nacionālā enciklopēdija: Rihards Maurs fountain (https://enciklopedija.lv/skirklis/170249)",
  ],
};

export const vadatajsMeta: DeityMeta = {
  slug: "vadatajs",
  name: "Vadātājs",
  altNames: {
    en: "Vadatajs",
    lt: "Vadātājas",
    lv: "Vadātājs",
  },
  domain: "Creature",
  epithet: {
    en: "Disorienting Forest and Marsh Spirit",
    lt: "Klaidinanti miško ir pelkių dvasia",
    lv: "Maldinošs meža un purva gars",
  },
  summary: {
    en: "Vadātājs is the Latvian being who leads people astray. Often unseen, and explained as the spirit of someone who died an untimely death, he makes walkers and drivers wander near crossroads, forests, bogs and rivers until they break the spell, for instance by turning their clothes inside out.",
    lt: "Vadātājas – latvių būtybė, klaidinanti žmones. Dažnai nematomas, aiškinamas kaip ne laiku mirusio žmogaus dvasia, jis verčia keliaujančius klaidžioti prie kryžkelių, miškuose, pelkėse ir prie upių, kol jie nenutraukia kerų, pavyzdžiui, apsivilkdami drabužius išvirkščiai.",
    lv: "Vadātājs ir latviešu būtne, kas maldina cilvēkus. Bieži neredzams un skaidrots kā nelaikā mirušā gars, viņš liek gājējiem un braucējiem maldīties pie krustceļiem, mežos, purvos un pie upēm, līdz tie pārtrauc burvību, piemēram, apģērbjot drēbes uz kreiso pusi.",
  },
  heroImage: "https://images.unsplash.com/photo-1509024121564-13f14ac0b9b9?auto=format&fit=crop&w=1600&q=80",
  overlay: "rgba(86, 102, 90, 0.3)",
  accent: "#8fa687",
  keywords: [
    "leading astray",
    "restless dead",
    "crossroads",
    "bog",
    "wandering",
  ],
  symbols: [
    {
      label: {
        en: "Sacred symbols",
        lt: "Šventieji simboliai",
        lv: "Svētie simboli",
      },
      detail: {
        en: "Black cloud, crying voice, clothes turned inside out, swapped shoes",
        lt: "Juodas debesis, šaukiantis balsas, išversti drabužiai, sukeisti apavai",
        lv: "Melns mākonis, saucoša balss, uz kreiso pusi apvilktas drēbes, samainīti apavi",
      },
    },
  ],
  locations: [],
  gallery: [],
  materialLegacy: [],
  regionDetails: {
    en: "Latvia (one tale places a Vadātājs on the shore of Lake Burtnieks)",
    lt: "Latvija (viename pasakojime vadātājas gyvena prie Burtniekų ežero)",
    lv: "Latvija (vienā nostāstā vadātājs mīt Burtnieku ezera krastā)",
  },
  tribe: {
    en: "Latvians",
    lt: "Latviai",
    lv: "Latvieši",
  },
  period: {
    en: "Folk beliefs published by Pēteris Šmits (1940–1941), surviving into modern times",
    lt: "Pėterio Šmito paskelbti liaudies tikėjimai (1940–1941 m.), išlikę iki naujųjų laikų",
    lv: "Pētera Šmita publicētie tautas ticējumi (1940–1941), saglabājušies līdz mūsdienām",
  },
  references: [
    "Pēteris Šmits: Latviešu tautas ticējumi, Vadātājs (31470–31478) (https://valoda.ailab.lv/folklora/ticejumi/vadatajs.htm)",
    "Pēteris Šmits: Latviešu tautas ticējumi, Maldīšanās (18882–18898) (https://valoda.ailab.lv/folklora/ticejumi/maldisan.htm)",
    "Toms Ķencis: latviešu mitoloģija, Nacionālā enciklopēdija (https://enciklopedija.lv/skirklis/242766-latvie%C5%A1u-mitolo%C4%A3ija)",
    "Tēzaurs.lv: vadātājs (https://tezaurs.lv/vad%C4%81t%C4%81js)",
  ],
  keywordsByLang: {
    "leading astray": {
      en: "leading astray",
      lt: "klaidinimas",
      lv: "maldināšana",
    },
    "restless dead": {
      en: "restless dead",
      lt: "neramūs mirusieji",
      lv: "nemierīgie mirušie",
    },
    crossroads: {
      en: "crossroads",
      lt: "kryžkelės",
      lv: "krustceļi",
    },
    bog: {
      en: "bog",
      lt: "pelkė",
      lv: "purvs",
    },
    wandering: {
      en: "wandering",
      lt: "klaidžiojimas",
      lv: "maldīšanās",
    },
  },
};

export const lizdeikaMeta: DeityMeta = {
  slug: "lizdeika",
  name: "Lizdeika",
  altNames: {
    en: "Lizdeika",
    lt: "Lizdeika",
    lv: "Lizdeika",
  },
  domain: "Person",
  epithet: {
    en: "Priest of Gediminas and Interpreter of the Iron Wolf Dream",
    lt: "Gedimino žynys, išaiškinęs Geležinio vilko sapną",
    lv: "Ģedimina priesteris, kas izskaidroja Dzelzs vilka sapni",
  },
  summary: {
    en: "Lizdeika is the priest of Grand Duke Gediminas known from 16th-century legends. Found as a child in an eagle's nest, he explained the Grand Duke's dream of an iron wolf howling on the Kreivasis hill as a sign that a capital whose fame would spread through the world should stand there: Vilnius.",
    lt: "Lizdeika – didžiojo kunigaikščio Gedimino žynys, žinomas iš XVI a. padavimų. Vaikystėje rastas erelio lizde, jis išaiškino kunigaikščio sapną apie ant Kreivojo kalno staugiantį geležinį vilką kaip ženklą, kad ten turi stovėti sostinė, kurios garsas pasklis po pasaulį, – Vilnius.",
    lv: "Lizdeika ir dižkunigaiša Ģedimina priesteris, pazīstams no 16. gadsimta teikām. Bērnībā atrasts ērgļa ligzdā, viņš izskaidroja dižkunigaiša sapni par Kreivasa kalnā gaudojošu dzelzs vilku kā zīmi, ka tur jāstāv galvaspilsētai, kuras slava izplatīsies pa pasauli, – Viļņai.",
  },
  heroImage: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1600&q=80",
  overlay: "rgba(216, 150, 70, 0.22)",
  accent: "#d6a74f",
  keywords: [
    "priest",
    "iron wolf",
    "Gediminas",
    "Vilnius",
    "eagle's nest",
  ],
  symbols: [
    {
      label: {
        en: "Sacred symbols",
        lt: "Šventieji simboliai",
        lv: "Svētie simboli",
      },
      detail: {
        en: "Eagle's nest, iron wolf, sacred fire",
        lt: "Erelio lizdas, geležinis vilkas, šventoji ugnis",
        lv: "Ērgļa ligzda, dzelzs vilks, svētā uguns",
      },
    },
  ],
  locations: [
    {
      id: "vilnius-tauro-hill",
      name: "Kreivasis (Plikasis) Hill, Vilnius",
      coordinates: [54.6864, 25.2975],
      region: "Lithuania",
      description: "The Vilnius hill, today the Hill of Three Crosses, on which the iron wolf howled in the dream of Gediminas as told in the 16th-century chronicle legend.",
      siteType: "Sacred hilltops",
      aura: "amber",
      deity: "lizdeika",
      significance: "In the legend Lizdeika interpreted the wolf on this hill as the sign to found the capital city of Vilnius.",
    },
  ],
  gallery: [],
  materialLegacy: [],
  regionDetails: {
    en: "Lithuania (Aukštaitija / Vilnius)",
    lt: "Lietuva (Aukštaitija / Vilnius)",
    lv: "Lietuva (Augštaitija / Viļņa)",
  },
  tribe: {
    en: "Lithuanians",
    lt: "Lietuviai",
    lv: "Lietuvieši",
  },
  period: {
    en: "16th-century legend (set in the reign of Gediminas, 1316–1341)",
    lt: "XVI a. padavimas (veiksmas Gedimino valdymo laikais, 1316–1341 m.)",
    lv: "16. gs. teika (darbība Ģedimina valdīšanas laikā, 1316–1341)",
  },
  references: [
    "Visuotinė lietuvių enciklopedija: Lizdeika (https://www.vle.lt/straipsnis/lizdeika/)",
    "LDK istorija: The Lithuanian Chronicles' Tale of the Founding of Vilnius (https://ldkistorija.lt/?p=8436)",
    "LDK istorija: Tales and Legends, Kernavė (https://www.ldkistorija.lt/?p=8396)",
    "Chronicle of Bychowiec (Bychovco kronika, 16th c.)",
    "Maciej Stryjkowski: Kronika polska, litewska, żmódzka i wszystkiej Rusi (1582)",
  ],
  keywordsByLang: {
    priest: {
      en: "priest",
      lt: "žynys",
      lv: "priesteris",
    },
    "iron wolf": {
      en: "iron wolf",
      lt: "geležinis vilkas",
      lv: "dzelzs vilks",
    },
    Gediminas: {
      en: "Gediminas",
      lt: "Gediminas",
      lv: "Ģedimins",
    },
    Vilnius: {
      en: "Vilnius",
      lt: "Vilnius",
      lv: "Viļņa",
    },
    "eagle's nest": {
      en: "eagle's nest",
      lt: "erelio lizdas",
      lv: "ērgļa ligzda",
    },
  },
};

export const pajautaMeta: DeityMeta = {
  slug: "pajauta",
  name: "Pajauta",
  altNames: {
    en: "Pojata",
    lt: "Pajauta, Pojata",
    lv: "Pajauta, Pojata",
  },
  domain: "Person",
  epithet: {
    en: "Legendary Duchess of Kernavė",
    lt: "Legendinė Kernavės kunigaikštienė",
    lv: "Leģendārā Ķernavas hercogiene",
  },
  summary: {
    en: "Pajauta is a legendary Lithuanian duchess of Kernavė. The 16th-century chronicles tell that after her death her son Kukovaitis raised a wooden idol to her in the valley that bears her name. Later versions make her the daughter of Kernius and, in Feliks Bernatowicz's novel of 1826, the daughter of the priest Lizdeika.",
    lt: "Pajauta – legendinė Kernavės kunigaikštienė. XVI a. metraščiai pasakoja, kad po jos mirties sūnus Kukovaitis jos vardu pavadintame slėnyje pastatė jai medinį stabą. Vėlesnėse versijose ji – Kerniaus duktė, o 1826 m. Felikso Bernatovičiaus romane – žynio Lizdeikos duktė.",
    lv: "Pajauta ir teiksmaina Ķernaves kunigaitiene. 16. gadsimta hronikas vēsta, ka pēc viņas nāves dēls Kukovaitis viņas vārdā nosauktajā ielejā uzcēla viņai koka elku. Vēlākās versijās viņa ir Kerņus meita, bet Feliksa Bernatoviča 1826. gada romānā – priestera Lizdeikas meita.",
  },
  heroImage: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1600&q=80",
  overlay: "rgba(228, 172, 84, 0.26)",
  accent: "#e3b45c",
  keywords: [
    "duchess",
    "Kernavė",
    "Pajauta Valley",
    "idol",
    "legend",
  ],
  symbols: [
    {
      label: {
        en: "Sacred symbols",
        lt: "Šventieji simboliai",
        lv: "Svētie simboli",
      },
      detail: {
        en: "Wooden idol, Pajauta Valley, sacred fire",
        lt: "Medinis stabas, Pajautos slėnis, šventoji ugnis",
        lv: "Koka elks, Pajautas ieleja, svētā uguns",
      },
    },
  ],
  locations: [
    {
      id: "kernave-pajauta-valley",
      name: "Pajauta Valley, Kernavė",
      coordinates: [54.88, 24.85],
      region: "Lithuania",
      description: "The broad valley along the foot of the Kernavė hillforts that bears Pajauta's name; in the Middle Ages it held the town of craftsmen and merchants.",
      siteType: "Legendary creation sites",
      aura: "moss",
      deity: "pajauta",
      significance: "In the chronicle legend Kukovaitis raised a wooden idol to his mother Pajauta here.",
    },
  ],
  gallery: [],
  materialLegacy: [
    {
      en: "Feliks Bernatowicz's novel Pojata (1826)",
      lt: "Felikso Bernatovičiaus romanas „Pojata“ (1826 m.)",
      lv: "Feliksa Bernatoviča romāns „Pojata“ (1826)",
    },
  ],
  regionDetails: {
    en: "Lithuania (Kernavė / Aukštaitija)",
    lt: "Lietuva (Kernavė / Aukštaitija)",
    lv: "Lietuva (Ķernava / Augštaitija)",
  },
  tribe: {
    en: "Lithuanians",
    lt: "Lietuviai",
    lv: "Lietuvieši",
  },
  period: {
    en: "Legend set in the 13th century, told in 16th-century chronicles and retold in the 17th and 19th centuries",
    lt: "Padavimo veiksmas XIII a.; užrašytas XVI a. metraščiuose, perpasakotas XVII ir XIX a.",
    lv: "Teikas darbība 13. gadsimtā; pierakstīta 16. gs. hronikās, pārstāstīta 17. un 19. gs.",
  },
  references: [
    "Chronicle of Bychowiec (Bychovco kronika, 16th c.)",
    "Maciej Stryjkowski: Kronika polska, litewska, żmódzka i wszystkiej Rusi (1582)",
    "Visuotinė lietuvių enciklopedija: Bychovco kronika (https://www.vle.lt/straipsnis/bychovco-kronika/)",
    "LDK istorija: Tales and Legends, Kernavė (https://www.ldkistorija.lt/?p=8396)",
    "Visuotinė lietuvių enciklopedija: Feliks Bernatowicz (https://www.vle.lt/straipsnis/feliks-bernatowicz/)",
    "Kernavė Archaeological Site: Site history (https://kernave.lt/site-history)",
  ],
  keywordsByLang: {
    duchess: {
      en: "duchess",
      lt: "kunigaikštienė",
      lv: "kunigaitiene",
    },
    Kernavė: {
      en: "Kernavė",
      lt: "Kernavė",
      lv: "Ķernave",
    },
    "Pajauta Valley": {
      en: "Pajauta Valley",
      lt: "Pajautos slėnis",
      lv: "Pajautas ieleja",
    },
    idol: {
      en: "idol",
      lt: "stabas",
      lv: "elks",
    },
    legend: {
      en: "legend",
      lt: "padavimas",
      lv: "teika",
    },
  },
};

export const sventaragisMeta: DeityMeta = {
  slug: "sventaragis",
  name: "Šventaragis",
  altNames: {
    en: "Sventaragis",
    lt: "Šventaragis",
    lv: "Šventaragis",
  },
  domain: "Person",
  epithet: {
    en: "Legendary Duke of the Vilnius Cremation Valley",
    lt: "Legendinis Vilniaus deginimo slėnio kunigaikštis",
    lv: "Teiksmainais Viļņas dedzināšanas ielejas kunigaitis",
  },
  summary: {
    en: "Šventaragis is a legendary Lithuanian duke of the 16th-century chronicles. According to the legend, he asked his son Skirmantas to burn his body at the confluence of the Neris and Vilnia and ordered that Lithuanian dukes and leading nobles be cremated there too.",
    lt: "Šventaragis – legendinis XVI a. metraščių Lietuvos kunigaikštis. Pasak padavimo, jis paprašė sūnų Skirmantą sudeginti jo kūną Neries ir Vilnios santakoje ir įsakė ten deginti ir Lietuvos kunigaikščius bei žymiausius didikus.",
    lv: "Šventaragis ir teiksmains Lietuvas kunigaitis 16. gadsimta hronikās. Saskaņā ar teiku viņš lūdza dēlu Skirmantu sadedzināt viņa ķermeni Neres un Viļņas satekā un pavēlēja tur dedzināt arī Lietuvas kunigaišus un ievērojamākos dižciltīgos.",
  },
  heroImage: "https://images.unsplash.com/photo-1509023464722-18d996393ca8?auto=format&fit=crop&w=1600&q=80",
  overlay: "rgba(210, 126, 66, 0.26)",
  accent: "#d78d52",
  keywords: [
    "cremation valley",
    "Vilnius",
    "Šventaragis valley",
    "pyre",
    "ruler",
  ],
  symbols: [
    {
      label: {
        en: "Sacred symbols",
        lt: "Šventieji simboliai",
        lv: "Svētie simboli",
      },
      detail: {
        en: "Funeral pyre, river confluence, horse, greyhound, falcon, lynx or bear claws",
        lt: "Laidotuvių laužas, upių santaka, žirgas, kurtas, sakalas, lūšies ar meškos nagai",
        lv: "Bēru sārts, upju sateka, zirgs, kurts, piekūns, lūša vai lāča nagi",
      },
    },
  ],
  locations: [
    {
      id: "vilnius-sventaragis-valley",
      name: "Šventaragis Valley, Vilnius Cathedral Square",
      coordinates: [54.68, 25.28],
      region: "Lithuania",
      description: "The valley at the confluence of the Neris and Vilnia rivers where, according to legend, Lithuanian rulers were cremated.",
      siteType: "Burial/cremation sites",
      aura: "amber",
      deity: "sventaragis",
      significance: "According to the chronicle legend, Šventaragis chose this place as the single cremation site of the rulers of Lithuania.",
    },
  ],
  gallery: [],
  materialLegacy: [],
  regionDetails: {
    en: "Lithuania (Vilnius / Aukštaitija)",
    lt: "Lietuva (Vilnius / Aukštaitija)",
    lv: "Lietuva (Viļņa / Augštaitija)",
  },
  tribe: {
    en: "Lithuanians",
    lt: "Lietuviai",
    lv: "Lietuvieši",
  },
  period: {
    en: "Legendary past, recorded in 16th-century chronicles",
    lt: "Legendinė praeitis, užrašyta XVI a. metraščiuose",
    lv: "Teiksmaina pagātne, pierakstīta 16. gs. hronikās",
  },
  references: [
    "Visuotinė lietuvių enciklopedija: Šventaragis (https://www.vle.lt/straipsnis/sventaragis/)",
    "Chronicle of Bychowiec (Bychovco kronika, 16th c.)",
    "Maciej Stryjkowski: Kronika polska, litewska, żmódzka i wszystkiej Rusi (1582)",
  ],
};

export const videvutisMeta: DeityMeta = {
  slug: "videvutis",
  name: "Videvutis",
  altNames: {
    en: "Widowuto, Widewuto",
    lt: "Videvutis, Vaidevutis",
    lv: "Videvuts",
  },
  domain: "Person",
  epithet: {
    en: "Legendary First King of the Prussians",
    lt: "Legendinis pirmasis prūsų karalius",
    lv: "Teiksmainais pirmais prūšu ķēniņš",
  },
  summary: {
    en: "Videvutis (Widowuto) is the legendary first king of the Prussians, told of by German chroniclers of the 15th and 16th centuries and set in the 6th century. He ruled beside his elder brother Brutenis, the chief priest, and in old age both gave themselves to the gods on a pyre at Rikojotas.",
    lt: "Videvutis (Widowuto) – legendinis pirmasis prūsų karalius, apie kurį pasakoja XV–XVI a. vokiečių metraštininkai; legenda jį priskiria VI a. Jis valdė kartu su vyresniuoju broliu, vyriausiuoju žyniu Bruteniu, o senatvėje abu pasiaukojo dievams ant laužo Rikojote.",
    lv: "Videvuts (Widowuto) ir teiksmainais pirmais prūšu ķēniņš, par kuru stāsta 15.–16. gadsimta vācu hronisti; teika viņu saista ar 6. gadsimtu. Viņš valdīja kopā ar vecāko brāli, augstāko priesteri Bruteni, un vecumā abi ziedoja sevi dieviem uz sārta Rikojotā.",
  },
  heroImage: "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1600&q=80",
  overlay: "rgba(118, 138, 152, 0.2)",
  accent: "#b3c0c9",
  keywords: [
    "Old Prussia",
    "Widowuto",
    "Rikojotas",
    "king",
    "Brutenis",
  ],
  symbols: [
    {
      label: {
        en: "Sacred symbols",
        lt: "Šventieji simboliai",
        lv: "Svētie simboli",
      },
      detail: {
        en: "Evergreen oak, perpetual fire, pyre",
        lt: "Amžinai žaliuojantis ąžuolas, amžinoji ugnis, laužas",
        lv: "Mūžzaļš ozols, mūžīgā uguns, sārts",
      },
    },
  ],
  locations: [
    {
      id: "nadrovia-romove-sanctuary",
      name: "Rikojotas (identified with Romuva), Nadrovia",
      coordinates: [54.62, 21.42],
      region: "Old Prussia",
      description: "The sanctuary at the centre of the legendary brothers' rule, with an evergreen oak holding images of Patrimpas, Perkūnas and Patollo and an eternal fire. Its map position is approximate.",
      siteType: "\"World tree\" analog sites",
      aura: "amber",
      deity: "videvutis",
      significance: "In the chronicle legend Videvutis and Brutenis burned themselves on a pyre here.",
    },
  ],
  gallery: [],
  materialLegacy: [],
  regionDetails: {
    en: "Old Prussia (Nadrovia, Sambia)",
    lt: "Senovės Prūsija (Nadruva, Semba)",
    lv: "Senprūsija (Nadrova, Samba)",
  },
  tribe: {
    en: "Old Prussians",
    lt: "Senovės prūsai",
    lv: "Senprūši",
  },
  period: {
    en: "Legend set in the 6th century, told by chroniclers of the 15th–16th centuries",
    lt: "Legendos veiksmas VI a.; pasakoja XV–XVI a. metraštininkai",
    lv: "Teikas darbība 6. gadsimtā; stāsta 15.–16. gs. hronisti",
  },
  references: [
    "Visuotinė lietuvių enciklopedija: Videvutis ir Brutenis (https://www.vle.lt/straipsnis/videvutis-ir-brutenis/)",
    "Mažosios Lietuvos enciklopedija: Videvutis (https://www.mle.lt/straipsniai/videvutis)",
    "Mažosios Lietuvos enciklopedija: Rikojotas (https://www.mle.lt/straipsniai/rikojotas)",
    "Visuotinė lietuvių enciklopedija: Rikojotas (https://www.vle.lt/straipsnis/rikojotas/)",
  ],
  keywordsByLang: {
    "Old Prussia": {
      en: "Old Prussia",
      lt: "Senovės Prūsija",
      lv: "Senprūsija",
    },
    Widowuto: {
      en: "Widowuto",
      lt: "Videvutis",
      lv: "Videvuts",
    },
    Rikojotas: {
      en: "Rikojotas",
      lt: "Rikojotas",
      lv: "Rikojots",
    },
    king: {
      en: "king",
      lt: "karalius",
      lv: "ķēniņš",
    },
    Brutenis: {
      en: "Brutenis",
      lt: "Brutenis",
      lv: "Brutenis",
    },
  },
};

export const prutenisMeta: DeityMeta = {
  slug: "prutenis",
  name: "Prutenis",
  altNames: {
    en: "Brutenus, Brutenis, Bruteno",
    lt: "Brutenis",
    lv: "Brutenis",
  },
  domain: "Person",
  epithet: {
    en: "Legendary First High Priest of the Prussians and Brother of Videvutis",
    lt: "Legendinis pirmasis prūsų vyriausiasis žynys, Videvučio brolis",
    lv: "Teiksmainais pirmais prūšu augstākais priesteris, Videvuta brālis",
  },
  summary: {
    en: "Prutenis (Brutenis) is the legendary first high priest of the Old Prussians and elder brother of King Videvutis. Chroniclers such as Simon Grunau (c. 1529) tell that he founded the sanctuary of Rikojotas, began the cult of Patollo, Perkūnas and Patrimpas, and in old age gave himself to the gods on a pyre.",
    lt: "Prutenis (Brutenis) – legendinis pirmasis prūsų vyriausiasis žynys, vyresnysis karaliaus Videvučio brolis. Metraštininkai, tarp jų Simonas Grunau (apie 1529 m.), pasakoja, kad jis įkūrė Rikojoto šventyklą, pradėjo Patolo, Perkūno ir Patrimpo kultą, o senatvėje pasiaukojo dievams ant laužo.",
    lv: "Prutenis (Brutenis) ir teiksmainais pirmais prūšu augstākais priesteris, ķēniņa Videvuta vecākais brālis. Hronisti, tostarp Sīmanis Grunavs (ap 1529), stāsta, ka viņš dibināja Rikojota svētnīcu, aizsāka Patolla, Pērkona un Patrimpa kultu un vecumā ziedoja sevi dieviem uz sārta.",
  },
  heroImage: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1600&q=80",
  overlay: "rgba(216, 150, 70, 0.22)",
  accent: "#d6a74f",
  keywords: [
    "high priest",
    "Rikojotas",
    "Old Prussia",
    "Brutenis",
    "triad",
  ],
  symbols: [
    {
      label: {
        en: "Sacred symbols",
        lt: "Šventieji simboliai",
        lv: "Svētie simboli",
      },
      detail: {
        en: "Three-part evergreen oak, perpetual fire, pyre",
        lt: "Į tris dalis padalytas amžinai žaliuojantis ąžuolas, amžinoji ugnis, laužas",
        lv: "Trīs daļās dalīts mūžzaļš ozols, mūžīgā uguns, sārts",
      },
    },
  ],
  locations: [
    {
      id: "romove-krivis-altar",
      name: "Rikojotas Sanctuary, Nadrovia",
      coordinates: [54.62, 21.42],
      region: "Old Prussia",
      description: "The chief sanctuary founded by Brutenis in the chronicle legend, with a three-part evergreen oak and a perpetual fire. Its map position is approximate.",
      siteType: "Ritual fire sites",
      aura: "amber",
      deity: "prutenis",
      significance: "Legendary seat of the first krivių krivaitis and place of the brothers' self-sacrifice.",
    },
  ],
  gallery: [],
  materialLegacy: [],
  regionDetails: {
    en: "Old Prussia (Nadrovia)",
    lt: "Senovės Prūsija (Nadruva)",
    lv: "Senprūsija (Nadrova)",
  },
  tribe: {
    en: "Old Prussians",
    lt: "Senovės prūsai",
    lv: "Senprūši",
  },
  period: {
    en: "Legend set in the 6th century, told by chroniclers of the 15th–16th centuries (Grunau c. 1529)",
    lt: "Legendos veiksmas VI a.; pasakoja XV–XVI a. metraštininkai (Grunau apie 1529 m.)",
    lv: "Teikas darbība 6. gadsimtā; stāsta 15.–16. gs. hronisti (Grunavs ap 1529)",
  },
  references: [
    "Visuotinė lietuvių enciklopedija: Videvutis ir Brutenis (https://www.vle.lt/straipsnis/videvutis-ir-brutenis/)",
    "Visuotinė lietuvių enciklopedija: krivis (https://www.vle.lt/straipsnis/krivis/)",
    "Visuotinė lietuvių enciklopedija: Rikojotas (https://www.vle.lt/straipsnis/rikojotas/)",
    "Simon Grunau: Prussian Chronicle, excerpt, Global Medieval Sourcebook (https://sourcebook.stanford.edu/assets/pdf/grunau_prussian_chronicle.pdf)",
  ],
  keywordsByLang: {
    "high priest": {
      en: "high priest",
      lt: "vyriausiasis žynys",
      lv: "augstākais priesteris",
    },
    Rikojotas: {
      en: "Rikojotas",
      lt: "Rikojotas",
      lv: "Rikojots",
    },
    "Old Prussia": {
      en: "Old Prussia",
      lt: "Senovės Prūsija",
      lv: "Senprūsija",
    },
    Brutenis: {
      en: "Brutenis",
      lt: "Brutenis",
      lv: "Brutenis",
    },
    triad: {
      en: "triad",
      lt: "dievų trejybė",
      lv: "dievu trijotne",
    },
  },
};

export const herkusMonteMeta: DeityMeta = {
  slug: "herkus-monte",
  name: "Herkus Monte",
  altNames: {
    en: "Henricus Monte",
    lt: "Herkus Mantas",
    lv: "Herkus Mants",
  },
  domain: "Person",
  epithet: {
    en: "Leader of the Great Prussian Insurrection (1260–1274)",
    lt: "Didžiojo prūsų sukilimo vadovas (1260–1274)",
    lv: "Lielās prūšu sacelšanās vadonis (1260–1274)",
  },
  summary: {
    en: "Herkus Monte (Herkus Mantas) was a Natangian Prussian noble and the most famous leader of the Great Prussian Uprising (1260–1274) against the Teutonic Order, known from the chronicle of Peter of Dusburg. He was captured and killed in 1273 and later became a symbol of resistance.",
    lt: "Herkus Mantas (Herkus Monte) – prūsų natangų didikas, garsiausias Didžiojo prūsų sukilimo (1260–1274 m.) prieš Vokiečių ordiną vadas, žinomas iš Petro Dusburgiečio kronikos. 1273 m. jis buvo sugautas ir nužudytas, vėliau tapo pasipriešinimo simboliu.",
    lv: "Herkus Mants (Herkus Monte) bija natangu prūšu dižciltīgais un slavenākais Lielās prūšu sacelšanās (1260–1274) pret Vācu ordeni vadonis, pazīstams no Pētera no Dusburgas hronikas. 1273. gadā viņu sagūstīja un nogalināja, vēlāk viņš kļuva par pretošanās simbolu.",
  },
  heroImage: "https://images.unsplash.com/photo-1509023464722-18d996393ca8?auto=format&fit=crop&w=1600&q=80",
  overlay: "rgba(210, 126, 66, 0.26)",
  accent: "#d78d52",
  keywords: [
    "Herkus Mantas",
    "Prussian uprising",
    "Natangia",
    "Teutonic Order",
    "hero",
  ],
  symbols: [],
  locations: [
    {
      id: "pokarwis-battlefield",
      name: "Pokarvis Battlefield, south-west of Königsberg",
      coordinates: [54.52, 20.35],
      region: "Old Prussia",
      description: "The place where on 22 January 1261 Herkus Monte defeated the Teutonic Order and its crusader allies. Its map position is approximate.",
      siteType: "Legendary creation sites",
      aura: "amber",
      deity: "herkus-monte",
      significance: "An early victory of the Prussians in the Great Prussian Uprising.",
    },
  ],
  gallery: [],
  materialLegacy: [
    {
      en: "Juozas Grušas's drama Herkus Mantas (1957)",
      lt: "Juozo Grušo drama „Herkus Mantas“ (1957 m.)",
      lv: "Jozas Grušasa drāma „Herkus Mants“ (1957)",
    },
    {
      en: "Marijonas Giedrys's film Herkus Mantas (1972)",
      lt: "Marijono Giedrio filmas „Herkus Mantas“ (1972 m.)",
      lv: "Marijona Giedra filma „Herkus Mants“ (1972)",
    },
    {
      en: "G. A. Kuprevičius's opera Prūsai (1996)",
      lt: "G. A. Kuprevičiaus opera „Prūsai“ (1996 m.)",
      lv: "G. A. Kuprevičus opera „Prūši“ (1996)",
    },
    {
      en: "Monument in Klaipėda (1986)",
      lt: "Paminklas Klaipėdoje (1986 m.)",
      lv: "Piemineklis Klaipēdā (1986)",
    },
  ],
  regionDetails: {
    en: "Old Prussia (Natangia)",
    lt: "Senovės Prūsija (Natanga)",
    lv: "Senprūsija (Natanga)",
  },
  tribe: {
    en: "Natangians, Old Prussians",
    lt: "Natangai, prūsai",
    lv: "Natangi, prūši",
  },
  period: {
    en: "13th Century (1260–1274 Great Prussian Insurrection)",
    lt: "XIII a. (1260–1274 m. Didysis prūsų sukilimas)",
    lv: "13. gs. (1260–1274 Lielā prūšu sacelšanās)",
  },
  references: [
    "Visuotinė lietuvių enciklopedija: Herkus Mantas (https://www.vle.lt/straipsnis/herkus-mantas/)",
    "Visuotinė lietuvių enciklopedija: Didysis prūsų sukilimas (https://www.vle.lt/straipsnis/didysis-prusu-sukilimas/)",
    "William Urban: Henry Monte and the Prussian Rising of 1260, Lituanus 24:2 (1978) (https://old.lituanus.org/1978/78_2_01.htm)",
    "Peter of Dusburg: Chronicon terrae Prussiae (1326)",
  ],
};

export const spidolaMeta: DeityMeta = {
  slug: "spidola",
  name: "Spīdola",
  altNames: {
    en: "Spidala, Spidola",
    lt: "Spīdala",
    lv: "Spīdala",
  },
  domain: "Person",
  epithet: {
    en: "Witch of Lāčplēsis and Daughter of Aizkrauklis",
    lt: "Epo „Lāčplēsis“ ragana, Aizkrauklio duktė",
    lv: "Eposa „Lāčplēsis“ ragana, Aizkraukļa meita",
  },
  summary: {
    en: "Spīdola is a witch in Andrejs Pumpurs's epic Lāčplēsis (1888), where the text calls her Spīdala. Daughter of Aizkrauklis, bound to the Devil by a pact, she flies on a log to the witches' gathering and works against the hero, then repents and joins the Latvians. In Rainis's play Uguns un nakts (1905) she embodies beauty and ceaseless change.",
    lt: "Spīdola – ragana Andrejaus Pumpuro epe „Lāčplēsis“ (1888 m.), kur ji vadinama Spydala (Spīdala). Aizkrauklio duktė, sutartimi susaistyta su velniu, ji ant kaladės skrenda į raganų sueigą ir kenkia didvyriui, vėliau atgailauja ir pereina į latvių pusę. Rainio pjesėje „Ugnis ir naktis“ (1905 m.) ji įkūnija grožį ir nuolatinę kaitą.",
    lv: "Spīdola ir ragana Andreja Pumpura eposā „Lāčplēsis“ (1888), kur viņu sauc Spīdala. Aizkraukļa meita, ar līgumu saistīta ar velnu, viņa uz bluķa lido uz raganu sapulci un kaitē varonim, bet vēlāk nožēlo un pāriet latviešu pusē. Raiņa lugā „Uguns un nakts“ (1905) viņa iemieso skaistumu un mūžīgu mainīgumu.",
  },
  heroImage: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1600&q=80",
  overlay: "rgba(118, 138, 152, 0.2)",
  accent: "#b3c0c9",
  keywords: [
    "witch",
    "Spīdola",
    "Aizkraukle",
    "Lāčplēsis",
    "Rainis",
  ],
  symbols: [
    {
      label: {
        en: "Sacred symbols",
        lt: "Šventieji simboliai",
        lv: "Svētie simboli",
      },
      detail: {
        en: "Magic staff, flying oak log, rings and beads, golden shoes",
        lt: "Burtų lazda, skraidanti ąžuolo kaladė, žiedai ir karoliai, auksiniai batai",
        lv: "Burvju zizlis, lidojošs ozola bluķis, gredzeni un krelles, zeltotas kurpes",
      },
    },
  ],
  locations: [
    {
      id: "burtnieks-castle-ruins",
      name: "Burtnieki, Lake Burtnieks",
      coordinates: [57.7, 25.26],
      region: "Latvia",
      description: "In the epic, Burtnieki castle is where Spīdola marries Koknesis in a double wedding with Lāčplēsis and Laimdota.",
      siteType: "Legendary creation sites",
      aura: "mist",
      deity: "spidola",
      significance: "The setting of Spīdola's wedding after she has broken with the Devil.",
    },
  ],
  gallery: [],
  materialLegacy: [
    {
      en: "Andrejs Pumpurs's epic Lāčplēsis (1888)",
      lt: "Andrejaus Pumpuro epas „Lāčplēsis“ (1888 m.)",
      lv: "Andreja Pumpura eposs „Lāčplēsis“ (1888)",
    },
    {
      en: "Rainis's play Uguns un nakts (1905)",
      lt: "Rainio pjesė „Ugnis ir naktis“ (1905 m.)",
      lv: "Raiņa luga „Uguns un nakts“ (1905)",
    },
  ],
  regionDetails: {
    en: "Latvia (Vidzeme)",
    lt: "Latvija (Vidžemė)",
    lv: "Latvija (Vidzeme)",
  },
  tribe: {
    en: "Latvians",
    lt: "Latviai",
    lv: "Latvieši",
  },
  period: {
    en: "19th-20th Century Literary Tradition (Pumpurs 1888, Rainis 1905)",
    lt: "XIX-XX a. literatūros tradicija (Pumpurs, Rainis)",
    lv: "19.-20. gs. literatūras tradīcija (Pumpurs, Rainis)",
  },
  references: [
    "Andrejs Pumpurs: Lāčplēsis (Rīga, 1888), canto II (https://wikisource.org/wiki/L%C4%81%C4%8Dpl%C4%93sis/II_dzied%C4%81jums)",
    "Andrejs Pumpurs: Bearslayer, tr. Arthur Cropley (https://www.gutenberg.org/ebooks/17445)",
    "Jānis Rainis: Uguns un nakts (1905)",
    "Latvijas kultūras kanons: Uguns un nakts (https://kulturaskanons.lv/?p=492)",
    "Latvijas kultūras kanons (https://kulturaskanons.lv/?p=535)",
  ],
  keywordsByLang: {
    witch: {
      en: "witch",
      lt: "ragana",
      lv: "ragana",
    },
    Spīdola: {
      en: "Spīdola",
      lt: "Spīdola",
      lv: "Spīdola",
    },
    Aizkraukle: {
      en: "Aizkraukle",
      lt: "Aizkrauklė",
      lv: "Aizkraukle",
    },
    Lāčplēsis: {
      en: "Lāčplēsis",
      lt: "Lāčplēsis",
      lv: "Lāčplēsis",
    },
    Rainis: {
      en: "Rainis",
      lt: "Rainis",
      lv: "Rainis",
    },
  },
};

export const kangarsMeta: DeityMeta = {
  slug: "kangars",
  name: "Kangars",
  altNames: {
    en: "Kangars",
    lt: "Kangaras",
    lv: "Kangars",
  },
  domain: "Person",
  epithet: {
    en: "Traitor Holy Man of the Latvian Epic",
    lt: "Latvių epo šventeiva išdavikas",
    lv: "Latviešu eposa nodevīgais svētulis",
  },
  summary: {
    en: "Kangars is the arch-traitor of Andrejs Pumpurs's epic Lāčplēsis (1888). Known to people as a holy man, he sold himself to the devil Līkcepure and betrayed to the monk Dietrich the secret of Lāčplēsis's strength, his bear's ears. In modern Latvian the word kangars means a traitor.",
    lt: "Kangaras (Kangars) – didžiausias Andrejaus Pumpuro epo „Lāčplēsis“ (1888 m.) išdavikas. Žmonių laikomas šventu vyru, jis parsidavė velniui Lykcepurei (Līkcepure) ir išdavė vienuoliui Dytrichui Lāčplėsio galios paslaptį – lokio ausis. Šiuolaikinėje latvių kalboje žodis „kangars“ reiškia išdaviką.",
    lv: "Kangars ir Andreja Pumpura eposa „Lāčplēsis“ (1888) lielākais nodevējs. Ļaužu uzskatīts par svētuli, viņš pārdevās velnam Līkcepurem un mūkam Dītriham atklāja Lāčplēša spēka noslēpumu – lāča ausis. Mūsdienu latviešu valodā vārds „kangars“ nozīmē nodevēju.",
  },
  heroImage: "https://images.unsplash.com/photo-1509024121564-13f14ac0b9b9?auto=format&fit=crop&w=1600&q=80",
  overlay: "rgba(86, 102, 90, 0.3)",
  accent: "#8fa687",
  keywords: [
    "traitor",
    "Kangars",
    "Lāčplēsis",
    "Pumpurs",
    "Kangari hills",
  ],
  symbols: [
    {
      label: {
        en: "Sacred symbols",
        lt: "Šventieji simboliai",
        lv: "Svētie simboli",
      },
      detail: {
        en: "Oath at the dragon's jaws, Kangari hills",
        lt: "Priesaika prie slibino nasrų, Kangarų kalvos",
        lv: "Zvērests pie pūķa rīkles, Kangaru kalni",
      },
    },
  ],
  locations: [
    {
      id: "kangari-hills-ridge",
      name: "Lielie Kangari Ridge, Ropaži",
      coordinates: [56.92, 24.72],
      region: "Latvia",
      description: "An esker ridge near Ropaži bearing the name Kangari. In the epic the traitor's home is in the forested Kangari hills.",
      siteType: "Legendary creation sites",
      aura: "mist",
      deity: "kangars",
      significance: "The Latvian word kangars also means an esker; the epic places Kangars's house in the Kangari hills.",
    },
  ],
  gallery: [],
  materialLegacy: [
    {
      en: "Andrievs Niedra's drama Kangars (1929)",
      lt: "Andrievo Niedros drama „Kangars“ (1929 m.)",
      lv: "Andrieva Niedras drāma „Kangars“ (1929)",
    },
    {
      en: "The film Lāčplēsis (1930)",
      lt: "Filmas „Lāčplēsis“ (1930 m.)",
      lv: "Filma „Lāčplēsis“ (1930)",
    },
  ],
  regionDetails: {
    en: "Latvia (Vidzeme)",
    lt: "Latvija (Vidžemė)",
    lv: "Latvija (Vidzeme)",
  },
  tribe: {
    en: "Latvians",
    lt: "Latviai",
    lv: "Latvieši",
  },
  period: {
    en: "1888 (literary: Pumpurs's Lāčplēsis)",
    lt: "1888 m. (literatūrinis: Pumpuro „Lāčplēsis“)",
    lv: "1888. gads (literārs: Pumpura „Lāčplēsis“)",
  },
  references: [
    "Andrejs Pumpurs: Lāčplēsis (Rīga, 1888), cantos II, III and VI (https://wikisource.org/wiki/L%C4%81%C4%8Dpl%C4%93sis/II_dzied%C4%81jums)",
    "Nacionālā enciklopēdija: „Lāčplēsis”, eposs (https://enciklopedija.lv/skirklis/37565)",
    "Tēzaurs.lv: kangars (https://tezaurs.lv/kangars)",
  ],
  keywordsByLang: {
    traitor: {
      en: "traitor",
      lt: "išdavikas",
      lv: "nodevējs",
    },
    Kangars: {
      en: "Kangars",
      lt: "Kangaras",
      lv: "Kangars",
    },
    Lāčplēsis: {
      en: "Lāčplēsis",
      lt: "Lāčplēsis",
      lv: "Lāčplēsis",
    },
    Pumpurs: {
      en: "Pumpurs",
      lt: "Pumpuras",
      lv: "Pumpurs",
    },
    "Kangari hills": {
      en: "Kangari hills",
      lt: "Kangarų kalvos",
      lv: "Kangaru kalni",
    },
  },
};

export const kurbadsMeta: DeityMeta = {
  slug: "kurbads",
  name: "Kurbads",
  altNames: {
    en: "Kurbads",
    lt: "Kurbadas",
    lv: "Kurbads",
  },
  domain: "Person",
  epithet: {
    en: "Mare's Son, Hero and Monster Slayer of Folktales",
    lt: "Kumelės sūnus, pasakų didvyris ir pabaisų nugalėtojas",
    lv: "Ķēves dēls, pasaku varonis un briesmoņu uzvarētājs",
  },
  summary: {
    en: "Kurbads, the Mare's Son, is a Latvian fairytale hero born after a mare ate the scales and fins of a magic fish. In the tale written down by Ansis Lerhis-Puškaitis around Džūkste–Pienava (published 1891) he kills many-headed giants, goes down into the underworld, defeats devils and the Sumpurnis, and at last dies in battle with a snake-witch.",
    lt: "Kurbadas, kumelės sūnus, – latvių pasakų didvyris, gimęs kumelei suėdus stebuklingos žuvies žvynus ir pelekus. Anso Lerchio-Puškaičio Džūkstės–Pienavos apylinkėse užrašytoje pasakoje (išleista 1891 m.) jis užmuša daugiagalvius milžinus, nusileidžia į požemį, įveikia velnius ir Sumpurnį, o galiausiai žūsta kovoje su gyvate ragana.",
    lv: "Kurbads, Ķēves dēls, ir latviešu pasaku varonis, kas dzimis pēc tam, kad ķēve apēdusi brīnumzivs zvīņas un spuras. Anša Lerha-Puškaiša Džūkstes–Pienavas pusē pierakstītajā pasakā (publicēta 1891) viņš nogalina daudzgalvainus milžus, nokāpj pazemē, uzveic velnus un sumpurni un galu galā iet bojā cīņā ar čūsku raganu.",
  },
  heroImage: "https://images.unsplash.com/photo-1509023464722-18d996393ca8?auto=format&fit=crop&w=1600&q=80",
  overlay: "rgba(210, 126, 66, 0.26)",
  accent: "#d78d52",
  keywords: [
    "fairytale hero",
    "mare's son",
    "Kurbads",
    "giant slayer",
    "Sumpurnis",
  ],
  symbols: [
    {
      label: {
        en: "Sacred symbols",
        lt: "Šventieji simboliai",
        lv: "Svētie simboli",
      },
      detail: {
        en: "Club, sword, magic pipe, mare",
        lt: "Vėzdas, kardas, stebuklinga dūdelė, kumelė",
        lv: "Vāle, zobens, burvju stabule, ķēve",
      },
    },
  ],
  locations: [],
  gallery: [],
  materialLegacy: [
    {
      en: "Rihards Zariņš's etching Kurbads un sumpurnis (1908–1911)",
      lt: "Richardo Zarinio ofortas „Kurbads un sumpurnis“ (1908–1911)",
      lv: "Riharda Zariņa oforts „Kurbads un sumpurnis“ (1908–1911)",
    },
  ],
  regionDetails: {
    en: "Latvia (Zemgale: Džūkste–Pienava)",
    lt: "Latvija (Žiemgala: Džūkstė–Pienava)",
    lv: "Latvija (Zemgale: Džūkste–Pienava)",
  },
  tribe: {
    en: "Latvians",
    lt: "Latviai",
    lv: "Latvieši",
  },
  period: {
    en: "Folktale first published in 1891 (Ansis Lerhis-Puškaitis)",
    lt: "Pasaka pirmą kartą paskelbta 1891 m. (Ansis Lerchis-Puškaitis)",
    lv: "Pasaka pirmoreiz publicēta 1891. gadā (Ansis Lerhis-Puškaitis)",
  },
  references: [
    "Satori: Ķēves dēls Kurbads (https://satori.lv/article/keves-dels-kurbads)",
    "Ansis Lerhis-Puškaitis: Latviešu tautas pasakas (1891–1903)",
    "Pēteris Šmits: Latviešu pasakas un teikas (1925–1937)",
  ],
  keywordsByLang: {
    "fairytale hero": {
      en: "fairytale hero",
      lt: "pasakų didvyris",
      lv: "pasaku varonis",
    },
    "mare's son": {
      en: "mare's son",
      lt: "kumelės sūnus",
      lv: "ķēves dēls",
    },
    Kurbads: {
      en: "Kurbads",
      lt: "Kurbadas",
      lv: "Kurbads",
    },
    "giant slayer": {
      en: "giant slayer",
      lt: "milžinų nugalėtojas",
      lv: "milžu uzvarētājs",
    },
    Sumpurnis: {
      en: "Sumpurnis",
      lt: "Sumpurnis",
      lv: "sumpurnis",
    },
  },
};

export const namejsMeta: DeityMeta = {
  slug: "namejs",
  name: "Namejs",
  altNames: {
    en: "Nameisis",
    lt: "Nameisis",
    lv: "Nameisis",
  },
  domain: "Person",
  epithet: {
    en: "Semigallian Duke and Leader of the 1279–1281 Rising",
    lt: "Žiemgalių kunigaikštis, 1279–1281 m. sukilimo vadas",
    lv: "Zemgaļu valdnieks, 1279.–1281. gada sacelšanās vadonis",
  },
  summary: {
    en: "Namejs (Nameisis) was a Semigallian duke of the 1270s and 1280s, called a king by the Livonian Rhymed Chronicle and other sources. Backed by the Lithuanian Grand Duke Traidenis, he led the Semigallian rising of 1279–1281 against the Livonian Order. In modern imagination he is linked with the braided Namejs ring (Nameja gredzens).",
    lt: "Namejus (Nameisis) – XIII a. 8–9 dešimtmečių žiemgalių kunigaikštis, Eiliuotojoje Livonijos kronikoje ir kituose šaltiniuose vadinamas karaliumi. Remiamas Lietuvos didžiojo kunigaikščio Traidenio, jis vadovavo 1279–1281 m. žiemgalių sukilimui prieš Livonijos ordiną. Šiais laikais jis siejamas su pintu Namejaus žiedu (Nameja gredzens).",
    lv: "Namejs (Nameisis) bija zemgaļu valdnieks 13. gadsimta 70. un 80. gados, Atskaņu hronikā un citos avotos saukts par ķēniņu. Ar Lietuvas dižkunigaiša Traideņa atbalstu viņš vadīja 1279.–1281. gada zemgaļu sacelšanos pret Livonijas ordeni. Mūsdienu priekšstatos viņš saistīts ar pīto Nameja gredzenu.",
  },
  heroImage: "https://images.unsplash.com/photo-1509023464722-18d996393ca8?auto=format&fit=crop&w=1600&q=80",
  overlay: "rgba(210, 126, 66, 0.26)",
  accent: "#d78d52",
  keywords: [
    "Namejs",
    "Semigallia",
    "Traidenis",
    "Nameja gredzens",
    "freedom",
  ],
  symbols: [
    {
      label: {
        en: "Sacred symbols",
        lt: "Šventieji simboliai",
        lv: "Svētie simboli",
      },
      detail: {
        en: "Braided Namejs ring (modern association)",
        lt: "Pintas Namejaus žiedas (šiuolaikinė sąsaja)",
        lv: "Pītais Nameja gredzens (mūsdienu asociācija)",
      },
    },
  ],
  locations: [
    {
      id: "tervetes-hillfort",
      name: "Tērvete Hillfort, Semigallia",
      coordinates: [56.48, 23.38],
      region: "Latvia",
      description: "Semigallian hillfort where the Order held a castle from 1271 until the Semigallians and Traidenis drove the knights out in 1279; the Order besieged it in 1281.",
      siteType: "Settlement sites",
      aura: "amber",
      deity: "namejs",
      significance: "A main scene of the Semigallian struggle; the Semigallians burned Tērvete in 1286.",
    },
  ],
  gallery: [],
  materialLegacy: [
    {
      en: "Braided rings of the Namejs type",
      lt: "Pinti Namejaus tipo žiedai",
      lv: "Pītie Nameja tipa gredzeni",
    },
    {
      en: "Aleksandrs Grīns's novel Nameja gredzens",
      lt: "Aleksandro Gryno romanas „Nameja gredzens“",
      lv: "Aleksandra Grīna romāns „Nameja gredzens“",
    },
  ],
  regionDetails: {
    en: "Latvia (Semigallia / Zemgale)",
    lt: "Latvija (Žiemgala)",
    lv: "Latvija (Zemgale)",
  },
  tribe: {
    en: "Semigallians",
    lt: "Žiemgaliai",
    lv: "Zemgaļi",
  },
  period: {
    en: "13th Century Historical Records (Livonian Rhymed Chronicle 1279–1281)",
    lt: "XIII a. istoriniai šaltiniai (Eiliuotoji Livonijos kronika)",
    lv: "13. gs. vēsturiskie avoti (Atskaņu hronika)",
  },
  references: [
    "Livonian Rhymed Chronicle (Atskaņu hronika, late 13th c.)",
    "Visuotinė lietuvių enciklopedija: Nameisis (https://www.vle.lt/straipsnis/nameisis/)",
    "Visuotinė lietuvių enciklopedija: Tērvetės piliakalnis (https://www.vle.lt/straipsnis/tervetes-piliakalnis/)",
    "Visuotinė lietuvių enciklopedija: žiemgaliai (https://www.vle.lt/straipsnis/ziemgaliai/)",
    "Vilis Biļķins: Zemgaļu brīvības cīņas (1960)",
  ],
};

export const markopolesMeta: DeityMeta = {
  slug: "markopoles",
  name: "Markopoles",
  altNames: {
    en: "Markopole, Marcopoles",
    lt: "Markopoliai",
    lv: "Markopoļi",
  },
  domain: "Creature",
  epithet: {
    en: "Underground Folk Serving the Earth God Puškaitis",
    lt: "Žemės dievui Puškaičiui tarnaujantys požemio gyventojai",
    lv: "Zemes dievam Puškaitim kalpojošie pazemes ļaudis",
  },
  summary: {
    en: "The Markopole are Old Prussian underground beings recorded in the Sudovian Book (c. 1520–1530) as servants of the earth god Puškaitis, alongside the barstukai. At night a feast table was laid for them in the barn. Manuscripts gloss the name both as 'gentlefolk' and as 'earth people'.",
    lt: "Markopoliai – prūsų požemio būtybės, Sūduvių knygelėje (apie 1520–1530 m.) minimos kaip žemės dievo Puškaičio tarnai greta barstukų. Naktį jiems klojime būdavo paruošiamas vaišių stalas. Rankraščiuose šis vardas aiškinamas ir kaip „kilmingieji“, ir kaip „žemės žmonės“.",
    lv: "Markopoļi ir senprūšu pazemes būtnes, Sūduvu grāmatiņā (ap 1520–1530) minētas kā zemes dieva Puškaiša kalpi līdzās barstukiem. Naktī viņiem rijā klāja mielasta galdu. Rokrakstos vārds skaidrots gan kā „dižciltīgie“, gan kā „zemes ļaudis“.",
  },
  heroImage: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1600&q=80",
  overlay: "rgba(118, 148, 110, 0.24)",
  accent: "#9bb07a",
  keywords: [
    "underground folk",
    "Puškaitis",
    "barstukai",
    "barn",
    "Old Prussia",
  ],
  symbols: [
    {
      label: {
        en: "Sacred symbols",
        lt: "Šventieji simboliai",
        lv: "Svētie simboli",
      },
      detail: {
        en: "Elder tree, night feast table in the barn",
        lt: "Šeivamedis, naktinis vaišių stalas klojime",
        lv: "Plūškoks, nakts mielasta galds rijā",
      },
    },
  ],
  locations: [],
  gallery: [],
  materialLegacy: [],
  regionDetails: {
    en: "Old Prussia",
    lt: "Senovės Prūsija",
    lv: "Senprūsija",
  },
  tribe: {
    en: "Old Prussians",
    lt: "Senovės prūsai",
    lv: "Senprūši",
  },
  period: {
    en: "16th century (Sudovian Book, c. 1520–1530)",
    lt: "XVI a. (Sūduvių knygelė, apie 1520–1530 m.)",
    lv: "16. gs. (Sūduvu grāmatiņa, ap 1520–1530)",
  },
  references: [
    "Visuotinė lietuvių enciklopedija: Puškaitis (https://www.vle.lt/straipsnis/puskaitis-1/)",
    "R. Kregždys: Baltų mitologemų etimologijos žodynas II: Sūduvių knygelė (Vilnius, 2020) (https://www.lkti.lt/uploads/Leidiniai/2020/Balt%C5%B3%20mitologem%C5%B3%20etimologijos%20%C5%BEodynas%20II%20S%C5%ABduvi%C5%B3%20knygel%C4%97%20(Summary).pdf)",
    "J. Łasicki: De diis Samagitarum (1615), with J. Malecki's letter, ed. W. Mannhardt (Riga, 1868) (https://archive.org/stream/lasicki-de-diis-samagitarum-libellus-1866/Lasicki%2C%20De%20Diis%20Samagitarum%20libellus%2C%201866_djvu.txt)",
  ],
  keywordsByLang: {
    "underground folk": {
      en: "underground folk",
      lt: "požemio gyventojai",
      lv: "pazemes ļaudis",
    },
    Puškaitis: {
      en: "Puškaitis",
      lt: "Puškaitis",
      lv: "Puškaitis",
    },
    barstukai: {
      en: "barstukai",
      lt: "barstukai",
      lv: "barstuki",
    },
    barn: {
      en: "barn",
      lt: "klojimas",
      lv: "rija",
    },
    "Old Prussia": {
      en: "Old Prussia",
      lt: "Senovės Prūsija",
      lv: "Senprūsija",
    },
  },
};

export const smokMeta: DeityMeta = {
  slug: "smok",
  name: "Smok",
  altNames: {
    en: "Smakas, Slibinas",
    lt: "Smakas, slibinas",
    lv: "Smakas",
  },
  domain: "Creature",
  epithet: {
    en: "Many-Headed Dragon of Lithuanian Folktales",
    lt: "Daugiagalvis lietuvių pasakų slibinas",
    lv: "Daudzgalvainais lietuviešu pasaku pūķis",
  },
  summary: {
    en: "Smok is the Slavic word for a dragon; its Lithuanian loan smakas is used beside the native slibinas. In Lithuanian folklore, above all in wonder tales, it is a many-headed force hostile to people that lives in water or a cave, may guard treasure, and is overcome only by a hero of extraordinary strength.",
    lt: "Smok – slaviškas slibino pavadinimas; iš jo pasiskolintas lietuvių „smakas“ vartojamas greta savo žodžio „slibinas“. Lietuvių tautosakoje, ypač stebuklinėse pasakose, tai žmonėms priešiška daugiagalvė būtybė, gyvenanti vandenyje ar oloje, kartais sauganti lobius ir įveikiama tik nepaprastos jėgos didvyrio.",
    lv: "Smok ir slāvu vārds pūķim; no tā aizgūtais lietuviešu vārds „smakas“ tiek lietots līdzās mantotajam „slibinas“. Lietuviešu folklorā, it īpaši brīnumpasakās, tā ir cilvēkiem naidīga daudzgalvaina būtne, kas mīt ūdenī vai alā, mēdz sargāt dārgumus un ko var uzveikt tikai neparasta spēka varonis.",
  },
  heroImage: "https://images.unsplash.com/photo-1509024121564-13f14ac0b9b9?auto=format&fit=crop&w=1600&q=80",
  overlay: "rgba(86, 102, 90, 0.3)",
  accent: "#8fa687",
  keywords: [
    "dragon",
    "smakas",
    "slibinas",
    "wonder tales",
    "treasure",
  ],
  symbols: [
    {
      label: {
        en: "Sacred symbols",
        lt: "Šventieji simboliai",
        lv: "Svētie simboli",
      },
      detail: {
        en: "Many heads, cave, water, treasure hoard",
        lt: "Daug galvų, ola, vanduo, lobis",
        lv: "Daudzas galvas, ala, ūdens, dārgumi",
      },
    },
  ],
  locations: [],
  gallery: [],
  materialLegacy: [],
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
    en: "First recorded in Lithuanian in 1599 (Daukša); lives on in folktales",
    lt: "Lietuviškai pirmą kartą užrašyta 1599 m. (Daukša); gyvuoja pasakose",
    lv: "Lietuviski pirmoreiz pierakstīts 1599. gadā (Daukša); saglabājies pasakās",
  },
  references: [
    "Visuotinė lietuvių enciklopedija: drakonas (https://www.vle.lt/straipsnis/drakonas/)",
    "K. T. Witczak: Rozważania nad genezą prasłowiańskiego apelatywu *smokъ, Rocznik Slawistyczny 65 (2016) (https://czasopisma.pan.pl/Content/82632)",
  ],
  keywordsByLang: {
    dragon: {
      en: "dragon",
      lt: "slibinas",
      lv: "pūķis",
    },
    smakas: {
      en: "smakas",
      lt: "smakas",
      lv: "smakas",
    },
    slibinas: {
      en: "slibinas",
      lt: "slibinas",
      lv: "slibins",
    },
    "wonder tales": {
      en: "wonder tales",
      lt: "stebuklinės pasakos",
      lv: "brīnumpasakas",
    },
    treasure: {
      en: "treasure",
      lt: "lobis",
      lv: "dārgumi",
    },
  },
};

export const velesMeta: DeityMeta = {
  slug: "veles",
  name: "Vėlės",
  altNames: {
    en: "Vėlės / Veļi",
    lt: "Vėlės",
    lv: "Veļi",
  },
  domain: "Creature",
  epithet: {
    en: "Ancestral Shades and Departed Souls of the Baltic World",
    lt: "Protėvių vėlės ir išėjusiųjų sielos",
    lv: "Senču veļi un aizgājēju dvēseles",
  },
  summary: {
    en: "Vėlės (Latvian: Veļi) are the ancestral spirits and shade souls of deceased human beings in Baltic mythology. During autumn soul-feasts (Vėlinės / Veļu laiks), living descendants welcomed Vėlės into the homestead sauna and dining tables to share ritual meals.",
    lt: "Vėlės (latviškai: Veļi) yra išėjusiųjų protėvių dvasios ir sielos baltų mitologijoje. Rudenį per Vėlinių (Veļu laiks) šventes gyvieji kvietė vėles į namų pirtį ir už stalo valgyti ceremoninių valgių.",
    lv: "Veļi (lietuviski: Vėlės) ir aizgājušo senču dvēseles baltu mitoloģijā. Veļu laikā rudenī dzīvie aicināja veļus uz mājām un pirti, lai cienātu ar svētku mielastu.",
  },
  heroImage: "https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=1600&q=80",
  overlay: "rgba(118, 138, 152, 0.2)",
  accent: "#b3c0c9",
  keywords: [
    "ancestors",
    "Vėlinės",
    "Veļu laiks",
    "shades",
    "souls",
  ],
  symbols: [
    {
      label: "Sacred symbols",
      detail: "Wax candle, Linen towel, Warm sauna bench, Porridge bowl",
    },
  ],
  locations: [
    {
      id: "rambynas-velines-hill",
      name: "Rambynas Ancestral Feast Hill, Lithuania",
      coordinates: [55.08, 21.9],
      region: "Lithuania",
      description: "The sacred hill above the Nemunas where ancient Lithuanians lit candle fires for Vėlės during autumn Vėlinės rites.",
      siteType: "Sacred hilltops",
      aura: "mist",
      deity: "veles",
      significance: "Central Baltic ancestral soul-gathering hillfort site.",
    },
  ],
  gallery: [],
  materialLegacy: [
    "Clay Vėlinės oil lamps",
    "Woven commemorative towels",
  ],
  regionDetails: {
    en: "Lithuania, Latvia, Old Prussia",
    lt: "Lietuva, Latvija, Senovės Prūsija",
    lv: "Lietuva, Latvija, Senprūsija",
  },
  tribe: {
    en: "All Baltic tribes",
    lt: "Visos baltų gentys",
    lv: "Visas baltu ciltis",
  },
  period: {
    en: "Archaic Tradition to Present Day",
    lt: "Archajiška tradicija iki šių dienų",
    lv: "Arhaiska tradīcija līdz mūsdienām",
  },
  references: [
    "Norbertas Vėlius: Senovės baltų pasaulėžiūra (1983)",
    "Pēteris Šmits: Latviešu mitoloģija (1926)",
    "Visuotinė lietuvių enciklopedija: Vėlės (https://www.vle.lt/straipsnis/veles/)",
    "Latvijas Nacionālā enciklopēdija: Veļi (https://enciklopedija.lv/skirklis/136749)",
  ],
};

export const milzinaiMeta: DeityMeta = {
  slug: "milzinai",
  name: "Milžinai",
  altNames: {
    en: "Giants",
    lt: "Milžinai",
    lv: "Milži",
  },
  domain: "Creature",
  epithet: {
    en: "Giants of Folklore Who Shaped Hills and Lakes",
    lt: "Kalvas ir ežerus formavę tautosakos milžinai",
    lv: "Folkloras milži, kas veidoja pakalnus un ezerus",
  },
  summary: {
    en: "Milžinai (Latvian milži) are the giants of Lithuanian and Latvian folklore. In Lithuanian legends they are the first inhabitants of the world, who shaped the land: sand shaken from their clogs became hills and their footprints turned into lakes. Latvian giants are huge, clumsy and mostly harmless, and are tied to particular hillforts and old burial places.",
    lt: "Milžinai (latviškai milži) – lietuvių ir latvių tautosakos milžinai. Lietuvių padavimuose tai pirmieji pasaulio gyventojai, formavę žemės paviršių: iš jų klumpių iškratytas smėlis virto kalvomis, o pėdos – ežerais. Latvių milžinai didžiuliai, nerangūs ir dažniausiai nepikti, siejami su konkrečiais piliakalniais ir senkapiais.",
    lv: "Milži (lietuviski milžinai) ir lietuviešu un latviešu folkloras milži. Lietuviešu teikās tie ir pirmie pasaules iedzīvotāji, kas veidojuši zemi: no viņu koka tupelēm izbērtās smiltis kļuva par pakalniem, bet pēdas – par ezeriem. Latviešu milži ir milzīgi, neveikli un lielākoties nekaitīgi, saistīti ar konkrētiem pilskalniem un senām kapsētām.",
  },
  heroImage: "https://images.unsplash.com/photo-1509023464722-18d996393ca8?auto=format&fit=crop&w=1600&q=80",
  overlay: "rgba(210, 126, 66, 0.26)",
  accent: "#d78d52",
  keywords: [
    "giants",
    "hillforts",
    "landscape creation",
    "Milžinai",
    "giants' graves",
  ],
  symbols: [
    {
      label: {
        en: "Sacred symbols",
        lt: "Šventieji simboliai",
        lv: "Svētie simboli",
      },
      detail: {
        en: "Wooden clogs, poured sand, giants' graves",
        lt: "Klumpės, iškratytas smėlis, milžinkapiai",
        lv: "Koka tupeles, izbērtas smiltis, Milžu kapi",
      },
    },
  ],
  locations: [
    {
      id: "medvegalis-giant-mound",
      name: "Medvėgalis Hillfort, Samogitia",
      coordinates: [55.63, 22.38],
      region: "Lithuania",
      description: "Samogitian hill where, in local tales, a giantess housewife lived who passed her ladle to the giantess of Girgždūtė hill and tasted her dishes.",
      siteType: "Sacred hilltops",
      aura: "amber",
      deity: "milzinai",
      significance: "One of the Samogitian hills with which giant legends are connected.",
    },
  ],
  gallery: [],
  materialLegacy: [
    {
      en: "Barrows and old cemeteries called giants' graves (milžinkapiai)",
      lt: "Pilkapiai ir senkapiai, vadinami milžinkapiais",
      lv: "Uzkalniņi un senkapi, saukti par Milžu kapiem",
    },
  ],
  regionDetails: {
    en: "Lithuania, Latvia",
    lt: "Lietuva, Latvija",
    lv: "Lietuva, Latvija",
  },
  tribe: {
    en: "Lithuanians, Latvians",
    lt: "Lietuviai, latviai",
    lv: "Lietuvieši, latvieši",
  },
  period: {
    en: "Folklore; Latvian beliefs noted from 1783",
    lt: "Tautosaka; latvių tikėjimai užrašyti nuo 1783 m.",
    lv: "Folklora; latviešu ticējumi pierakstīti no 1783. gada",
  },
  references: [
    "Visuotinė lietuvių enciklopedija: milžinai (https://www.vle.lt/straipsnis/milzinai/)",
    "D. Vaitkevičienė, V. Vaitkevičius: Naujojo Daugėliškio padavimai, Tautosakos darbai (https://www4260.vu.lt/uploads/images/2013/Tautosakos%20darbai/Naujojo_Daugeliskio_padavimai.pdf)",
    "J. Urtāns: Milža tēls Latvijas pilskalnu folklorā, Letonica 26 (2013) (https://lulfmi.lv/storage/files/letonica2013-2.pdf)",
    "M. Radauskienė: Pasakojamoji žemaičių tautosaka (https://zemaitiuzeme.lt/aktualijos/marija-radauskiene-pasakojamoji-zemaiciu-tautosaka/)",
  ],
  keywordsByLang: {
    giants: {
      en: "giants",
      lt: "milžinai",
      lv: "milži",
    },
    hillforts: {
      en: "hillforts",
      lt: "piliakalniai",
      lv: "pilskalni",
    },
    "landscape creation": {
      en: "landscape creation",
      lt: "kraštovaizdžio kūrimas",
      lv: "ainavas radīšana",
    },
    Milžinai: {
      en: "Milžinai",
      lt: "Milžinai",
      lv: "Milži",
    },
    "giants' graves": {
      en: "giants' graves",
      lt: "milžinkapiai",
      lv: "Milžu kapi",
    },
  },
};

export const kaukasMeta: DeityMeta = {
  slug: "kaukas",
  name: "Kaukas",
  altNames: {
    en: "Kaukai, Barzdukai, Barstukai",
    lt: "Kaukai, barzdukai, barstukai",
    lv: "Kauki, barzduki, barstuki",
  },
  domain: "Creature",
  epithet: {
    en: "Household Spirit of Luck and Plenty",
    lt: "Namams sėkmę ir gausą nešanti dvasia",
    lv: "Mājām veiksmi un pārticību nesošs gars",
  },
  summary: {
    en: "Kaukas (plural kaukai) is a small household spirit of Lithuanian folklore that brings luck, grain and livestock to the farmstead. First recorded by Martynas Mažvydas in 1547, the kaukai live underground and in cellars, granaries and barns. They must be fed, and turn against the household when angered.",
    lt: "Kaukas (dgs. kaukai) – maža lietuvių tautosakos namų dvasia, nešanti sodybai sėkmę, javų ir gyvulių. Pirmą kartą Martyno Mažvydo paminėti 1547 m., kaukai gyvena po žeme, rūsiuose, svirnuose ir klojimuose. Juos reikia maitinti, o supykę jie kenkia namiškiams.",
    lv: "Kauks (lietuviski kaukas, daudzsk. kaukai) ir mazs lietuviešu folkloras mājas gars, kas nes sētai veiksmi, labību un lopus. Pirmoreiz Martīna Mažvīda minēti 1547. gadā, kaukai mīt pazemē, pagrabos, klētīs un šķūņos. Tie jābaro, bet sadusmoti tie kaitē mājiniekiem.",
  },
  heroImage: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1600&q=80",
  overlay: "rgba(118, 148, 110, 0.24)",
  accent: "#9bb07a",
  keywords: [
    "Kaukas",
    "household spirit",
    "granary",
    "prosperity",
    "Mažvydas 1547",
    "Barzdukai",
  ],
  symbols: [
    {
      label: {
        en: "Sacred symbols",
        lt: "Šventieji simboliai",
        lv: "Svētie simboli",
      },
      detail: {
        en: "Small bearded figure, red spot on the head, food from every dish, granary",
        lt: "Maža barzdota būtybė, raudona dėmė ant galvos, maistas iš kiekvieno patiekalo, svirnas",
        lv: "Maza bārdaina būtne, sarkans plankums uz galvas, daļa no katra ēdiena, klēts",
      },
    },
  ],
  locations: [],
  gallery: [],
  materialLegacy: [],
  regionDetails: {
    en: "Lithuania, including Samogitia; the related barstukai are recorded in Old Prussia",
    lt: "Lietuva, taip pat Žemaitija; giminingi barstukai minimi Senovės Prūsijoje",
    lv: "Lietuva, arī Žemaitija; radniecīgie barstuki minēti Senprūsijā",
  },
  tribe: {
    en: "Lithuanians, Samogitians; Old Prussians (barstukai)",
    lt: "Lietuviai, žemaičiai; prūsai (barstukai)",
    lv: "Lietuvieši, žemaiši; prūši (barstuki)",
  },
  period: {
    en: "First recorded in 1547 (Mažvydas); also Łasicki (late 16th c.)",
    lt: "Pirmą kartą paminėta 1547 m. (Mažvydas); taip pat Lasickis (XVI a. pabaiga)",
    lv: "Pirmoreiz minēts 1547. gadā (Mažvīds); arī Lasickis (16. gs. beigas)",
  },
  references: [
    "Visuotinė lietuvių enciklopedija: kaukai (https://www.vle.lt/straipsnis/kaukai/)",
    "W. Mannhardt (ed.): Jan Łasicki, De diis Samagitarum libellus, with J. Malecki's Epistola (Riga, 1868) (https://archive.org/stream/lasicki-de-diis-samagitarum-libellus-1866/Lasicki%2C%20De%20Diis%20Samagitarum%20libellus%2C%201866_djvu.txt)",
    "Martynas Mažvydas: Catechismusa prasty szadei (1547)",
    "Norbertas Vėlius: Mitinės lietuvių sakmių būtybės (Vilnius: Vaga, 1977)",
  ],
  keywordsByLang: {
    Kaukas: {
      en: "Kaukas",
      lt: "Kaukas",
      lv: "Kauks",
    },
    "household spirit": {
      en: "household spirit",
      lt: "namų dvasia",
      lv: "mājas gars",
    },
    granary: {
      en: "granary",
      lt: "svirnas",
      lv: "klēts",
    },
    prosperity: {
      en: "prosperity",
      lt: "gerovė",
      lv: "pārticība",
    },
    "Mažvydas 1547": {
      en: "Mažvydas 1547",
      lt: "Mažvydas 1547 m.",
      lv: "Mažvīds 1547",
    },
    Barzdukai: {
      en: "Barzdukai",
      lt: "Barzdukai",
      lv: "Barzduki",
    },
  },
};

export const gonduMeta: DeityMeta = {
  slug: "gondu",
  name: "Gondu",
  altNames: {
    en: "Gondus, Gandus",
    lt: "Gondus, Gandus",
    lv: "Gondus, Gandus",
  },
  domain: "God",
  epithet: {
    en: "Deity Invoked by Maidens at Weddings",
    lt: "Merginų garbinama vestuvių dievybė",
    lv: "Meitu pielūgta kāzu dievība",
  },
  summary: {
    en: "Gondu is a Samogitian deity named once by Jan Łasicki: when the youth brought the bride to the groom and sacrificed to Pizius, the girls too worshipped and invoked 'a certain Gondu'.",
    lt: "Gondu – žemaičių dievybė, kurią vieną kartą mini Jonas Lasickis: kai jaunimas, vesdamas nuotaką pas jaunikį, aukodavo Piziui, merginos taip pat garbindavo ir šaukdavosi „kažkokio Gondu“.",
    lv: "Gondu ir žemaišu dievība, ko vienreiz piemin Jans Lasickis: kad jaunieši, vedot līgavu pie līgavaiņa, upurēja Pizijam, meitas arī pielūdza un piesauca „kādu Gondu“.",
  },
  heroImage: "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1600&q=80",
  overlay: "rgba(80, 80, 60, 0.27)",
  accent: "#8a8a6a",
  keywords: [
    "Marriage",
    "Wedding",
    "Maidens",
    "Łasicki",
    "Samogitia",
  ],
  keywordsByLang: {
    Marriage: { en: "Marriage", lt: "Santuoka", lv: "Laulība" },
    Wedding: { en: "Wedding", lt: "Vestuvės", lv: "Kāzas" },
    Maidens: { en: "Maidens", lt: "Merginos", lv: "Meitas" },
    Samogitia: { en: "Samogitia", lt: "Žemaitija", lv: "Žemaitija" },
  },
  symbols: [],
  locations: [],
  gallery: [],
  materialLegacy: [],
  regionDetails: {
    en: "Lithuania (Samogitia)",
    lt: "Lietuva (Žemaitija)",
    lv: "Lietuva (Žemaitija)",
  },
  tribe: {
    en: "Samogitians",
    lt: "Žemaičiai",
    lv: "Žemaiši",
  },
  period: {
    en: "16th century (Jan Łasicki; printed Basel 1615)",
    lt: "XVI a. (Jonas Lasickis; išspausdinta Bazelyje 1615 m.)",
    lv: "16. gs. (Jans Lasickis; iespiests Bāzelē 1615. g.)",
  },
  references: [
    "Jan Łasicki: De diis Samagitarum caeterorumque Sarmatarum et falsorum Christianorum (Basel, 1615); annotated edition by W. Mannhardt (Riga, 1868) (https://archive.org/stream/lasicki-de-diis-samagitarum-libellus-1866/Lasicki%2C%20De%20Diis%20Samagitarum%20libellus%2C%201866_djvu.txt)",
    "Rimantas Balsys: Lietuvių vedybų, šeimos vaisingumo, seksualinių santykių dievybių autentiškumo klausimu. Logos 53 (2007), pp. 142–150 (https://lituanistika.lt/content/11812)",
  ],
};

export const kremataMeta: DeityMeta = {
  slug: "kremata",
  name: "Kremata",
  altNames: {
    en: "Kremara",
    lt: "Kremara",
    lv: "Kremara",
  },
  domain: "God",
  epithet: {
    en: "God of Piglets and Swine",
    lt: "Paršų ir kiaulių dievas",
    lv: "Sivēnu un cūku dievs",
  },
  summary: {
    en: "Kremata is the Samogitian god of piglets and swine named by Jan Łasicki, who reports that fires were kindled and beer poured out in his honour.",
    lt: "Kremata – žemaičių paršų ir kiaulių dievas, minimas Jono Lasickio, kuris rašo, kad jo garbei buvo kūrenami židiniai ir liejamas alus.",
    lv: "Kremata ir žemaišu sivēnu un cūku dievs, ko min Jans Lasickis, rakstot, ka viņam par godu iekūra ugunis un lēja alu.",
  },
  heroImage: "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1600&q=80",
  overlay: "rgba(80, 80, 60, 0.27)",
  accent: "#8a8a6a",
  keywords: [
    "Pigs",
    "Livestock",
    "Beer libation",
    "Łasicki",
    "Samogitia",
  ],
  keywordsByLang: {
    Pigs: { en: "Pigs", lt: "Kiaulės", lv: "Cūkas" },
    Livestock: { en: "Livestock", lt: "Gyvuliai", lv: "Lopi" },
    "Beer libation": { en: "Beer libation", lt: "Alaus auka", lv: "Alus ziedojums" },
    Samogitia: { en: "Samogitia", lt: "Žemaitija", lv: "Žemaitija" },
  },
  symbols: [],
  locations: [],
  gallery: [],
  materialLegacy: [],
  regionDetails: {
    en: "Lithuania (Samogitia)",
    lt: "Lietuva (Žemaitija)",
    lv: "Lietuva (Žemaitija)",
  },
  tribe: {
    en: "Samogitians",
    lt: "Žemaičiai",
    lv: "Žemaiši",
  },
  period: {
    en: "16th century (Jan Łasicki, c. 1580; printed Basel 1615)",
    lt: "XVI a. (Jonas Lasickis, apie 1580 m.; išspausdinta Bazelyje 1615 m.)",
    lv: "16. gs. (Jans Lasickis, ap 1580; iespiests Bāzelē 1615. g.)",
  },
  references: [
    "Jan Łasicki: De diis Samagitarum caeterorumque Sarmatarum et falsorum Christianorum (Basel, 1615); annotated edition by W. Mannhardt (Riga, 1868) (https://archive.org/stream/lasicki-de-diis-samagitarum-libellus-1866/Lasicki%2C%20De%20Diis%20Samagitarum%20libellus%2C%201866_djvu.txt)",
    "Nijolė Laurinkienė: Alus – apeiginis baltų gėrimas. Tautosakos darbai XLIII (2012) (https://www.llti.lt/failai/05_Laurinkienes.pdf)",
    "Valteris Jaskevičius (Walter C. Jaskiewicz): Jono Lasickio žemaičių dievai: lietuvių mitologijos studija, transl. D. Razauskas. Liaudies kultūra 2010, no. 4, pp. 43–51 (https://etalpykla.lituanistika.lt/object/LT-LDB-0001:J.04~2010~1367173816253/J.04~2010~1367173816253.pdf)",
  ],
};

export const budintojaMeta: DeityMeta = {
  slug: "budintoja",
  name: "Budintoja",
  altNames: {
    en: "Budintaia, Budintoys",
    lt: "Budintaia, Budintojis",
    lv: "Budintaia, Budintoys",
  },
  domain: "God",
  epithet: {
    en: "She Who Wakes the Sleeper",
    lt: "Miegančiojo budintoja",
    lv: "Gulētāja modinātāja",
  },
  summary: {
    en: "Budintoja (Łasicki's Budintaia) is a Samogitian figure named in Jan Łasicki's list of gods with a single gloss: she wakes a sleeping person. Her name is the Lithuanian word for 'one who wakes from sleep', and whether she was a real deity is doubted.",
    lt: "Budintoja (Lasickio Budintaia) – žemaičių būtybė, Jono Lasickio dievų sąraše paaiškinta vienu sakiniu: ji pažadina miegantį žmogų. Jos vardas – lietuvių žodis, reiškiantis „kas budina iš miego“, o tai, ar ji buvo tikra dievybė, abejojama.",
    lv: "Budintoja (Lasicka Budintaia) ir žemaišu būtne, kas Jana Lasicka dievu sarakstā paskaidrota ar vienu teikumu: viņa pamodina guļošu cilvēku. Viņas vārds ir lietuviešu vārds ar nozīmi „tā, kas modina no miega“, un tas, vai viņa bija īsta dievība, tiek apšaubīts.",
  },
  heroImage: "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1600&q=80",
  overlay: "rgba(80, 80, 60, 0.27)",
  accent: "#8a8a6a",
  keywords: [
    "Waking",
    "Morning",
    "Household",
    "Łasicki",
    "Samogitia",
  ],
  keywordsByLang: {
    Waking: { en: "Waking", lt: "Budinimas", lv: "Modināšana" },
    Morning: { en: "Morning", lt: "Rytas", lv: "Rīts" },
    Household: { en: "Household", lt: "Namai", lv: "Mājas" },
    Samogitia: { en: "Samogitia", lt: "Žemaitija", lv: "Žemaitija" },
  },
  symbols: [],
  locations: [],
  gallery: [],
  materialLegacy: [],
  regionDetails: {
    en: "Lithuania (Samogitia)",
    lt: "Lietuva (Žemaitija)",
    lv: "Lietuva (Žemaitija)",
  },
  tribe: {
    en: "Samogitians",
    lt: "Žemaičiai",
    lv: "Žemaiši",
  },
  period: {
    en: "16th century (Jan Łasicki, written c. 1580; printed Basel 1615)",
    lt: "XVI a. (Jonas Lasickis, parašyta apie 1580 m.; išspausdinta Bazelyje 1615 m.)",
    lv: "16. gs. (Jans Lasickis, sarakstīts ap 1580. g.; iespiests Bāzelē 1615. g.)",
  },
  references: [
    "Jan Łasicki: De diis Samagitarum caeterorumque Sarmatarum et falsorum Christianorum (Basel, 1615); annotated edition by W. Mannhardt (Riga, 1868) (https://archive.org/stream/lasicki-de-diis-samagitarum-libellus-1866/Lasicki%2C%20De%20Diis%20Samagitarum%20libellus%2C%201866_djvu.txt)",
    "Valteris Jaskevičius (Walter C. Jaskiewicz): Jono Lasickio žemaičių dievai: lietuvių mitologijos studija, transl. D. Razauskas. Liaudies kultūra 2010, Nr. 4 (https://tautosmenta.lt/wp-content/uploads/2013/12/Vertimai/Jaskevicius_LK_2010_4_verte_Razauskas.pdf)",
  ],
};

export const derintojasMeta: DeityMeta = {
  slug: "derintojas",
  name: "Derintojas",
  altNames: {
    en: "Derfintos, Dirintojas",
    lt: "Derfintos, Dirintojas",
    lv: "Derintojs, Derfintos",
  },
  domain: "God",
  epithet: {
    en: "The Peacemaker",
    lt: "Sutaikytojas",
    lv: "Samierinātājs",
  },
  summary: {
    en: "Derintojas (Łasicki's Derfintos) is a Samogitian figure named in Jan Łasicki's list of gods with a single gloss: he brings about peace. His name is the Lithuanian word for 'reconciler', and in Samogitia a derintojas was the impartial go-between who brought two sides to agreement in a sale or a match.",
    lt: "Derintojas (Lasickio Derfintos) – žemaičių būtybė, Jono Lasickio dievų sąraše paaiškinta vienu sakiniu: jis sutaiko. Jo vardas – lietuvių žodis, reiškiantis „sutaikytojas“, o žemaičiuose derintoju vadintas nešališkas tarpininkas, suvedantis šalis į sutarimą perkant, parduodant ar piršlybose.",
    lv: "Derintojs (Lasicka Derfintos) ir žemaišu tēls, kas Jana Lasicka dievu sarakstā paskaidrots ar vienu teikumu: viņš panāk mieru. Viņa vārds ir lietuviešu vārds ar nozīmi „samierinātājs“, un Žemaitijā par derintoju sauca objektīvu starpnieku, kas pirkšanā, pārdošanā vai precībās noveda puses līdz vienošanās.",
  },
  heroImage: "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1600&q=80",
  overlay: "rgba(80, 80, 60, 0.27)",
  accent: "#8a8a6a",
  keywords: [
    "Peace",
    "Reconciliation",
    "Łasicki",
    "Samogitia",
  ],
  keywordsByLang: {
    Peace: { en: "Peace", lt: "Taika", lv: "Miers" },
    Reconciliation: { en: "Reconciliation", lt: "Sutaikymas", lv: "Samierināšana" },
    Samogitia: { en: "Samogitia", lt: "Žemaitija", lv: "Žemaitija" },
  },
  symbols: [],
  locations: [],
  gallery: [],
  materialLegacy: [],
  regionDetails: {
    en: "Lithuania (Samogitia)",
    lt: "Lietuva (Žemaitija)",
    lv: "Lietuva (Žemaitija)",
  },
  tribe: {
    en: "Samogitians",
    lt: "Žemaičiai",
    lv: "Žemaiši",
  },
  period: {
    en: "16th century (Jan Łasicki, written c. 1580; printed Basel 1615)",
    lt: "XVI a. (Jonas Lasickis, parašyta apie 1580 m.; išspausdinta Bazelyje 1615 m.)",
    lv: "16. gs. (Jans Lasickis, sarakstīts ap 1580. g.; iespiests Bāzelē 1615. g.)",
  },
  references: [
    "Jan Łasicki: De diis Samagitarum caeterorumque Sarmatarum et falsorum Christianorum (Basel, 1615); annotated edition by W. Mannhardt (Riga, 1868) (https://archive.org/stream/lasicki-de-diis-samagitarum-libellus-1866/Lasicki%2C%20De%20Diis%20Samagitarum%20libellus%2C%201866_djvu.txt)",
    "Valteris Jaskevičius (Walter C. Jaskiewicz): Jono Lasickio žemaičių dievai: lietuvių mitologijos studija, transl. D. Razauskas. Liaudies kultūra 2010, Nr. 4 (https://etalpykla.lituanistika.lt/object/LT-LDB-0001:J.04~2010~1367173816253/J.04~2010~1367173816253.pdf)",
  ],
};

export const gediminasMeta: DeityMeta = {
  slug: "gediminas",
  name: "Gediminas",
  altNames: {
    en: "Gediminas",
    lt: "Gediminas",
    lv: "Ģedimins",
  },
  domain: "Person",
  epithet: {
    en: "Grand Duke of Lithuania and Dreamer of the Iron Wolf",
    lt: "Lietuvos didysis kunigaikštis, sapnavęs Geležinį vilką",
    lv: "Lietuvas dižkunigaitis, kas sapņoja Dzelzs vilku",
  },
  summary: {
    en: "Gediminas (c. 1275–1341), Grand Duke of Lithuania from 1316, founder of the Gediminid dynasty and author of the Latin letters of 1323 that first name Vilnius. In the 16th-century chronicle legend he dreams of a howling iron wolf on a hill by the Vilnia, and his priest Lizdeika reads it as the sign to found the capital Vilnius.",
    lt: "Gediminas (apie 1275–1341) – Lietuvos didysis kunigaikštis nuo 1316 m., Gediminaičių dinastijos pradininkas, 1323 m. lotyniškų laiškų, kuriuose pirmą kartą paminėtas Vilnius, autorius. XVI a. metraščių padavime jis susapnuoja ant kalno prie Vilnios staugiantį geležinį vilką, o žynys Lizdeika tai išaiškina kaip ženklą įkurti sostinę Vilnių.",
    lv: "Ģedimins (ap 1275–1341) – Lietuvas dižkunigaitis no 1316. gada, Ģediminaišu dinastijas aizsācējs un 1323. gada latīnisko vēstuļu autors, kurās pirmoreiz minēta Viļņa. 16. gadsimta hronikas teikā viņš sapņo par gaudojošu dzelzs vilku kalnā pie Viļņas upes, un priesteris Lizdeika to izskaidro kā zīmi dibināt galvaspilsētu Viļņu.",
  },
  heroImage: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1600&q=80",
  overlay: "rgba(216, 150, 70, 0.22)",
  accent: "#d6a74f",
  keywords: [
    "Grand Duke",
    "Iron wolf",
    "Vilnius",
    "Lizdeika",
    "Letters of 1323",
  ],
  keywordsByLang: {
    "Grand Duke": { en: "Grand Duke", lt: "Didysis kunigaikštis", lv: "Dižkunigaitis" },
    "Iron wolf": { en: "Iron wolf", lt: "Geležinis vilkas", lv: "Dzelzs vilks" },
    Vilnius: { en: "Vilnius", lt: "Vilnius", lv: "Viļņa" },
    Lizdeika: { en: "Lizdeika", lt: "Lizdeika", lv: "Lizdeika" },
    "Letters of 1323": { en: "Letters of 1323", lt: "1323 m. laiškai", lv: "1323. gada vēstules" },
  },
  symbols: [],
  locations: [],
  gallery: [],
  materialLegacy: [],
  regionDetails: {
    en: "Lithuania (Aukštaitija / Vilnius, Trakai, Kernavė)",
    lt: "Lietuva (Aukštaitija / Vilnius, Trakai, Kernavė)",
    lv: "Lietuva (Augštaitija / Viļņa, Traķi, Kernave)",
  },
  tribe: {
    en: "Lithuanians",
    lt: "Lietuviai",
    lv: "Lietuvieši",
  },
  period: {
    en: "14th century (reigned 1316–1341; letters of 1322–1323); founding legend first recorded in the 1530s chronicles",
    lt: "XIV a. (valdė 1316–1341 m.; laiškai 1322–1323 m.); įkūrimo padavimas užrašytas XVI a. 4-ojo dešimtmečio metraščiuose",
    lv: "14. gs. (valdīja 1316–1341; vēstules 1322–1323); dibināšanas teika pierakstīta 16. gs. 30. gadu hronikās",
  },
  references: [
    "Visuotinė lietuvių enciklopedija: Gediminas (https://www.vle.lt/straipsnis/gediminas/)",
    "Visuotinė lietuvių enciklopedija: Gedimino laiškai (https://www.vle.lt/straipsnis/gedimino-laiskai/)",
    "Kęstutis Gudmantas: The Lithuanian Chronicles' Tale of the Founding of Vilnius: Myth or History? (https://ldkistorija.lt/?p=8436)",
    "Chronicle of Bychowiec (Bychovco kronika, 16th c.)",
  ],
};

export const glandeMeta: DeityMeta = {
  slug: "glande",
  name: "Glande",
  altNames: {
    en: "Glandas",
    lt: "Glandas, Glande",
    lv: "Glandas, Glande",
  },
  domain: "Person",
  epithet: {
    en: "Leader of the Sambians in the Great Prussian Uprising (1260–1274)",
    lt: "Sembų vadas per Didįjį prūsų sukilimą (1260–1274)",
    lv: "Sambiešu vadonis Lielajā prūšu sacelšanās laikā (1260–1274)",
  },
  summary: {
    en: "Glande (Lithuanian Glandas) was a 13th-century Prussian noble from the Rinava district west of Königsberg who led the Sambians in the Great Prussian Uprising against the Teutonic Order, and was among the few Prussian nobles who later went over to the Order's side.",
    lt: "Glandas (Glande) – XIII a. prūsų didžiūnas iš Rinavos valsčiaus į vakarus nuo Karaliaučiaus, per Didįjį prūsų sukilimą vadovavęs sembams prieš Vokiečių ordiną ir vėliau buvęs vienas iš nedaugelio prūsų didikų, perėjusių į ordino pusę.",
    lv: "Glande (lietuviski Glandas) bija 13. gadsimta prūšu dižciltīgais no Rinavas novada uz rietumiem no Karalaučiem, kurš Lielajā prūšu sacelšanās laikā vadīja sambiešus pret Vācu ordeni un vēlāk bija viens no nedaudzajiem prūšu muižniekiem, kas pārgāja ordeņa pusē.",
  },
  heroImage: "https://images.unsplash.com/photo-1509023464722-18d996393ca8?auto=format&fit=crop&w=1600&q=80",
  overlay: "rgba(210, 126, 66, 0.26)",
  accent: "#d78d52",
  keywords: [
    "Sambia",
    "Prussian uprising",
    "Teutonic Order",
    "Königsberg",
    "Nobility",
  ],
  keywordsByLang: {
    Sambia: { en: "Sambia", lt: "Semba", lv: "Sambija" },
    "Prussian uprising": { en: "Prussian uprising", lt: "Prūsų sukilimas", lv: "Prūšu sacelšanās" },
    "Teutonic Order": { en: "Teutonic Order", lt: "Vokiečių ordinas", lv: "Vācu ordenis" },
    "Königsberg": { en: "Königsberg", lt: "Karaliaučius", lv: "Karalauči" },
    Nobility: { en: "Nobility", lt: "Didžiūnai", lv: "Dižciltīgie" },
  },
  symbols: [],
  locations: [],
  gallery: [],
  materialLegacy: [],
  regionDetails: {
    en: "Old Prussia (Sambia; Rinava district west of Königsberg)",
    lt: "Senovės Prūsija (Semba; Rinavos valsčius į vakarus nuo Karaliaučiaus)",
    lv: "Senprūsija (Sambija; Rinavas novads uz rietumiem no Karalaučiem)",
  },
  tribe: {
    en: "Sambians, Old Prussians",
    lt: "Sembai, prūsai",
    lv: "Sambieši, prūši",
  },
  period: {
    en: "13th century (Great Prussian Uprising, 1260–1274)",
    lt: "XIII a. (Didysis prūsų sukilimas, 1260–1274 m.)",
    lv: "13. gs. (Lielā prūšu sacelšanās, 1260–1274)",
  },
  references: [
    "Visuotinė lietuvių enciklopedija: Glandas (https://www.vle.lt/straipsnis/glandas/)",
    "Visuotinė lietuvių enciklopedija: Didysis prūsų sukilimas (https://www.vle.lt/straipsnis/didysis-prusu-sukilimas/)",
    "Visuotinė lietuvių enciklopedija: Vitingai (https://www.vle.lt/straipsnis/vitingai/)",
  ],
};

export const skomantasMeta: DeityMeta = {
  slug: "skomantas",
  name: "Skomantas",
  altNames: {
    en: "Scumandus, Skomand",
    lt: "Skomantas, Scumandus",
    lv: "Skomants, Scumandus",
  },
  domain: "Person",
  epithet: {
    en: "Last great war leader of the Sudovians (13th century)",
    lt: "Paskutinis didysis sūduvių karo vadas (XIII a.)",
    lv: "Pēdējais lielais sūdavu karavadonis (13. gs.)",
  },
  summary: {
    en: "Skomantas (Latin Scumandus) was a 13th-century Sudovian prince and supreme commander of the Yotvingians who fought the Teutonic Order in and after the Great Prussian Uprising, and in 1283 surrendered and was baptised with hundreds of his people.",
    lt: "Skomantas (lot. Scumandus) – XIII a. sūduvių kunigaikštis, visų jotvingių vyriausiasis vadas, kovojęs su Vokiečių ordinu per Didįjį prūsų sukilimą ir po jo, o 1283 m. pasidavęs ir apsikrikštijęs su šimtais savo žmonių.",
    lv: "Skomants (latīniski Scumandus) bija 13. gadsimta sūdavu kunigaitis un visu jātvingu virspavēlnieks, kas cīnījās pret Vācu ordeni Lielās prūšu sacelšanās laikā un pēc tās, bet 1283. gadā padevās un kristījās kopā ar simtiem savu ļaužu.",
  },
  heroImage: "https://images.unsplash.com/photo-1509023464722-18d996393ca8?auto=format&fit=crop&w=1600&q=80",
  overlay: "rgba(210, 126, 66, 0.26)",
  accent: "#d78d52",
  keywords: [
    "Sudovia",
    "Yotvingians",
    "Teutonic Order",
    "Prussian uprising",
    "Baptism",
  ],
  keywordsByLang: {
    Sudovia: { en: "Sudovia", lt: "Sūduva", lv: "Sūdavija" },
    Yotvingians: { en: "Yotvingians", lt: "Jotvingiai", lv: "Jātvingi" },
    "Teutonic Order": { en: "Teutonic Order", lt: "Vokiečių ordinas", lv: "Vācu ordenis" },
    "Prussian uprising": { en: "Prussian uprising", lt: "Prūsų sukilimas", lv: "Prūšu sacelšanās" },
    Baptism: { en: "Baptism", lt: "Krikštas", lv: "Kristības" },
  },
  symbols: [],
  locations: [],
  gallery: [],
  materialLegacy: [],
  regionDetails: {
    en: "Sudovia (Kresmena district; Lake Skomantas near Ełk); later north-western Sambia",
    lt: "Sūduva (Kresmenos valsčius; Skomantų ežeras prie Elko); vėliau Sembos šiaurės vakarai",
    lv: "Sūdavija (Kresmenas novads; Skomanta ezers pie Elkas); vēlāk Sambijas ziemeļrietumi",
  },
  tribe: {
    en: "Sudovians (Yotvingians)",
    lt: "Sūduviai (jotvingiai)",
    lv: "Sūdavi (jātvingi)",
  },
  period: {
    en: "13th century (active 1263–1283; chronicled by Peter of Dusburg, 1326)",
    lt: "XIII a. (veikė 1263–1283 m.; aprašė Petras Dusburgietis, 1326 m.)",
    lv: "13. gs. (darbojās 1263–1283; aprakstījis Pēteris no Dusburgas, 1326)",
  },
  references: [
    "Visuotinė lietuvių enciklopedija: Skomantas (https://www.vle.lt/straipsnis/skomantas-1/)",
    "Visuotinė lietuvių enciklopedija: Sūduviai (https://www.vle.lt/straipsnis/suduviai/)",
    "Petrus de Dusburg, Chronicon Prussiae (Frankfurt–Leipzig–Königsberg, 1679), cap. CCVI: De Conversione Scumandi Capitanei Sudovvitarum (https://digital.ub.uni-paderborn.de/download/pdf/758010.pdf)",
  ],
};

export const baubasMeta: DeityMeta = {
  slug: "baubas",
  name: "Baubas",
  altNames: {
    en: "Bauba, Bubas, Babaušis, Babaužis",
    lt: "Bauba, bubas, babaušis, babaužis",
    lv: "Bauba, bubas, babaušis, babaužis",
  },
  domain: "Creature",
  epithet: {
    en: "Lithuanian Bogey of the Dark Corners",
    lt: "Tamsių kampų vaikų baidyklė",
    lv: "Tumšo kaktu bērnu biedēklis",
  },
  summary: {
    en: "Baubas is the best-known Lithuanian children's bogey: a shapeless being of dark corners, wells and rye fields, called up in warnings and lullabies.",
    lt: "Baubas – plačiausiai žinoma lietuvių vaikų baidyklė: beformė tamsių kampų, šulinių ir rugių būtybė, minima gąsdinimuose ir lopšinėse.",
    lv: "Baubas ir pazīstamākais lietuviešu bērnu biedēklis: bezveidīga tumšu kaktu, aku un rudzu lauku būtne, ko piesauc brīdinājumos un šūpuļdziesmās.",
  },
  heroImage: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1600&q=80",
  overlay: "rgba(118, 148, 110, 0.24)",
  accent: "#9bb07a",
  keywords: [
    "bogey",
    "Baubas",
    "Maumas",
    "lullabies",
    "darkness",
  ],
  keywordsByLang: {
    bogey: { en: "bogey", lt: "baidyklė", lv: "biedēklis" },
    Baubas: { en: "Baubas", lt: "Baubas", lv: "Baubas" },
    Maumas: { en: "Maumas", lt: "Maumas", lv: "Maumas" },
    lullabies: { en: "lullabies", lt: "lopšinės", lv: "šūpuļdziesmas" },
    darkness: { en: "darkness", lt: "tamsa", lv: "tumsa" },
  },
  symbols: [],
  locations: [],
  gallery: [],
  materialLegacy: [],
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
    en: "19th century (recorded children's warnings)",
    lt: "XIX a. (užrašyti vaikų gąsdinimai)",
    lv: "19. gs. (pierakstīti bērnu baidīšanas teicieni)",
  },
  references: [
    "Vita Džekčioriūtė: baubo ir maumo atvejis, Rubinaitis 2023, Nr. 4 (108) (https://www.ibbylietuva.lt/rubinaitis/2023-nr-4-108/tradiciniu-lietuviu-mitiniu-butybiu-vaizdiniu-transformacijos-siuolaikineje-lietuviu-vaiku-literaturoje-baubo-ir-maumo-atvejis/)",
    "Vita Džekčioriūtė-Medeišienė: Vaikų gąsdinimai tradicinėje lietuvių pasaulėjautoje, Tautosakos darbai 51 (2016) (https://journals.vu.lt/td/article/download/28890/28074/65423)",
    "Gintaras Beresnevičius: Baubas, maumas ir babaušis (http://www.lithuanian.net/lt/baubas.htm)",
  ],
};

export const kriweMeta: DeityMeta = {
  slug: "kriwe",
  name: "Krivis",
  altNames: { en: "Kriwe (Criwe)", lt: "Krivis", lv: "Krīvs" },
  domain: "Person",
  epithet: {
    en: "Chief priest of the Balts at Romuva",
    lt: "Baltų vyriausiasis žynys Romuvoje",
    lv: "Baltu augstākais priesteris Romovē",
  },
  summary: {
    en: "The krivis (Criwe) was the chief priest of the Balts, described in 1326 as living at Romuva in Nadruvia, revered like a pope, tending a perpetual fire and sending envoys with his staff.",
    lt: "Krivis (Criwe) – baltų vyriausiasis žynys, 1326 m. kronikoje aprašytas kaip gyvenęs Romuvoje Nadruvoje, gerbtas tarsi popiežius, kūrenęs amžinąją ugnį ir siuntęs pasiuntinius su savo lazda.",
    lv: "Krīvs (Criwe) bija baltu augstākais priesteris, kas 1326. gada hronikā aprakstīts kā Romovē Nadruvā dzīvojošs, godāts kā pāvests, uzturējis mūžīgo uguni un sūtījis sūtņus ar savu zizli.",
  },
  heroImage: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1600&q=80",
  overlay: "rgba(216, 150, 70, 0.22)",
  accent: "#d6a74f",
  keywords: ["high priest", "krivis", "Criwe", "Romuva", "krivūlė"],
  symbols: [{ label: "Sacred symbols", detail: "Krivūlė staff, perpetual fire, sacred oak" }],
  locations: [],
  gallery: [],
  materialLegacy: [{ en: "Krivūlė summoning staffs", lt: "Krivūlės", lv: "Sasaukšanas zižļi (krivūles)" }],
  regionDetails: { en: "Old Prussia (Nadruvia)", lt: "Senovės Prūsija (Nadruva)", lv: "Senprūsija (Nadruva)" },
  tribe: { en: "Old Prussians", lt: "Senovės prūsai", lv: "Senprūši" },
  period: {
    en: "First recorded in 1326 (Peter of Dusburg)",
    lt: "Pirmą kartą paminėtas 1326 m. (Petras Dusburgietis)",
    lv: "Pirmoreiz minēts 1326. gadā (Pēteris no Dusburgas)",
  },
  references: [
    "Peter of Dusburg: Chronicon terrae Prussiae (1326), III, 5",
    "Visuotinė lietuvių enciklopedija: krivis (https://www.vle.lt/straipsnis/krivis/)",
    "Visuotinė lietuvių enciklopedija: Romuva (https://www.vle.lt/straipsnis/romuva/)",
    "Visuotinė lietuvių enciklopedija: krivūlė (https://www.vle.lt/straipsnis/krivule/)",
    "Rasa Mažeika: study of Dusburg's Criwe passage, Acta Historica Universitatis Klaipedensis, 2023 (https://e-journals.ku.lt/journal/AHUK/article/2897)",
  ],
};

export const laimdotaMeta: DeityMeta = {
  slug: "laimdota",
  name: "Laimdota",
  altNames: {
    en: "Laimdota",
    lt: "Laimdota",
    lv: "Laimdota",
  },
  domain: "Person",
  epithet: {
    en: "Daughter of Burtnieks, Beloved of Lāčplēsis",
    lt: "Burtniekso duktė, Lāčplėsio mylimoji",
    lv: "Burtnieka meita, Lāčplēša mīļotā",
  },
  summary: {
    en: "Laimdota is the heroine of Andrejs Pumpurs's epic Lāčplēsis (1888): the learned daughter of Burtnieks who reads the scrolls of the sunken castle and becomes the hero's wife.",
    lt: "Laimdota – Andrejaus Pumpuro epo Lāčplēsis (1888) herojė: mokyta Burtniekso duktė, skaitanti nugrimzdusios pilies ritinius ir tampanti didvyrio žmona.",
    lv: "Laimdota ir Andreja Pumpura eposa Lāčplēsis (1888) varone: gudrā Burtnieka meita, kas lasa nogrimušās pils tīstokļus un kļūst par varoņa sievu.",
  },
  heroImage: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1600&q=80",
  overlay: "rgba(118, 138, 152, 0.2)",
  accent: "#b3c0c9",
  keywords: [
    "Lāčplēsis",
    "Burtnieks",
    "Pumpurs",
    "Laimdota",
  ],
  symbols: [],
  locations: [],
  gallery: [],
  materialLegacy: [],
  regionDetails: {
    en: "Latvia (Vidzeme)",
    lt: "Latvija (Vidžemė)",
    lv: "Latvija (Vidzeme)",
  },
  tribe: {
    en: "Latvians",
    lt: "Latviai",
    lv: "Latvieši",
  },
  period: {
    en: "19th century (Pumpurs, 1888)",
    lt: "XIX a. (Pumpurs, 1888 m.)",
    lv: "19. gs. (Pumpurs, 1888)",
  },
  references: [
    "Andrejs Pumpurs: Lāčplēsis (Rīga, 1888) (https://wikisource.org/wiki/L%C4%81%C4%8Dpl%C4%93sis/II_dzied%C4%81jums)",
    "Andrejs Pumpurs: Bearslayer, tr. Arthur Cropley (https://www.gutenberg.org/ebooks/17445)",
    "Latvijas kultūras kanons: Uguns un nakts (https://kulturaskanons.lv/?p=492)",
  ],
};
