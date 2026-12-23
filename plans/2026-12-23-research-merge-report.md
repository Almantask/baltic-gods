# Research merge report (2026-12-23)

The retired `ai/research/` folder can be restored from the local tag `pre-research-merge`:
`git checkout pre-research-merge -- ai/research`

This file records what did **not** go onto the pages. Nothing here is verified.

The first-wave festival pages (uzgavenes, usindiena, jani, rasos, peterdiena, zoline) have no per-page notes below: those reports were lost when a usage limit stopped the run.

## Outcomes

| Outcome | Pages |
|---|---|
| created | 26 |
| merged | 138 |
| nothing-new | 57 |
| folded-into-other | 1 |
| skipped-condition-failed | 3 |

Facts added: 842. Claims rejected: 1263.

## Entries the metadata pass flagged for removal

- aukstaiciai-lake: 'Lake Moon Ladder' is fictional by the dossier's own admission; invented reference and ritual
- druskininkai-mist: 'Nemunas Mist Hollow' appears fictional; nothing confirmed
- kaunas-hearth: 'Kaunas Hearth Archive' appears fictional
- klaipeda-drift: 'Klaipėda Drift Line' cult site appears invented
- madona-ember: 'Madona Ember Seat' appears fictional; the gabija deity meta also points to it
- riga-spires: 'Riga Spire Line' appears fictional
- siauliai-hill: 'Saulės Kalnas' rituals unsourced; no registry object found
- sigulda-springs: 'Sigulda Fate Springs' unsourced; a real replacement would be Gūtmaņa Cave, already covered by two other entries
- zemaitija-sky: 'Žemaitija Star Field' is invented; its coordinates are near Medvėgalis, which already has its own entry (medvegalis-hill)
- gauja-corridor or turaida-springs: both now describe Gūtmaņa Cave, so consider merging them
- saukstis: its only basis ('Szuksztim pro muscis') is not in Łasicki
- slaitis: the Łasicki quote was not found in two full-text editions; no other source
- negali: no source attests such a deity
- devintos: the deity, its variant names and attributions could not be found
- kizmas: no source for the theonym
- kempe: a common noun for tree fungus, no attested being
- miline: no attested being; its VLE citations contain no folklore
- debess-mate: meta-only, no verified fact, broken URL, invented location
- zvaigznes-mate: meta-only, invented rites and location
- meness-mate: meta-only, invented lake cult
- rita-mate: meta-only, no verified fact
- vakara-mate: meta-only, no verified fact
- dienas-mate: meta-only, no verified fact
- nakts-mate: current meta looks invented, though Šmits does list the name, so rewriting is an alternative to removal
- Editorial review rather than certain fabrication: rungis, spindulys, ugniazaltis (no scholarly attestation of the name), pjutis-dievas, duobkasis, salna-mate, lietus-mate
- No deity meta entry in part-a looks entirely fabricated.
- Location ventspils-shore ('Ventspils Tide Silver Shore', in the locations metadata): the report flags the menulis framing as invented.
- Location aukstaiciai-lake ('Lake Moon Ladder'): the name and lunar-path ritual look invented and the menulis page does not support them; needs checking by whoever owns the locations metadata.
- erketus: its only claimed primary source (Łasicki) does not contain it, its VLE link returns 404, and the report found no reliable source.
- ejaguste: the form is absent from Łasicki and no reliable source for the figure was found.
- linksmine: no reliable source was found, and the Łasicki 'Lymschnis' attribution was wrong.

## Metadata changes not applied

- The 9 unverified entries keep their invented names, descriptions and significance. Their 2 remaining references are general works not shown to mention these sites.
- latgale-hive: siteType '"World tree" analog sites' kept although the note says it should change, because no existing category clearly fits. Coordinates are a generic Latgale point and there is no Latgale evidence. Only one verified reference exists.
- Coordinates kept without new confirmation: aukstaitija-oaks, samogitia-stand and vilnius-thread (generic points, no attested site), plus kernave-mounds, kolka-surge, nida-dunes, romuva-sanctuary (site never securely located), ventspils-shore, jurmala-shore, sventaragis-valley and zilaiskalns-hill (OpenStreetMap agrees closely).
- staburags-cliff EN page Section 6 still lists a non-existent enciklopedija.lv 'Staburags Cliff' URL under Academic References (MDX not edited).
- turaida-springs MDX still carries the unsupported 'blessed by Laima' and midwife linen claims, and also overlaps gauja-corridor (MDX not edited).
- Deity metadata in src/content/deities/meta/*.ts still uses old location names and claims (telsiai-altars, latgale-hive, ventspils-shore, madona-ember and others); outside this file.
- Other entries in locations/meta.ts that are not in the change list still carry 'kvr.kultura.lt' and 'enciklopedija.lv/skirklis/<English title>' references of the same fabricated pattern; not touched.
- No tests, build or type check were run, as instructed. Tests or components that rely on the old names may need checking.
- Praamžimas was not added to beings: no page or slug exists for him
- locationIds were kept (klaipeda-drift for Jūratė; aukstaitija-oaks and kernave-mounds for Perkūnas), although neither story page names those sites; review whether the links should stay
- perkunas-and-the-devil: the existing Vėlius and Basanavičius references were kept; the page's own reference list does not include Vėlius (Basanavičius appears only through the PDF)
- The other stories in meta.ts are not listed in stories.json and were not touched
- No tests, build or git were run
- sumpurnis: the meta was not fact-checked or revised beyond the typo. The report says nothing is new and the page still needs a separate fact-check and restructuring pass; its locations and references are unverified here.
- Map coordinates kept without online confirmation: videvutis and prutenis Rikojotas points (marked approximate in the description), herkus-monte Pokarvis (marked approximate), spidola Burtnieki, kangars Lielie Kangari, pajauta Kernavė, sventaragis valley, namejs Tērvete, milzinai Medvėgalis.
- kangars: the link between the Lielie Kangari ridge near Ropaži and the epic's Kangari hills was not verified. The location text now says only that the ridge bears the name.
- New entries (baubas, budintoja, derintojas, gediminas, glande, gondu, kremata, kriwe, laimdota, skomantas): compared with their pages, no meta changes made. The registration that their report notes ask for is already in deities/index.ts for those checked, and index.ts was not edited.
- Outside this file: the sumpurnis location records in src/content/locations/meta.ts were not checked. The report's side finding about the pizius page was not addressed.
- No tests or build run. Only a syntax and required-field check of part-e.ts was done. Tests that depend on the removed locations or the old wording were not run.
- sietynas, krumine and other entries: offline or book references carried over from the old meta or pages were not independently checked
- bangu-mate: the Šmits caveat about a possible later coinage was not added
- dausos, samanis, duobkasis, sutartiniu-dievaiciai, spindulys, rungis, upes-mate, lietus-mate, salna-mate: meta text left as is (no verified replacement, or only unverified items flagged in the report)
- devintos, kempe, kizmas, negali: left untouched, including summaries, locations and references that the report calls unverified
- Unsourced locations or symbols that the report did not call out were kept (e.g. aspelenie, kurvaitis, deives-valdytojos, skalsa, maro-deive, martins, dausos); their coordinates were not verified
- ezeru-seimininke: no Lake Plateliai location added, because the existing id is Aukštaitija-specific and ids must not change; the invented location was removed
- maro-deive: the Latvian name 'Mēra māte' and the broken Section 6 URL concern the MDX page and were not touched
- ladutis and tiklis have no report notes and were not changed
- Coordinates were not checked online or changed. Those of the retained locations without their own page (laima-footprint-stones, baltic-pirts-birth, paudruve-marsh-woodland, kiskio-baznycia-genionys, vilkpedes-belt, ausrines-kalnas-kaltinenai, usinakmens, romuva-sacred-oak) remain unverified.
- Names, coordinates and site types of locations that have their own pages come from src/content/locations/meta.ts, which was not edited. Only the unused fallback text in part-a was neutralised for them.
- Aušrinės kalnas was not added as a menulis location because its coordinates are unchecked.
- mara: relatedFestivals (maras-diena) cannot be added because DeityMeta has no such field.
- perkunas: the unverified 'Perkūnas Tikras' and Diviriks subsections are still in the MDX (not editable here) and need a fact-check. Likewise laima's 'Laimė (Abstract)' subsection.
- heroImage, overlay and accent were left as they were.
- No new coordinates added. zaltys, sovijus, gabjauja, saules-meitas, veja-mate, slogute and vilkacis now have locations: [] because their old points rested on unsupported claims and no replacement was confirmed.
- lacplesis: coordinates [56.7, 25.1] of the daugava-staburags-canyon point are unchanged and not verified against the river; the id keeps the 'staburags' name although the page does not mention Staburags.
- juras-mate and udens-mate: meta unchanged. It matches the current pages, but those pages hold unverified material and need their own fact-check.
- janis, vaizgantas, vejopatis, dimstipatis: notes proposed no factual meta change, so only small wording and reference fixes.
- ragana: Latvian encyclopedia link 107775 was dropped from meta, but the MDX still has it and other site-root links.
- birzulis, kirnis, swayxtix, pilvytis: MDX Section 6 still has brms-vol-2 or site-root links; MDX was outside this task.
- Central pages in src/content/locations (e.g. rundale-fields) were not edited; they override the deity meta's location text.
- neringa was not in the notes and its page was not fact-checked against the meta; its gallery, location significance and remaining references are unverified.
- Only a syntax and basic-invariant check was run on the file; no type check, tests or build. A read-only 'git diff --stat' was accidentally included in one search command that timed out and was stopped.
- gegute domain God -> Creature: the report only says to consider it, and the pages sit under gods/, so it needs a maintainer decision.
- veliuona relatedFestivals (velines, velu-laiks): DeityMeta has no such field.
- No new coordinates were looked up. The retained coordinates for Dūkštos and Aleksotas are the old ones and were not checked online.
- pirts-mate and kapu-mate meta left as is: their reports propose no changes. Their daina numbers and Einhorn claims were not fact-checked.
- cela-mate has no report entry and was not reviewed.
- vilku-mate: whether the being is attested at all still needs a fact-check (LFK, garamantas.lv or Šmits). rasa: whether it is an attested deity at all is also unconfirmed.
- The tiruma-mate Jordan 2004 reference comes from the report note; I did not open the book.
- erketus now has only one reference (Beresnevičius, not checked) and linksmine only one generic institute link; I found no second verified source in the pages or reports.
- The MDX pages for erketus, ejaguste, linksmine, piena-mate, tiruma-mate, vilku-mate, kapu-mate, pirts-mate and majas-mate still contain unverified or contradicted claims (for example erketus still cites Łasicki). I did not edit MDX.
- Symbols for some entries (giraitis, asvieniai, ejaguste, linksmine and others) still reflect unsourced narrative that remains on their pages.

## Per page: agent notes and rejected claims

### deity:aitvaras (merged)

Restructured the page into the mandatory 6 sections in all three languages (it previously had free-form sections; the LT and LV files were badly garbled machine text and were fully rewritten natively). Removed the Regional Variants block and folded Pūķis into Sections 1-5. Proposed meta changes: altNames could add 'kaukas (Samogitian), damavykas, sparyžius, koklikas, skalsininkas, gausinėlis'; references add 'Łasicki, ed. Mannhardt 1868' and 'Šmits, Latviešu tautas ticējumi (1940-41), Pūķis 25126-25178'; period: drop 'documented in Witch Trial Records' (unverified) and consider adding Latvian records from 1610 (Fabricius); the LNE URL in references (enciklopedija.lv/skirklis/Pūķis) returns no article - replace or remove; summary 'flying fiery serpent or comet-streak' is acceptable (flying great snake attested in Latvian, fireball in VLE). Grabnyčios festival page already covers the candle detail.

- **wrong:** Łasicki records Aitvaras as a 'flying spirit of the night' — Łasicki says 'incubus, qui post sepes habitat' (lives behind fences).
- **wrong:** Existing page: Łasicki documented the acquisition ritual among the Samogitians — Łasicki gives only the one-line note; acquisition lore comes from later folklore. Removed.
- **wrong:** Existing page: hatched from the egg of a seven-year-old rooster (Lithuanian) — VLE: 9- or 12-year-old rooster for aitvaras; seven years is attested only for the Latvian pūķis (Šmits 25161, 25163). Corrected.
- **unverified:** Existing page: witch-trial records of the 16th-17th c. document confessions of Aitvaras ownership — Searched; no accessible source found (Jablonskis/Jasas 'Raganų teismai Lietuvoje' not checked). Removed from page; meta period still mentions witch-trial records.
- **unverified:** Existing page: fed with milk; pact with a spirit already circling a new farmstead; bought from a sorcerer — Replaced with VLE-verified feeding and acquisition.
- **unverified:** Existing page: Pūķis recorded by Einhorn in his 1649 Historia Lettica; fed fried eggs (pantāgs) in the granary corner — Šmits cites Einhorn 1636 for the detailed description; pantāgs as pūķis food not found. Replaced with Einhorn 1636 and verified offerings.
- **unverified:** Pūķa pēda (dragon's footprint), scorched or frost-cold ring; 'guest with a temper' phrase; wool lock at the gate; green flame — Not in Šmits' pūķis entries; likely invented.
- **unverified:** Praetorius describes 'Putkis' rewarded with porridge, juniper burned to drive it off — Not checked in Deliciae Prussicae; not added.
- **unverified:** Pūķis etymology from Low German Puk/Putz — VLE lists German Puck only as a parallel figure, not as etymon.
- **unverified:** Fed with blood / honey-porridge; Vėlius 'common Proto-Baltic fire-serpent'; Beresnevičius 'transitional figure'; region Prussia, tribe Prussians — No source opened confirms these.

### deity:algis (merged)

Corrected Sections 1-2 direction of mediation (see rejected). Remaining Sections 3-5 items (hearth smoke imagery, white feathers, crossroads/hilltop sites, smoke offerings, crossroads invocations) are unsourced and partly premised on upward prayer-carrying; recommend an audit/removal pass. Could not verify the exact Latin wording 'Algi tanquam angelum' (page keeps it). Proposed meta reference: Alisauskas 2006.

- **unverified:** Algis/Prigirstis/Srutis/Slaitis as 'Minor Voices of the household'; Srutis = river current deity; Slaitis = hillside guardian — Not relevant to this page / no source opened for Srutis or Slaitis functions; routed only Algis here.
- **wrong:** Algis conveys human prayers upward to the gods — Alisauskas: Algis carries the gods' will down to people; the upward (people-to-gods) role belongs to Prigirstis. Existing page bullets saying so were corrected; the 'Morning Petitions' Section 5 bullet asking Algis to carry household needs to the gods was removed for the same reason.
- **unverified:** Symbols message scroll, whispering lips, wing; etymology *alg- 'message/news' — No source; *alg- 'message' meaning not found.
- **unverified:** Latvian equivalence with Zemes mate / Dieva deli — Dossier only.

### deity:apideme (merged)

Removed the scholar-name paragraph from Section 1 (house rule: no scholar names in Sections 1–5; they remain in Section 6) and the Fraenkel 'dėti' row from Section 6 (claim no longer on page). Existing unverified items in Sections 2, 4, 5 (fence/gate guardian, Telšiai/Medvėgalis farmsteads, ežios stones, gate libations, bread burial, threshold anointing) were kept per 'keep unless wrong' but have no source I could find — candidates for a later cleanup. Proposed meta: altNames add 'Apdėmė, Apidomė'; reference 'Łasicki, De Diis Samagitarum (archive.org text)'; meta summary should call it a god of changed dwelling, not a boundary matron.

- **wrong:** Etymology *api- (around) + *dem-/dėti/dėmė 'place, putting down' — VLE derives the name from ap- + demos/domos 'house'; dėti-derivation removed from page
- **unverified:** Wolfenbüttel Postil 1573 and Bretkūnas 1591 use the word apidėmė for old farmstead plots — No source found; removed from page together with the dėti etymology it supported. The related historical land term apydėmė (arable plot by the homestead, Samogitia, late 16th–17th c.) is confirmed by VLE: Apydėmė, but no source I opened links it to the theonym
- **wrong:** Apidėmė depicted as a watchful elder matron with linen headcloth, checkered apron, ash staff, iron key, watchdog and rooster — Łasicki calls Apidome a god (deum), VLE 'dievas'; no source for any depiction. Removed from Section 3
- **unverified:** Symbols: hewer's axe, corner stone; animals: dog; function: guiding family during moves / boundary spirit (dossier metadata) — No source; not added
- **unverified:** Vėlius connects the name to abandoned homesteads; Beresnevičius analyses 'sacrality of boundaries' — Not opened/confirmed; not added

### deity:aspelenie (merged)

New facts were added to Section 1 (place in Łasicki's list, living Samogitian word, the editor's hearth-guardian reading) and Section 4 (the snake's nest corner). The Section 1 linguistics bullet was reworded: scholar names were removed from the prose (they remain in Section 6), and the inaccurate 'Polonized rendering' was replaced with the attested devoicing explanation. Jaskevičius, who is now cited on the page, judges that the word has no religious meaning and names a place, not a deity. The page presents this only as a possibility. The remaining unverified material already on the page was kept because it was not shown to be wrong: Sections 2-3 functions and visuals (yellow-collared snake, embers), the Section 5 ash-covering rite, milk offerings and taboos, and the older Section 6 entries (BRMŠ, Būga, Kregždys 2012, Balsys 2010 page refs). Reviewers may want to prune these. Possible meta addition to altNames: Užpelenė (Wikipedia list / Jaskevičius).

- **unverified:** Aspelenie is the spirit of the hearth snake (žaltys) who protects family intimacy and domestic peace (household_spirits.md) — Łasicki glosses only 'angularis'. Jaskevičius links the corner with the snake's nest but not the deity with the snake. 'Intimacy' appears in no source.
- **wrong:** Gondu is a deity of cattle pastured in the forest (pro pecoribus) — Out of scope for this page, and contradicted: Łasicki's Gondu is the maidens' wedding god (see the gondu page and the budintoja report).
- **wrong:** Budintoja gloss 'excitantem somniculosos' — Łasicki has 'hominem dormientem excitat'. Covered on the budintoja page.
- **unverified:** VLE confirms these figures as specialised household deities — No VLE article on Aspelenie was found.
- **unverified:** Symbols morning sunlight, pasture grass, bell; etymology *as-pelenis 'by the ashes' / *budinti — No source gives symbols. The etymology is a loose version of the attested už-/až- + pelenė, which is already on the page.

### deity:asvieniai (merged)

The non-standard 7th heading 'Regional Variants & Alternate Names' was removed, and its Dieva dēli subsection was moved into the end of Section 2, so each file has 6 sections. Scholar names were stripped from the Section 1 'modern research' bullet and from the Dieva dēli paragraph; the scholars remain in Section 6. Problems already present in Section 6: the link https://www.vle.lt/straipsnis/asvieniai/ returns 404 (VLE has no such article), and the Greimas/Dundulienė links point only to the lituanistika.lt home page. These were left for the orchestrator. Unverified older content was kept because it was not shown to be wrong, though reviewers may want to prune it: horses with golden manes and bells, river fords, the Old Prussian 'Dewei deilutei', and 'aswinan = mare's milk' (OPr. aswinan is usually glossed 'mare's milk', so plausible). Festival pages: Section 5 bullets on Ūsiņi horse-washing and the midsummer dawn already were one sentence each; links were added.

- **unverified:** Dossier: Greimas (1992) discusses the dual nature of the twins and their relation to Saulė — Not checked in Greimas. The page already cites Greimas generally (pre-existing).
- **unverified:** Dossier: VLE describes Ašvieniai as divine horse twins in charge of the solar chariot and fertility — VLE has no 'Ašvieniai' article (vle.lt/straipsnis/asvieniai returns 404). The page's existing VLE Ašvieniai link is dead, see notes.
- **unverified:** Dossier: legends of twin brothers travelling to the end of the world to find the Sun — No source found.
- **unverified:** Dossier: symbols twin stars, golden stirrups; falcon; guardians of travellers and hunters; offerings in stables — No reliable source found.
- **unverified:** Dossier: etymology *diev- + *dēl- 'son'; period Proto-Baltic to 20th-century folk art — Trivial or generic. The page already gives the Dieva dēli = Sons of God gloss.

### deity:atlaibos (merged)

Page fully rewritten on two sources. Proposed meta changes (not applied): references should be Lasicki (Mannhardt 1868 ed., archive.org) and Jaskevicius, 'Jono Lasickio zemaiciu dievai', Liaudies kultura 2010 Nr. 4 (https://tautosmenta.lt/wp-content/uploads/2013/12/Vertimai/Jaskevicius_LK_2010_4_verte_Razauskas.pdf); remove unverified Buga/Kregzdys/Beresnevicius items unless checked; epithet/summary/symbols should not speak of respite, harvest feasts or captivity; period: 16th c. (Lasicki, written c. 1580, printed 1615).

- **wrong:** Atlaibos (Atlaiba) is a deity of release from captivity; Lasicki glosses him 'pro captivis'; name from atleisti 'to let go'; invoked when ransoming captives — Lasicki gives no individual gloss; Atlaibos is only in the list of helpers whose deeds are kept secret. Not added.
- **wrong:** Symbols broken chain, open hand, release-keys; category social/liberation spirit — Built on the false captivity gloss.
- **unverified:** VLE mentions Atlaibos among minor 16th-c. deities — No VLE article found (vle.lt/straipsnis/atlaibos 404).
- **wrong:** Existing page: Būga, Vėlius and Kregždys trace the name to seasonal respite/easing of labour (atlaida/atlaidai) or post-harvest gatherings; Atlaibos guardian of seasonal respite and village harmony — The verified etymology links atlaida to a meadow plot/hay-drying place, not respite; scholar attributions unverified. Removed.
- **wrong:** Existing page: Lasicki lists Atlaibos among agricultural and communal deities — He is in the list of secret 'helpers of men'. Corrected.
- **unverified:** Existing page: visuals (linen attire, quiet fields, beer and bread iconography), habitats (assembly grounds, field borders), rites (post-harvest feasting, chanted blessings, hospitality rites) — Invented; removed.

### deity:auschauts (merged)

Section 1 rewritten with verified forms and the Kregždys etymology survey. Section 6 now lists the confirmed sources under '✅ Confirmed (on page)'. The old BRMŠ link (archive.org/details/brms-vol-2) returns 404 and its Ctrl+F strings quoted wrong text, so it was dropped. Sections 4-5 (groves, springs, votive offerings) are unverified generic material that was already on the page; they were kept because they were not shown to be wrong, and the orchestrator may want to review them. The Sudovian Book date was changed from 'mid-sixteenth-century' to 'sixteenth-century', because Kregždys/BRMŠ date it to the early 16th c. Proposed meta change: altNames could add Aušautas, Ausschauts, Auskutas, Auššveitis, Aušlavis, Auschlavis. If meta says 'Auschwitts' or 'Auschlavis' with a 1530 date, correct it.

- **wrong:** Page: the 1530 Constitutiones Synodales record him as 'Auschlavis, der krancken und gesunden Gott' — The 1530 Agenda has Ausschauts paired with Aesculapius. Auschlavis comes from the later printed Sudovian Book versions (Hieronim Malecki). Fixed on the page.
- **unverified:** Page: Sudovian Book says Auschauts 'bewarhet die krancken und gesunden' — Not among the copy readings Kregždys lists; replaced with the attested title 'der Gott der Gebrechen, Kranken und Gesunden/Sunden'.
- **unverified:** Page: name connected with Old Prussian aushauditwei 'to trust' — No source found. The attested comparison is with auschautins 'debts' (Brückner). Removed.
- **unverified:** Page: Malecki (1551) equated Auschauts with Aesculapius — The Aesculapius pairing is attested for the 1530 Agenda. Kregždys gives Malecki's form Auscautum but I did not confirm a Malecki Aesculapius gloss. The page now gives only his Latin form.
- **unverified:** Page: alt form 'Auschwitts' (LT/LV Section 1) — Not among the forms in VLE or Kregždys. Removed.
- **unverified:** Dossier: Vėlius (1996) analyses him as a specialized professional deity; VLE calls him 'minor but vital' — Not found. VLE actually implies a high rank.
- **unverified:** Dossier: symbols ear, healing bowl, staff (Asklepios parallel), herb bundle; snake and white cock as animals — No source gives Prussian symbols or animals. (Kregždys mentions the snake only as Aesculapius's emblem in Roman cult.)
- **wrong:** Dossier: functions preventing epidemics / watching over health; etymology from aus- 'hear' or aukst- 'high' — The 'hear' / 'high' etymologies appear in no source and contradict the attested proposals. The generic functions were already on the page.

### deity:ausra (merged)

Old page content was largely unsourced and partly wrong; rewritten from verified material only. Proposed meta changes: summary currently says 'dawn goddess recorded by Jan Lasicki (1582; publ. 1615 as Ausca) as the personification of breaking morning light and celestial gate opener' - drop 'celestial gate opener' and '1582'; say goddess of the rays of the rising/setting sun (Lasicki) / midday and setting sun (VLE); tribe 'All Baltic tribes' and region 'Lithuania, Latvia' are not supported - the record is Samogitian (Lithuanians/Samogitians); references: VLE Ausra (vle.lt/straipsnis/ausra-3), Lasicki (archive.org annotated edition). Bezleja and Breksta have no pages, so they are not linked.

- **wrong:** Lasicki's triad has Bezleja as 'bright noon light' (old page text) — Lasicki: Bezlea dea vespertina (evening); VLE: vakaro deive Bezleja. Corrected.
- **wrong:** Ausra is only the dawn glow before sunrise (old page framing) — Lasicki: rays of the setting or rising sun; VLE: midday and setting sun rays. Reframed.
- **unverified:** Velius placed Ausra among IE dawn goddesses opening gates for the solar chariot (Ushas, Eos, Aurora); Baltic emphasis on purification — Only Wikipedia-level sources found for the cognates; attribution to Velius and the gate/purification motifs not confirmed. Removed.
- **unverified:** Folk practice: dawn healing, gathering medicinal dew, first prayers facing east invoking Ausra — No source ties these to Ausra. Removed.
- **unverified:** Beresnevicius' hierarchy of light; souls of the dead ride Ausra's light to Saule's daughters — Not confirmed. Removed.
- **unverified:** Animals stork and rooster; white/rose robe; opening the gates for the Sun; Proto-Baltic origin; etymology *aus- 'to shine/east' — No reliable source found.

### deity:ausrine (nothing-new)

Page was already fact-checked (2026-08-08) and holds every verified dossier element (morning star, Saule's daughter/servant lighting her fire, celestial wedding with Perkunas's punishment, Auseklis male Dieva dels, eight-pointed auseklitis as protective sign). No edits made. Observation for a later pass: several Section 6 rows cite lt.wikipedia/lv.wikipedia and lietuvai.lt, which do not meet the reliable-source bar; VLE/enciklopedija.lv already cover most of those claims.

- **wrong:** Lasicki mentions 'Ausca' as a deity of the rays of the rising sun (as evidence for Ausrine) — Lasicki's Ausca is 'dea radiorum solis vel occumbentis vel supra horizontem ascendentis' (setting or rising sun); VLE treats Ausca/Ausra as distinct from Ausrine, and Jaskevicius (Liaudies kultura 2010 Nr. 4) reads Ausca as a misrecorded 'ausra', noting Ausrine is the figure known in songs. Belongs on the ausra page, not here.
- **unverified:** Ausrine has golden hair — No reliable source found; not added.
- **unverified:** Auseklis linked with morning dew in dainas; dew as Ausrine symbol — Page already carries the verified 'stars and dew' adornments; Auseklis-dew link not checked; not added.
- **disputed:** PIE root *h2ewsos with cognates Eos/Aurora/Usas as Ausrine's etymology; Proto-Baltic origin period — Page already states (sourced) that these cognates attach to the dawn word ausra, Ausrine being a morning-star derivative. Not changed.
- **unverified:** Greimas 1992 analysed the celestial wedding with Ausrine as chaste object of Menulis's affection; Biezais 1972 places Auseklis among the celestial twins; Barons catalogued Auseklis dainas; Velius 1983 reference — Source-attribution leads only; the substantive facts (celestial wedding, Dieva dels, Barons/Biezais) are already on the page with other sources. Not added.
- **unverified:** Tribe Lithuanians (Aukstaiciai/Zemaiciai) — Meta-level, no source; not proposed.

### deity:austeja (merged)

Page was already in good 6-section shape; added bicilyste details and the scholarly family/matrimonial-transformation reading (with Laima/Giltine relations) in Section 2 and two Section 6 citations. Nothing removed. Section 6 still relies partly on lietuviais.lt and BBC Travel for bee-death wording and bickopis rites - weaker sources; a later pass could replace them. Proposed meta: add reference 'Steponaviciene, D.: Bites ivaizdis lietuviu mitologijoje ir tautosakoje, Liaudies kultura 2000 no. 4' and 'VLE: biciulyste'.

- **unverified:** Patron of newlyweds and pregnant women (mead offered at marriage, pregnancy, christening) — Only on popular/neopagan sites; the scholarly article supports only the family/matrimonial-transformation reading, which was added in that form.
- **unverified:** Bicilis (friend) implies spiritual kinship with bees — VLE explains biciuliai as swarm-catchers / bee-gift recipients, not the 'friend' semantics; only that was added.
- **unverified:** Austeja as survival of a Great Mother goddess complex — No source opened; dropped.
- **wrong:** VLE connects Austeja to female weaver deities like Laima and verifies her in 16th-c. pantheon records — VLE 'austeja' is the plant genus Jasione, not the goddess.
- **unverified:** Buga etymology austi 'to weave / to stir bees'; Velius 1983 bee-cult as foundation of Baltic social structure — Attributions not confirmed; austi/ausyti etymology already on page from other sources.
- **unverified:** Bubilas as drone-god associated with swarm energy and fermentation of honey into mead — Not confirmed; belongs to the bubilas page anyway.
- **unverified:** Symbols: flower wreaths; Role: guardians of industry and family harmony — Generic; no source.
- **unverified:** Humans and bees the only beings whose death is 'mire' rather than 'nugaiso' — Not a rejection of substance: already on page (bite mire), so not duplicated; the strict exclusivity wording (only humans and bees) was not confirmed.

### deity:autrimpas (merged)

Page was 4 sections; rewritten to the 6-section structure keeping all existing facts. Fixed Ctrl+F brief 'jūros dievu vadina Antrimą' (typo) to 'jūros dievu vadina'. LV: Stryjkowski spelled Strijkovskis. Proposed meta changes: period -> '16th century (Sudovian Book c. 1520–1530; 1530 synodal statutes)'; references add 'Constitutiones synodales (1530)', 'Visuotinė lietuvių enciklopedija: Autrimpas (https://www.vle.lt/straipsnis/autrimpas/)', 'Balsys, R. Prūsų ir lietuvių vandens dievai bei dvasios (SBK 7, 2006)'; altNames may add 'Antrimpus'. Remove any 'Grunau' reference if present.

- **wrong:** Grunau (1529) mentions Autrimpas as god of sea and water — Balsys: Autrimpas first appears in the Sudovian Book; Grunau 1529 names Patrimpas (Potrimpo), not Autrimpas.
- **unverified:** Worshipped especially by the Sambians / offerings before voyages / first catch offered to him — No reliable source found.
- **unverified:** Symbols trident, amber, sea wave, driftwood, fish-scales; animals seal, salmon, pike; commanding the tides — Generic dossier inventions; no source.
- **unverified:** Vėlius analyses Autrimpas as maritime equivalent of the thunder/fertility complex; Vėlius links him to Bangpūtys — Not found; the Trimpas fertility link is Toporov's, per VLE/Balsys.
- **wrong:** Etymology *trim- 'to thrive' / Russian trema 'growth' — Scholarly etymology is Prussian trimp- ~ Lith. trempti 'to stamp' (Būga, Toporov, Mažiulis via Balsys).
- **unverified:** Goat consecration in the Sudovian Book invokes Autrimpus by name — de.wikipedia says 'all gods' are invoked; not confirmed for Autrimpus specifically, left off page.

### deity:bangputys (merged)

Existing page already rich and verified; kept intact. If a vejopatis page exists, the Praetorius idol description belongs primarily there. No meta changes proposed beyond ensuring period is 'late 17th c. (Praetorius c. 1690)' and tribe 'Old Prussians / Lithuania Minor (Pamarys) fishermen', not Samogitians/Curonians.

- **disputed:** Bangpūtys himself is depicted two-faced, winged, with fish in left hand, rudder in right, rooster on head — VLE attributes this Praetorius description to the idol of Vėjopatis (with a keg, not a rudder); lt.wikipedia Bangpūtys gives no such image. Transfer to Bangpūtys is a popular conflation. Kept on page only as Vėjopatis' image.
- **unverified:** Father of the four winds Rytys, Pietys, Šiaurys, Vakaris — Not in VLE Bangputys/Vėjopatis or lt.wikipedia; no scholarly source found.
- **wrong:** Łasicki records him (pro undas) / Stryjkowski 1582 mentions him among maritime spirits — Earliest record is Praetorius c. 1690 (VLE, lt.wikipedia); Łasicki's water god is Audros deus, not Bangputys.
- **wrong:** Tribe Samogitians, Curonians; period 16th century — Sources tie him to Prussians and Lithuania Minor fishermen; first record late 17th c.
- **unverified:** Offerings before setting sail to calm the sea — Generic; page already has the attested fishermen rites.

### deity:bangu-mate (nothing-new)

Page already carries the verified content; no MDX change. For maintainers: Smits, Latviu mitologija (2004 translation) suggests Bangu mate (LD 30865) may be a later singer's coinage modelled on the other mothers (Ctrl+F 'Bangu motes' / '30865'). The page does not mention this caveat.

- **unverified:** Bangu mate is an aspect or daughter of Juras mate — No source found. Smits (LT translation) says only the names are known of the lesser water deities Bangu mate and Upes mate.
- **unverified:** Bangu mate presides over the banging motion of waves against the shore — The churning-waves role is already on the page; the dossier's shore wording has no source.
- **unverified:** Miglas mate / Salna mate candidate claims — Belong to other pages (lietus-mate, salna-mate), not to bangu-mate; not evaluated for this page.

### deity:bendikas (merged)

Sections 1, 2 and 6 rewritten in all three languages; the extra 'Regional Variants & Alternate Names / Bentis' block was folded into Sections 1-2 so the page has the 6-section layout. Sections 3-5 (rowan staff, departure stone, bound pack, gates/trade routes/fords, threshold offerings, departure formula, safe-return libation) were kept as they were because nothing showed them wrong, but no source supports them; they need a later fact-check. Old Section 6 rows for Buga 1958, Kregzdys 2012, Greimas, LNE 107771 and LD 31789-0 were dropped because their Ctrl+F briefs pointed at the false 'Bendim'/'viatores' quotations or at removed claims. The form 'Bendikas' itself is not found in Lasicki; the recorded name is Bentis. Proposed meta changes for bendikasMeta (part-d.ts): summary in all languages should drop "'Bendim pro peregrinatione'" and say Lasicki (c. 1580, publ. 1615) records Bentis, who makes two or more people travel together; consider making Bentis the main name; references: Lasicki/Mannhardt (archive.org), Jaskevicius 'Jono Lasickio zemaiciu dievai' (Liaudies kultura 2010), BRMS vol. 2 (2001; the page earlier said 1996, which is vol. 1).

- **wrong:** Lasicki records 'Bendim pro peregrinatione' (Bendikas for travel abroad / pilgrimage) — No 'Bendim' or 'peregrinatio' in Lasicki's full Latin text (archive.org Mannhardt ed.). The only road god there is Bentis. Removed from Section 1 and Section 6.
- **wrong:** Lasicki: 'Bentis... qui viatores in via conjungunt' and 'Derintoy, qui discordes concordant' — Invented Latin. Real text: 'Derfintos pacem conciliat. vt et Bentis is creditur, qui efficit, vt duo vel plures simul, iter aliquo instituant'. Replaced with the real wording.
- **unverified:** PIE *bhendh- 'to bind' (Skt bandhati, Eng. bind); Latvian biedrs/bendre cognates — Jaskevicius gives only bendras/bandzius; the PIE and Latvian links were not found in any opened source. Removed.
- **unverified:** Latvian parallels: Cela mate (LD 31789-0), Dievs walking as a wayfarer testing hospitality — Not checked against dainuskapis; removed together with the non-standard 'Regional Variants' section.
- **unverified:** Bentis transforms suspicion between strangers into joint defence; sacralises travel pacts and trade alliances — Elaboration not in any source; removed. Only the recorded function (travelling together) kept.
- **unverified:** Dossier: VLE mentions Bentis/Derintojas as minor deities of social mediation — No VLE article on Bentis exists (vle.lt/straipsnis/bentis 404).
- **unverified:** Dossier symbols: handshake, open path, linked hands, balance scale; 'shared bread' — Generic, no source; dropped.
- **disputed:** Jaskevicius: the many different names for a 'road god' show that no such deity existed in Lithuanian paganism — Scholarly scepticism reported here only (house rule: no doubt statements on page).

### deity:birute (merged)

Rewrote all three files into the 6-section people structure. Previous LT/LV bodies were garbled ASCII machine text (e.g. 'Shventoji Vaidilute', 'Palangaas Sveetaa Priistere') and none had sections 1-6 or sources. Removed unverified offering/protective-spirit material. Proposed meta changes (biruteMeta, part-c.ts, not edited): summary drop 'venerated as a guardian spirit of the Lithuanian coast' -> 'whose supposed grave on Birute's Hill in Palanga was venerated into the 19th century'; period 14th century (married c. 1349, d. 1382/83); region Samogitia (Palanga); tribe Samogitians; references add VLE Birute, VLE Palangos piliakalnis ir sventviete, Alisauskas 2012; LV name form in prose uses 'Birute' / 'Kestuts' natively (altNames lv could be 'Birute'). Links to /locations/birute-hill.

- **unverified:** Offerings of flowers, candles and amber beads on the hill; her spirit asked to protect the shore, bring good weather and guard the household fire (existing page + dossier) — Not found in VLE or Alisauskas; sources only say favours were asked at her holy grave into the 19th c. Removed from page.
- **unverified:** Birute transitioned into a protective spirit of the coast / of Lithuanian identity; 'personification of Lithuanian ancestry' — No source; interpretive dossier prose. Removed (meta summary 'guardian spirit of the Lithuanian coast' also unverified).
- **unverified:** Latvian dainas motifs inspired by Birute (dossier LV text) — No evidence.
- **unverified:** Symbols: white linden, amber necklace, Palanga mountain — No source.
- **unverified:** Dlugosz mentions deification of historical leaders; Velius analysed 'sacred priestess archetype' — Vague attributions; not checked/confirmable.
- **unverified:** Kestutis kept cult fires burning, bear-fur mantle, 'lover who violated sacred law', folk inversion of his death as pagan martyrdom — Only his pagan cremation (VLE) is confirmed; these legend embellishments not found. Kestutis facts limited to what touches Birute.
- **disputed:** Birute guarded the 'eternal flame' at Palanga specifically — Sources call her a vaidilute (whose order guarded sacred fire) but ldkistorija notes the chronicle itself does not mention a fire; page phrases it via the vaidilute role only.

### deity:birzulis (merged)

Edited Section 1 (second paragraph) and the head of Section 6 in all three languages; replaced the fake-looking archive.org/details/brms-vol-2 link with the archive.org Mannhardt edition. Sections 2-5 (general birch-sap, Sekmines/Jani birch bough and sauna-whisk customs, Lake Birzulis/Donkalnis archaeology) were kept as found: they are general Baltic birch customs not tied to Birzulis in any source I opened and should get a later fact-check (the Alisauskas/alkas.lt/LNE/dainuskapis rows in Section 6 were left for them). Proposed meta: references replace BRMS link with Mannhardt edition; drop any 'silvae betulinae deus' wording if present.

- **wrong:** Lasicki calls Birzulis 'silvae betulinae deus' (god of the birch forest) / 'best giver of spring sap' — Lasicki's Latin gives no function for Birzulis; the birch reading is a 19th-c. editor's interpretation from the name. Page now says so neutrally.
- **wrong:** Existing page: 'adiutores hominum' — Text reads 'opitulatores hominum'; corrected, and the list completed with Alamals and Atlaibos.
- **unverified:** Existing page: Buga, Velius, Beresnevicius and Alisauskas analysed the entry as authentic dendrolatry tied to Lake Birzulis — Not confirmed in any opened source; scholar list removed from Section 1 (also violates the no-scholar-names rule). Lake now only noted as bearing the same name.
- **wrong:** VLE confirms Birzulis as a forest deity — VLE 'Birzulis' is only about the lake; no deity.
- **unverified:** Velius analysed a forest tier of tree guardians — Not checked.
- **unverified:** Symbols birch leaf, white bark; function protection of birch forest and sap flow — Generic dossier metadata; only the editor's 'birches, birch leaves, birch sap' gloss is sourced.

### deity:bubilas (merged)

Rewrote all three files into the 6-section structure; folded the 'Babilos' Regional Variants block into Section 1 (Babilos = Łasicki's form). Kept the existing bubėti etymology only as a sound-resemblance sentence (no source opened gives a formal etymology; VLE has none) - verify against Kregždys 2012 if desired. Kept Greimas 1990 in Section 6 as the work VLE attributes the drone comparison to (book itself not opened). BRMŠ vol. 2 date given as 2001. Proposed meta changes: summary/epithet should drop 'mead' and 'Łasicki's Bebilus' (use 'Łasicki's Babilos'); altNames add 'Babilas, Babilos, Bubilos'; remove duplicated references (Łasicki and Vėlius and Greimas each listed twice); add 'Łasicki, ed. Mannhardt (Riga 1868)' and 'VLE: bičiulystė'; region could stay Lithuania/Samogitia.

- **wrong:** Łasicki records Babilos as a deity of drinks/brewing 'pro potionibus', separate from Bubilas — Łasicki: 'Babilos apum dii sunt' - Babilos is the bee god; VLE treats Babilas as a variant of Bubilas.
- **wrong:** Existing page: Łasicki spells the name 'Bebilus' and uses 'pro apibus' — Łasicki's text has 'Babilos ... apum'. Corrected.
- **unverified:** Narbutt (1835) described Bubilas as protector of beekeepers / masculine counterpart of Austėja — Narbutt not opened; removed from page.
- **unverified:** Latvian form 'Bubils' — No Latvian attestation found; removed from page.
- **unverified:** Patron of mead fermentation and brewers; symbol clay mead-cup, beer mug, yeast — Sources say god of bees / honey only; mead link removed.
- **wrong:** Existing Section 3 appearance: stout jovial man, honey-gold hair, amber eyes, reddish beard with pollen, linen robe, leather apron, smoker, feather brush, birchbark pail, mead dipper — Invented; no source describes Bubilas' appearance. Removed.
- **unverified:** Existing Section 5 rites: first-honeycomb offering 'medkopio auka', first-mead libation 'midaus nuliejimas', winter incantations, bičiulystė under divine witness of Bubilas and Austėja — Not found in sources; replaced with VLE-verified honey offering and bičiulystė custom (without the divine-witness claim).
- **unverified:** Guards hives against bears and martens; Aukštaitija/Labanoras national-park drevės; sacred linden groves; mead cellars — No source; removed.
- **unverified:** Austėja & Bubilas 'Guardians of Industry and Family Harmony'; bees as sacred persons in Baltic law — Dossier generalisation, no source.
- **unverified:** St Zosimas as patron of beekeepers in the Eastern Church — Łasicki says only 'Russi Zosim cognominant'; the saint identification was not checked in an opened source, so only 'Zosim' is on the page.

### deity:dalia (nothing-new)

Everything verifiable in the dossier (etymology from dalis, Laima vs Dalia material share, birth allotment, Greimas) is already on the page with sources; VLE 'Dalia' (re-opened) adds nothing new. Page left unchanged.

- **unverified:** Dalia is a weaving goddess / depicted as a weaver who 'cuts' the newborn's share; symbols cloth, scissors, measuring rod, grain sack — Only Wikipedia's list calls her 'goddess of fate and weaving', without a primary source; VLE 'Dalia' defines her only as a personified being embodying success in tales and legends, linked by Greimas to Laima.
- **unverified:** Latvian 'Dala' / 'Dalas māte' as Dalia's Latvian counterpart; Latvian dainas show Dala as a small quiet being counting treasures; tribe: Latvians; region: Latvia — No Latvian encyclopedia or folklore source found for such a figure; the dossier itself admits the name is not used in Latvia. Not added.
- **unverified:** Proto-Baltic origin — Speculative; no source.
- **unverified:** Vėlius (1983, Senovės baltų pasaulėžiūra) analysed the share-and-portion complex distinguishing Laima and Dalia — Book not opened; the Laima/Dalia distinction is already on the page with Greimas, MLE and VLE citations.
- **unverified:** Folk songs describe the 'picking of the share' at birth — Birth allotment by Senelis Dievas / Laima is already on the page (Greimas); the 'picking' formula not found.

### deity:dausos (merged)

Existing page keeps unverified items ('southwestern sky' - folk legends in Beresnevičius place the paradise mountain in the east, scholars argue for the west; silver orchards, golden apple trees). Section 6 older Ctrl+F briefs and page ranges were not verified.

- **unverified:** Narbutas as source of the Glass Mountain motif — Narbutt's Anafielas fragment is of debated authenticity and does not name a glass mountain.
- **unverified:** VLE links Dausos to PIE 'other world' and calls it a personification — Not in the VLE entry.
- **unverified:** Silver tree, white light symbols — Not found.

### deity:debess-mate (nothing-new)

writesFirstBody=true but no verified fact exists, so no MDX was created (same precedent as dienas-mate). The meta-only entry in src/content/deities/meta/part-d.ts (summary citing Barons and Biezais 1972, symbols, invented location 'Sky Vault Hilltop of Vidzeme', reference URL enciklopedija.lv/skirklis/Debess%20mate) looks unsupported; recommend removing debess-mate.

- **unverified:** Debess mate is the spirit of the firmament, a protective vault beside sky-father Dievs — No reliable source names this Mother: Tezaurs.lv has no entry for 'Debess mate' or 'Debesu mate'; enciklopedija.lv 'latviesu mitologija' does not name her; full-text search of Smits (LT translation) found no sky mother (the sky figure is the Sky Father, Debess tevs = Dievs); web searches found nothing. dainuskapis.lv and garamantas.lv returned 403.
- **unverified:** In the dainas she holds the stars in her lap and provides silver and gold garments for the celestial family — No daina found.
- **unverified:** Symbols: silver dome, star-field, blue cloak — No source.

### deity:debesu-kareivis (merged)

Page rewritten: the verified material shows the 'cloud warrior' is a descriptive label for Perkunas's own storm image in Lithuanian folklore. Section 1 states this; I could not verify 'debesu kareivis' as a recorded folk term itself, so the page presents it as a descriptive name. Orchestrator may consider folding this page into perkunas. Proposed meta changes (not applied): summary should drop 'Pērkona dēli' and the Vėlius 1987/Barons 1894 attributions unless verified; reference Laurinkiene, 'Griaustinio dievas Perkunas', Tautosakos darbai (https://www4260.vu.lt/uploads/images/2013/Tautosakos%20darbai/Griaustinio_Dievas_Perkunas.pdf); region Lithuania (incl. Samogitia); keywords 'Divine justice' unsourced. Grabnycios festival page already has the storm candle; nothing missing there.

- **unverified:** A distinct folk figure 'Debesu kareivis' / cloud soldiers forming Perkunas's army; Balys 1956 catalogued legends of heavenly wars with clouds as soldiers; VLE describes the 'Cloud Soldier' motif; tales where cloud soldiers shoot devils with golden arrows — No source found for a separate cloud-soldier figure or army; the armed storm warrior in the recorded material is Perkunas himself. Page reframed accordingly; no VLE article on the motif found.
- **unverified:** Dunduliene 1990 discusses the 'War of the Gods' — Not checked; not cited.
- **unverified:** Function: purifying the air, maintaining divine order (darna); fertilising and cleansing rains after the celestial battle — No source; removed from page.
- **unverified:** Existing page: Latvian Perkona deli ride fiery steeds, forge weapons, beat celestial drums — Only wiki-type sources mention Perkona deli (as four sons); removed.
- **unverified:** Existing page: riders on grey/dapple horses (sirmi zirgai); copper chariots; helmets, quivers, cloud mantles; Dausos threshold ridge; oak groves/boulders as landing points — Not in source; removed (oak hollow kept only as the devil's hiding place, which is sourced).
- **unverified:** Existing page: St Agatha's bread and salt on windowsills/thrown into the stove against fire; silence taboos (no whistling, shouting, open doors) during storms — Not verified; the Grabnyciu page only has Agatha's bread laid in a new house's first log course. Removed.
- **unverified:** Tribe: all Baltic tribes — Material found is Lithuanian; not proposed.

### deity:deive (merged)

Rewrote all three files; removed the non-standard 'Regional Variants' block and the old Ctrl+F section with unopened/unverified sources. Proposed meta changes: summary should drop the PIE *deiwā claim and 'groves, waters and stones' (use: generic Lithuanian word for a goddess; 1600 Jesuit report of granary 'goddess' stones guarding grain and livestock); epithet e.g. 'Goddess; guardians of grain and livestock'; remove both invented locations (dzukija-goddess-grove, samogitia-deives-hollow-oak-grove) and symbols 'Footprint stone, Woven sash, White linen, Sacred spring' (replace with 'Flat granary stone covered with straw'); keywords drop footprint stones/linen sashes/marriage blessing/craft protection; region 'Lithuania (perhaps Samogitia)'; period '1600 (Jesuit report); word in 16th-c. Lithuanian books'; references: VLE 'deivė', Laurinkienė 2011 Archaeologia Baltica 15, BRMŠ 2 (2001).

- **unverified:** Jesuit reports: local girls left wool and bread offerings at 'deivių' shrines/groves; Jesuits burned sacred trees and exorcised groves (dossiers; meta location 'Hollow Oak Grove of the Deivės') — The verified 1600 report concerns stones in granaries; no source for girls' wool/bread offerings or grove burnings. Removed.
- **wrong:** Existing page quote 'lapides non parvi... quos Deyves appellant' as open sacred stones — Report says 'lapides non parui in horreis... quos Deyues appellant' - stones in granaries.
- **unverified:** PIE etymology *deywó-/*déywih₂ with cognates Sanskrit devī, Avestan daēuuī, Latin dea/dīva; Latvian Dieve/Dievietes; Old Prussian Deywis — Plausible but no source opened (Smoczyński/Toporov not accessible); removed from page.
- **unverified:** Footprint stones 'Deivių pėdos', sacred groves 'Deivių giraitės', springs with textile offerings, sashes/linen towels on cult stones, ribbons on lindens, bread/curd on aukurai — No source found for these named stone/grove types or offerings in connection with deivės. Removed.
- **unverified:** Appearance in white linen robes, patterned sashes, flaxen/golden hair combed by streams — No source; removed.
- **unverified:** Deivės as predecessors of laumės and laimos; patrons of childbirth, matchmaking, spinning/weaving; kinship with deer; Greimas: earth personification; swan, bee, loom symbols — VLE says only that folklore applies the word to laumės and Laimė; rest unsourced.
- **disputed:** Greimas: the Deyues stones are a form of Laima; Laurinkienė: linked with Žemyna — Competing scholarly interpretations (both in Laurinkienė 2011); kept off page.
- **unverified:** Bleeding sacred trees legends as survivals of the deivės cult — No source linking them to deivės.

### deity:deives-valdytojos (merged)

Sections 1 and 2 rewritten in en/lt/lv (scholar names removed from Section 1 per house rules; seven roles corrected to the source); added 'Fate as Cloth and Garment' sub-block and a first-bath custom in Section 5; Section 6 now opens with a Confirmed heading and a Vaitkeviciene row; the older Section 6 rows (Greimas, Velius 1989, Dunduliene, VLE, Alkas) were kept as they were. Unverified older items kept because nothing showed them wrong: spindle/loom/shears visuals, cradle-corner spinning sound, Aukstaitija settlements, textile offerings, bread-and-porridge threshold offering - they need a future check. Proposed meta (deivesValdytojsMeta): period should be '1846 (L. A. Jucevicius)' rather than earlier; references add 'Daiva Vaitkeviciene: Laima gimtuvese ir krikstynose, Tautosakos darbai XVI (XXIII), 2002' and 'L. A. Jucevicius, Rastai (Vilnius 1959), pp. 82-83'.

- **wrong:** First documented by Narbutt and Jucewicz in 1839 — Vaitkeviciene dates Jucevicius's deives valdytojos text to 1846; Narbutt's part not confirmed. Corrected to 1846, Narbutt dropped (Wikipedia's 1839 date is about a different tale).
- **wrong:** Names Nukirpeja and Isskalbeja; Measurer sets the length of life; Disruptor tangles threads and brings illness; Guardian untangles; Cleanser prepares the soul's shroud for the ancestral realm — Source names are Nukirptoja and Isskalbtoja; roles reworded to match Jucevicius's text (warp, spoiling cloth, fighting the Spoiler, washing and handing the cloth to the highest deity for the after-death shirt).
- **disputed:** The number seven and the seven names are authentic folk tradition — Vaitkeviciene calls the number and names 'hardly authentic' 19th-century literary elaboration over a traditional base; other studies (search excerpts, not opened) say no folk source for the seven has been found. Page frames them as the 1846 account; doubt reported here only.
- **unverified:** Dossier: goddesses often three or seven; scissors/knife; web; managing cosmic order; Greek Moirai/Norse Norns parallel; Mazvydas recorded the 'ruling ones' — No source opened supports these specifics (Vaitkeviciene compares Laima, not the valdytojos, with Moirai/Norns). Mazvydas link not found. Dropped.
- **unverified:** Dossier LV: Laima spins a silver thread in dainas; VLE confirms Deives Valdytojos as collective personification of destiny — No VLE article found; daina not located. Dropped.

### deity:devintos (nothing-new)

No new verified facts. Only change: removed the wrong Devintines-festival bullet from Section 5 in en/lt/lv. WARNING for the orchestrator: the whole Devintos page looks fabricated - the deity itself could not be found in any reliable source, the attributions to Malecki/Hartknoch and the variant 'Dewingis' are unconfirmed, and the visuals, habitats and rites (nine-branched staff, nine-spring confluences, 'Devyniuke' star, etc.) have no source. Consider deleting or unpublishing the page, or re-researching whether Lasicki's 'Derfintos' (peacemaker) is the intended figure. Meta (devintosMeta in part-d.ts) carries the same unverified altNames (Dewingis/Devingis/Devini) and summary.

- **unverified:** Devintos/Devintas/Divintis is a deity of the number nine recorded by Lasicki or Malecki ('god of multiplication' in Malecki's Libellus) — No reliable source names such a god. Lasicki's Latin text (Mannhardt/Bielenstein ed., archive.org) has only 'Derfintos pacem conciliat' ('Derfintos brings peace'), listed on Wikipedia as Derintojas (Derfintos); nothing ties it to the number nine. Searches of VLE and Lithuanian sources found no 'Devintos'.
- **wrong:** Devintines festival in the ninth week after the spring equinox, fields girded with nine birch and rye wreaths (old page Section 5 in en/lt/lv) — VLE 'Devintines' (https://www.vle.lt/straipsnis/devintines/): Devintines is the Catholic feast of Corpus Christi, from the Thursday of the ninth week after Easter. Bullet removed from all three files.
- **unverified:** Nine as sacred number appearing in nine-herb (devynzoles) infusions; sutartines refrains; nine-headed dragons — General numerology; no source opened linking it to a deity Devintos.
- **unverified:** Symbols: circle of nine, nine branches, web, truth-mirror, spindle, 3x3 grid; function 'finalising rituals' — Generic dossier metadata without source.
- **wrong:** Ausklautas as moral auditor derived from isklausyti — See new-deity--ausklauts report: garbled form of Ausautas (Prussian healing god).

### deity:dienas-mate (nothing-new)

writesFirstBody=true but no verified fact exists, so no MDX was created (same as nakts-mate). The meta-only entry in part-d.ts (summary citing 'Barons Dainas, Biezais 1972', symbols, invented location) looks unsupported; recommend removing dienas-mate. Side finding for nakts-mate (previously nothing-new): Smits does list Nakts mate (and Miega mate) as occurring in folk songs and charms (tautosmenta.lt Smitas_2004 PDF, Ctrl+F 'Nakties mot'), so that page could receive a minimal verified body in a later pass.

- **unverified:** Dienas māte is the spirit of the noon sun, watching field workers — No reliable source found naming this Mother. Checked Smits, Latviesu mitologija (LT translation, full-text search of the mothers), enciklopedija.lv 'latviesu mitologija', lv.wikipedia, several web searches; dainuskapis.lv returned 403.
- **unverified:** The four time-of-day Mothers are 'Four Thresholds of the day' — Appears to be dossier construction.

### deity:dievas (merged)

Fixed existing errors: the Nunadievis variant section called the god 'Nunasalis' and gave two unattested etymologies; replaced with VLE-backed interpretations. Okopirmus source list: fabricated-looking synod quote and Malecki Latin quote replaced by paraphrases backed by VLE; Waissel added. Proposed meta change (not edited): none required; altNames do not contain Nunasalis. The Variants section still carries some scholar names from before (pre-existing); not restructured.

- **wrong:** Nunasalis is a manuscript form of Nunadievis, with 'Nuna-salis' (our land) and Razauskas 'nunai' (present-day) etymologies — VLE Nunadievis has no form Nunasalis and only the Mierzynski namas+dievas etymology; web search finds no attestation of Nunasalis. Removed from the page (it was there before) and the heading body renamed to Nunadievis. The Greimas attribution for the house etymology also could not be confirmed and was dropped.
- **unverified:** Constitutiones Synodales 1530 quote 'Occopirnys, quem primum Deum Coeli et Stellarum appellant, quasi Saturnum' — VLE says only that the 1530 synod decisions give the earliest mention (Occopirmus); 'first god of sky and stars' belongs to the Sudovian Book. Quote replaced with a sourced paraphrase.
- **unverified:** Simon Grunau (1529) mentions Occopirmus above the Romuva gods — VLE Okopirmas lists its sources (1530 synod, Waissel, Sudovian Book, Malecki, Lasicki, Stryjkowski, Praetorius); Grunau is not among them.
- **unverified:** Hartknoch (1684) discusses the 'First God' — Not checked in an accessible source; nothing added.
- **wrong:** Hypatian Codex 1252 mentions both Andaj and Nunadeiv — 1252 entry names Nunadievis; Andaj appears in the 1258 entry and the 1261 Malalas insertion (page already says this correctly).
- **wrong:** Okopirmus etymology *ocko- 'first/eye' + pirmus — VLE gives uka- 'of all' + pirms 'first' (already on page).
- **unverified:** Symbols/animals: falcon, white falcon, golden chariot, sunray staff, sun-wheel, eye, household threshold, rainbow sign; Dievas in silver and gold managing a cosmic farm — No reliable source found; generic dossier embellishment.
- **disputed:** Okopirmus as judge of other gods — VLE: Usener proposed a divine-judge role; Bruckner and others rejected it.
- **unverified:** Andajus means 'Beginningless'/'All-encompassing'; invoked in statecraft; protects king and home — No source found for these glosses.
- **unverified:** Greimas: Dievas as 'sovereign pole'; Barons collected thousands of Dievs dainas — Generic source-description claims, not page facts; not added.

### deity:dimstipatis (nothing-new)

No new verified facts; the page already carries the sourced core (etymology, Lavinskis 1583, Jesuit reports, fire god, rites). Only edit: in Section 5 the Latvian Mājas kungs Miķeļi offering now links to /festivals/mikeli in all three languages (the Miķeļi festival page already mentions porridge for the master spirit of the house and first beer/meat for the god of the house). The Jurģi mention is not linked because no jurgi festival page exists yet. Festival-page gap (not edited): mikeli.mdx does not mention the Mājas kungs cock offering or the first-morsel custom from the ailab Mājas kungi ticējumi source cited on this page.

- **wrong:** Łasicki (1615) records Dimstipatis as a major household deity, 'domus custos' — Dimstipatis does not occur in Łasicki's text or in Mannhardt's index to it (De diis Samagitarum libellus, 1868, archive.org full text). VLE (already cited on the page) gives the first mention as J. Lavinskis 1583 ('Dimstipan'), then Jesuit reports of 1604–05 and Rostowski.
- **unverified:** Unlike Žemėpatis (master of cultivated land), Dimstipatis focuses on buildings — Interpretive contrast not found; the page already uses the sourced Laukpatis counterpart (Beresnevičius).
- **unverified:** Genius loci who ensures the continuity of the family line; resides near hearth or entrance; symbols entrance, farmstead boundary, house-keys; especially important for new settlers — No source; hearth, fire protection, property and family are already on the page with sources.
- **disputed:** Tribe: Samogitians; region Samogitia — Earliest record (Lavinskis 1583) places the cult among the Aukštaitians (Ukmergė area), as the page already says.
- **unverified:** Greimas on the -patis suffix; Vėlius on Dimstipatis as mediator — Not opened; not cited.

### deity:drebkulys (merged)

Page reduced to the one verified fact set (Praetorius earth-mover). Only one source opened (Mannhardt's commentary); a VLE/BRMŠ III check of Praetorius's actual wording would strengthen it. Proposed meta changes (not applied): period 'Late 17th century (Praetorius, Deliciae Prussicae)'; drop Brodovskis/Ruhig and the VLE Matas Pretorijus reference unless verified, add Mannhardt 1868 Lasicki ed. (archive.org); altNames keep Drebkulys, Drebkullis; any meta text about fever, Pikulas or hillfort tremors should be removed. Region: Prussian Lithuania (Lithuania Minor), not Samogitia.

- **wrong:** Drebkulys is a spirit of the shivering fever (deus febris); Lasicki records Drebkulum 'pro febre' — The name does not occur in Lasicki's text (checked full archive.org text). Praetorius gives Drebkullis as an earth-mover. Not added.
- **wrong:** Vėlius 1996 linked Drebkulys to fever-spirits and plague-maidens; VLE confirms status as fever spirit; symbols trembling hand, pale face — Follows from the false fever identification; no VLE entry found.
- **unverified:** Existing page: Drebkulys in the retinue of Pikulas; Brodowski defines Drebkullis as 'Erderschütterer'; Ruhig 1747 confirms — Could not open Brodowski/Ruhig or a source for the Pikulas link. Removed from page.
- **unverified:** Existing page: etymology dreb- + -kulys from kulti 'to strike' — No etymological source found. Removed.
- **unverified:** Existing page: visuals (ash-grey stone skin, granite mallet, peat mantle, root beard), habitats (Ragainė/Tilžė ridges, Rambynas ravines, caves), rites (stone offerings, rampart consecration, silence rites), functions (hillfort tremors, releasing underground pressure) — Invented; no source. Removed.

### deity:duobkasis (merged)

Added the localised Confirmed heading in Section 6. Existing content is mostly general burial custom; Section 3 ('solitary custodian leaning on a spade', 'earthen vestments', 'ash-wood shovels') looks invented and could not be sourced - recommend later audit. The being itself appears to lack a folklore attestation as a mythological figure; editorial review suggested.

- **unverified:** Duobkasis is a psychopomp / cemetery spirit whose appearance heralds death ('he is already digging the pit') — No folklore source found for a mythological gravedigger figure; searches of Tautosakos darbai / LLTI material returned nothing.
- **unverified:** Tales where a man meets the shadowy Duobkasis and learns the date of his death (Basanavicius) — Not found.
- **unverified:** Balys catalogued legends of cemetery spirits and grave mists; Dunduliene on 'Lord of the Underworld' and his stewards — Attributions not confirmable.
- **unverified:** Latvian 'Kapu gars' / 'Kapa tevs' as counterpart — No source; page keeps the already-cited Kapu mate.
- **unverified:** Animals worm, crow, mole; region 'rural areas' — Dossier only.

### deity:egle (merged)

Old page was not in the 6-section format, had a literal '\n\n' in EN, poor LT/LV grammar ('Jānis Basanavičius' in LV) and two plot errors; fully rewritten. Proposed meta changes (part-b.ts egleMeta): references -> replace duplicated VLE 'Eglė' entries (vle.lt/straipsnis/egle is the botanical spruce article) with 'Martinkus, A. Eglė žalčių karalienė: viena lietuvių pasaka (Tautosakos darbai)', 'Sauka, L. (ed.) Pasaka Eglė žalčių karalienė, 4 vols, 2007–2008', 'Šlekonytė, J. (Tautosakos darbai)'; drop 'Norbertas Vėlius: Eglė žalčių karalienė (1998)' (unverified). period -> 'First printed 1837 (Biruta almanac); oral tradition 19th–20th c.'. regionDetails 'Curonian coast' is unsupported; use 'Pan-Lithuanian'. Location 'curonian-lagoon-shore-egle' description/significance (Žilvinas rising from waves; flower offerings cast into the water) are unverified and should be reworded or removed. Symbols 'Snake-crown, Underwater palace' -> 'Spruce, grass snake, milk/blood foam, trees of her children'. Story page egle-queen-of-serpents meta also cites unverified Basanavičius 1898–1902 period.

- **wrong:** Existing page: Žilvinas emerges from the sea and takes one of her braids as a pledge — Classic text: snake coils in her shirt sleeve after bathing and demands her word. Removed.
- **wrong:** Existing page: brothers persuade Eglė herself by cunning to reveal the secret word — Brothers beat the children; daughter Drebulė betrays the formula. Corrected.
- **unverified:** Existing page: Basanavičius collected many variants in the 19th century; hundreds of variants across Lithuania, Belarus, diaspora — Not confirmed in sources opened; replaced with verified statements about international parallels and the 2007-08 edition.
- **wrong:** Dossier: sons named Auzas, Ābelas, Ąžuolas, turned into oat, apple tree, oak — Classic text: Ąžuolas, Uosis, Beržas (oak, ash, birch); Martinkus lists maple as variant, apple only as a female tree.
- **wrong:** Secret name hidden in a walnut inside a duck's egg at the bottom of the sea — That is the separate dragon's external-soul motif (Martinkus I discusses it for dragon tales), not the Eglė plot.
- **unverified:** Palace of amber and coral; visit limited to nine days; sea runs red — Classic text: told to stay three days, stayed nine; blood foam rises. Amber/coral palace not found.
- **unverified:** Vėlius interprets Žilvinas as a manifestation of Velnias; Greimas parallels Persephone; VLE says 150+ variants — Not confirmed; Martinkus only notes that Velnias substitutes for the snake in some variants. Kerbelytė's count of 120 Lithuanian variants seen only on en.wikipedia.
- **unverified:** Etymology Žilvinas from žilvitis (osier willow) — No scholarly source found.
- **unverified:** Spruce associated with the underworld and the dead — Only the woman's-death dream and women's grave markers are confirmed (kept).
- **unverified:** Salomėja Nėris poem Eglė žalčių karalienė (1940) — Seen only on en.wikipedia; left off for now.

### deity:ejaguste (nothing-new)

Ejagustė could not be found in any reliable source, so the figure itself seems unattested. The existing page already says the form is absent from Łasicki. Sections 2-5 are generic hunting folklore with no source for this figure. Recommend the orchestrator/maintainer review whether the page should be kept at all (possible removal or a 'modern compilation' flag in meta). The page also contains absence wording ('not present in original canonical lists') and a misplaced 'Nautical' attribute heading; I did not edit it because no verified replacement content exists.

- **wrong:** Łasicki records 'Ejagustum' as a deity of hunting ('venationi praeerat') — Searched the full Latin text and index of De diis Samagitarum (Mannhardt ed., archive.org) and Mierzyński 1870: no Ejagust-/Eagust- entry and no 'venationi praeerat'. The only 'venat-' hits are unrelated (hunting omens, Roman venatio).
- **unverified:** Etymology from 'ėjimas' (going/chase) + 'gusti' (fortune/luck) — No scholarly source found; 'gusti' as 'fortune' is not a recognised Lithuanian word - looks invented.
- **unverified:** Goddess of hunting luck, distinct from Medeina — No reliable source (VLE, Łasicki, Jaskevičius) mentions an Ejagustė at all.
- **unverified:** Symbols bow, spear, footsteps, hunting horn, game animal; VLE and Vėlius mentions — No VLE article or Vėlius passage found.

### deity:erketus (nothing-new)

NEEDS HUMAN DECISION: the deity itself appears to be unattested - its only claimed primary source (Lasicki) does not contain it, and no reliable source mentions it. I did not edit the page because the only honest fix is removing the entity (page files, erketusMeta, index entry), which is outside this agent's remit. Recommend deleting the Erketus entry or, if the user knows a real source (e.g. a later dictionary entry), re-verifying from scratch. Until then the page states a false Lasicki attestation.

- **wrong:** Lasicki records Erketus/Erkettus as a deity of thorns and briers ('pro spinis') - dossier, brief and existing page Section 1 — Read the full Latin text and index of Lasicki's De diis Samagitarum (Mannhardt/Bielenstein ed., archive.org full text): no Erketus/Erkettus and no 'pro spinis'. The god list around it (Ariksthos, Apidome, Arukis, Lasdona...) has nothing similar. Jaskevicius' study of Lasicki's gods and the English Wikipedia list of Lithuanian gods also have no such name.
- **wrong:** VLE article 'Erketus' — vle.lt/straipsnis/erketus returns 404.
- **unverified:** Velius (BRMS 2) and Beresnevicius (Trumpas ... religijos zodynas, 2001) discuss Erketus — No trace found in any searchable source; given the missing Lasicki entry these attributions look fabricated.
- **unverified:** Erketus as protector of thorn hedges, apotropaic thorns, boundary genius loci; relations with Dimstipatis, Lauksargis, Zemepatis; hedge-planting offerings, pruning taboo, spring thicket blessing, Midsummer thorn sprigs — No source ties any of this to an 'Erketus'.
- **wrong:** Section 3 visuals (gnarled bark body, moss-green eyes, briar vest, blackthorn staff) — Invented imagery with no folklore basis.
- **unverified:** Period: 16th century; symbol barb; function protection of domestic space through thorny plants — Depends on the non-existent Lasicki entry.

### deity:ezeru-seimininke (merged)

Rewrote all three files; Section 6 links replaced (two were wrong). Page now centres on Ežerinis plus the Plateliai lake-queen legends. Proposed meta changes: altNames add 'Ežerinis, Ežernis' (all languages); review lv altName 'Ezera māte' and lv summary 'Šmits 1926' (unverified); summary: drop 'fishing luck' and 'Balys 1956' unless verified, use 'god of lakes recorded by Łasicki; animal offerings into lakes survived into the 20th century'; remove location 'aukstaitija-sacred-lake-offering-shore' (invented) and consider a Lake Plateliai location; symbols 'Silver crown, Water-lily, Fish scales...' unverified; region 'Lithuania (Samogitia)'; tribe 'Samogitians, Lithuanians'; period '16th century (Łasicki)'; references: VLE 'Ežerinis', Łasicki ed. Mannhardt 1868, Kaniava 2023.

- **unverified:** Latvian 'ezera gars' imagined as a giant fish (Tēzaurs 'ezera māte') — The cited Tēzaurs URL returns no entry; no other source found. Removed.
- **unverified:** Latvian lake-spirit parallels alongside Ūdens māte; Lakes Burtnieks and Lubāns lake guardians; Latvian name 'Ezera māte' — No Latvian encyclopedia/folklore source found for an 'Ezera māte'. Removed from page; meta altName lv 'Ezera māte' should be reviewed.
- **unverified:** Lake Sartai and Žeimenys offering shores; fishermen casting bread, salt, coins at dawn before spring/autumn fishing; releasing first catch; silence/whistling taboos on lakes — No source; removed (also the meta location 'aukstaitija-sacred-lake-offering-shore').
- **unverified:** Lake ruler appearing as a woman with long hair like reeds; water-lily, fish-scale, mist attributes; pike, eel, swan, žaltys associations; regulating currents and fish schools; protecting swimmers — No source; removed.
- **wrong:** Old Section 6 sources: lituanistika.lt/content/105047 (Kaniava) and /44883 (Būgienė) — 105047 is an unrelated pedagogy chapter; the real Kaniava article is Tautosakos darbai 66 (2023), doi:10.51554/TD.23.66.04.
- **wrong:** Łasicki records Upinis as 'pro fluminibus' and Aszarinis 'pro lacubus'; historical form 'Aszarinis' — Łasicki's text has 'Ezernim lacuum Deum'; no 'Aszarinis' / 'pro lacubus' found.
- **unverified:** Balys 1956 catalogued legends of the Mistress of Lakes; 'Emerald Lady of Sartai'; Dundulienė on the 'Water Goddess' — Not opened/not found.

### deity:gabija (merged)

Restructured: the non-standard 'Regional Variants & Alternate Names' block (with garbled LT/LV Uguns mate text) was dissolved; verified content folded into Sections 2 and 5, unverified items removed (see rejected). Removed orphan Section 6 rows (Jesuit 1583 dokumen.pub, Lituanistika homepage, tautosmenta homepage, duplicate Tezaurs link) whose claims are no longer on the page. Proposed meta: add reference 'Jan Lasicki, De diis Samagitarum (Mannhardt ed.), archive.org' and altNames Polengabia/Matergabia (Lasicki spellings) if not present. Rasos festival page already covers embers carried home; no detail missing there.

- **wrong:** Matergabia glossed by Lasicki as 'matrem ignis' (mother of fire); Matergabia also tied to brewing alongside Babilos — Lasicki's text (Mannhardt ed.) says 'Matergabiae deae offertur a foemina ea placenta...' - no 'matrem ignis' gloss and no brewing role; Babilos is a separate entry.
- **unverified:** 1583 Jesuit annual letter records families keeping an unbroken hearth fire and directly naming it Gabija — Was on the page (Variants section) citing a generic dokumen.pub BRMS link with Ctrl+F 'Gabija'. Search found a 1583 Jesuit Samogitian report about superstitions but no fire/Gabija passage. Removed from page together with its orphan Section 6 row.
- **unverified:** Alternative etymology from an archaic root *geb- 'nourishment, protective abundance' — Was on page; no scholarly source found (VLE/LT Wikipedia give only gaubti/gobeti). Removed.
- **unverified:** Gabijos ugnis 'operates in harmony with Zemyna and Dimstipatis'; zoomorphs as red/white hen, rooster, red cat; stork — Was partly on page (Variants section). Only cat or bird is sourced. Removed.
- **unverified:** Latvian Uguns mate: salt grains thrown into fire; fire that won't light = her displeasure; invoked at weddings / fire carried from parental hearth; numerous references in Barons' dainas; Indo-European cosmic fire descent — Was on page (Variants section; LT and LV versions were garbled text without diacritics). The LFK fire-belief collection lacks salt, wedding transfer, Uguns mate, and 'won't light = anger'. Removed; verified Latvian beliefs kept in Section 2.
- **unverified:** Nightly prayer formulas 'Ramiai miegok, Gabija, as tave peleliuose uzberiau' and 'Kelkis, Gabija, su mumis kelkis'; fire relit only from a neighbour's living fire, never from flint — Attributed to Balys/Basanavicius in dossier gabijos_ugnelete.md; no source found. Page already carries sourced prayer variants.
- **unverified:** Vaidilos/vaidilutes as Gabija fire-keepers, buried alive for broken chastity, Palanga/Verkiai, Dlugosz Vestal comparison — Dossier vaidilos_vaidilutes.md concerns the priestly class / Birute, not the domestic Gabija cult; not verified and not placed on this page.
- **unverified:** Metadata: Stryjkowski 1582 on fire rules; Proto-Baltic origin; red rooster and stork animals; tribe Latvians — Generic dossier metadata; Gabija is a Lithuanian theonym (Latvian only a functional parallel).

### deity:gabjauja (merged)

Finished a partial earlier update (only en had been changed). Corrected the rooster-and-pot sentence: the Lithuanian says the rooster is put under a pot and struck, not thrown against it (Eckert's German rendering is loose). Existing embellished material (etymology gloss, visuals, taboo list, pestle rite) kept but not verified; several Section 6 links (archive.org/details/brms-vol-2, lki.lt) look like placeholders and need a later fact-check.

- **unverified:** Łasicki records Gabjaujė with supplications 'pro frugibus' — In the opened text of De diis Samagitarum only the hearth-fire invocation 'Gabie deuaite' appears; the 'Gabiavie deae mulieres orant pro frugibus' quote was dropped from all three languages.
- **unverified:** VLE calls Gabjauja specialised goddess of harvest protection; symbols grain ear/sickle; Vėlius analysis — Generic or not in VLE's wording.
- **unverified:** Pig sacrificed to Gabjauja; aspect of Gabija protecting against theft — No source opened states it.

### deity:ganiklis (merged)

Page rebuilt into the 6-section structure (it previously had one '## Ganiklis' heading and an LT text without diacritics). The 'Recorded by Jan Lasicki ... pro pastoribus' statement was wrong and is removed; bread/salt/beer offerings and the shepherd's horn were unsourced and are replaced by the recorded Stryjkowski rite. Proposed meta changes (part-c.ts ganiklisMeta, not edited): summary should drop Łasicki - e.g. 'Ganiklis (Goniglis Dziewos) is the Lithuanian god of herdsmen and pastures recorded by Maciej Stryjkowski (1582); herdsmen burned gelding offerings on a stone, asking him to bind wolves.' (LT/LV likewise; current LT/LV summaries also name Łasicki). altNames: add 'Goniglis Dziewos, Ganyklis, Goniklis'. symbols: replace 'Shepherd's horn, Staff, Sheep, Cowbell' with 'Pasture, Offering stone, Wolf (bound)'. references: 'N. Mikhailov, Studia Mythologica Slavica 9 (2006) 323-326, https://ojs.zrc-sazu.si/sms/article/view/1740' and 'Łasicki, De Diis Samagitarum libellus, ed. Mannhardt/Bielenstein (archive.org)'. Period: 16th c. (1582). The meta location 'samogitia-herding-pasture' (a hillock where shepherds gathered at the start of the herding season) is not supported by any source I found.

- **wrong:** Łasicki records 'Ganiklum' as a deity of shepherds (pro pastoribus) — The Łasicki text (Mannhardt ed., full text searched) has no Ganiklis/Ganiklum and no 'pro pastoribus'. The source is Stryjkowski's 'Goniglis Dziewos'. The existing page repeated this error; removed and corrected.
- **unverified:** Offerings of bread, salt and beer at the field's edge at the start of the grazing season — Was on the existing page; no source. The only recorded offering is the gelding sacrifice burned on a stone, which now replaces it.
- **unverified:** Shepherd's horn as his symbol / tool of communication with the divine; symbols whip, pasture grass, staff, cowbell — No source; horn sentence removed from the page.
- **unverified:** Sudovian Book (Sudauer Büchlein) lists Goniglis as a 'god of pastures'; elevation to a god is a late scholastic invention — The sources I opened attribute Goniglis to Stryjkowski only; no Sudovian Book attestation confirmed.
- **wrong:** Eraiczio, 'god of lambs', as a variant related to Ganiklis — Eraiczin appears in Łasicki as part of 'Kurvvaiczin Eraiczin agnellorum est deus', so it belongs to the Kurvaitis page, not Ganiklis.
- **disputed:** Lusatian Sorbian Henillo/Honidlo is cognate with/the same figure as Goniglis — Hypothesis in Mikhailov 2006, who says he does not insist it is the only correct analysis and found no source for Haupt's 'Lithuanian Gonidlo' note. Kept off the page.
- **unverified:** VLE confirms Ganiklis as pastoral deity — vle.lt/straipsnis/ganiklis returns 404.

### deity:gardaitis (merged)

Rewrote all three files; folded the 'Regional Variants: Bardoaits' block into Section 1; replaced old Section 6 (many generic or unopened links). Proposed meta changes: altNames: drop 'Gardiun', add 'Gardoeten, Gardoayts, Perdoyts, Bardoayths'; summary: remove 'dei schyffe Gott' and 'Gardiun pro nautis by Łasicki 1582', the first-catch and pre-departure blessing claims; use 'Old Prussian god of seafaring, protector of sailors, fishermen and ships, to whom fish were offered (synodal decrees 1530; Malecki's Gardoeten nautarum)'; epithet: drop 'Harbor Sanctuary'; symbols (steering oar, hemp rope, anchor stone, seal, miniature boats, Klaipėda etc.) unverified - reduce to 'Ships; fish offerings'; keyword 'Boiled fish sacrifice' unverified; tribe 'Prussians (Sambia, Pomesania), Sudovians'; period '1530 (synodal statutes)'; references: VLE 'Bardaitis', Łasicki ed. Mannhardt 1868, Kregždys 2008, VLE 'Sūduvių knygelė'.

- **wrong:** Łasicki records 'Gardiun pro nautis' / 'Gardaite' as god of winds and seafaring (existing page, meta, dossier) — Łasicki's text has no 'Gardiun'; the form is 'Gardoeten nautarum' in Malecki's Prussian list which Łasicki copied. Łasicki's 'Gardunithis' is a separate guardian of newborn lambs.
- **unverified:** Sudovian Book wording 'Bardoayts dei schyffe Gott' / 'deus navium', position #6 in a canonical hierarchy, aquatic triad — Exact wording and ranking not confirmed in an opened source; VLE lists the form Bardoayths only.
- **wrong:** Toporov: name from *bardā 'beard' ('The Bearded One'); Kregždys: from IE *bher- 'to bubble, churn water' — Kregždys 2008 analyses the name as an epithet of a celestial deity; the 'beard' etymology was not found in any opened source. Removed.
- **disputed:** garda- never means 'boat/ship' in Baltic; link to nautical terms not linguistically supported (dossier) — VLE reports Būga's derivation from garda 'ship'; dossier's counter-claim not sourced. Not put on page beyond 'meaning still debated'.
- **unverified:** Lukas David 'Gardoaits der Schiffe'; Stryjkowski 'bóg żeglarzów i łodzi'; Praetorius 'Perdoytus'; Malecki 'Bardoayts deus navium'; Constitutiones glossing Pollux/Portunus — Not confirmed in opened sources; removed.
- **unverified:** Appearance as bearded sea-elder with steering oar, hemp ropes, seal-skin mantle, amber amulet; standing at ship prow — Invented; removed.
- **unverified:** Rites: first-catch fish thrown back, beer/water libation on prow, miniature boat votives, silence taboo; calming waves and favourable winds; harbour genius; Curonian Lagoon, Sambia coast, Klaipėda and Venta mouths — Only 'fish were offered to him' is confirmed (VLE). Rest removed.
- **unverified:** Bardaitis as maritime aspect of Potrimpas; cod and herring; region Natangia — No source; Toporov's pairing with Patrimpas is the only verified link.

### deity:gegute (merged)

Old page was a 4-paragraph unstructured essay (LT/LV without diacritics); rewrote all three as 6-section pages from verified sources. Removed from page as unverified: gods' transformation myth, 'hundreds of Barons dainas', Lithuanian avatar-of-Laima claim. Proposed meta changes (geguteMeta, part-c.ts): domain 'God' is questionable - cuckoo is a mythic bird, consider creature; epithet/summary should say the Laima link is Latvian ('messenger of Laima in Latvian tradition') rather than 'avatar of Laima'; symbols -> 'Cuckoo call (counted), Green birch, Money in the pocket'; period OK ('oral tradition, recorded 19th-20th c.'); the location 'aukstaitija-cuckoo-oak' (Aukštaitija Sacred Cuckoo Oak, 55.58,25.5) is unsourced/invented - recommend removal; references -> Kudirkienė 2004 (https://www.lituanistika.lt/content/33841), LSM 27.11.2024 (https://www.lsm.lv/raksts/kultura/tautas-maksla/27.11.2024-noslepumainais-putns-tautas-tradicijas-un-dziesmas-jeb-koncertpetijums-par-dzeguzi.a578053/).

- **unverified:** Cuckoo was a grieving woman (widow/mother/sister) transformed into a bird by the gods, per sakmės recorded by Basanavičius — No source found for a Lithuanian legend of gods turning a grieving woman into a cuckoo; Kudirkienė gives only metaphorical identification of the cuckoo with mourning women and Slavic etiological legends (Nikitina). Removed from page; replaced by the verified lament imagery.
- **unverified:** Latvian dainas collected by Barons include hundreds of songs where the cuckoo sits in the birch and calls out Laima's judgments — Number and formula not confirmed; only individual songs (LD 9578, LD 10074) and the general Laima link (LSM) are confirmed.
- **unverified:** Lithuanian Gegutė is a direct avatar/reincarnation of Laima (Vėlius 'Laima-Gegutė complex') — VLE 'Laima' does not mention the cuckoo; Laima link confirmed only for Latvian tradition (LSM). Vėlius attribution not confirmed.
- **unverified:** Beresnevičius: cuckoo as mediator between living and dead in Baltic eschatology — Not found in any opened source.
- **wrong:** VLE confirms Gegutė as a spiritual and fateful bird — VLE 'gegutė' is a purely ornithological article with no mythology.
- **unverified:** Period: Proto-Baltic origin; symbols nest (or lack), spring branch, morning shadow; functions 'social fortune' — Generic/unsourced; dropped. Only the biological fact that the cuckoo builds no nest is on the page (Section 4).
- **unverified:** Latvian dzeguze sits in a birch calling God, asking for blessing and peace; symbol of nobility — Dossier LV text; not confirmed.

### deity:giltine (nothing-new)

Re-checked MLE 'Giltinė' and found no new facts. Edits made: (1) two absence sentences against house rules were reworded positively in en/lt/lv: 'Latvian tradition does not use the name…' became 'In Latvian tradition the comparable death figures are…', and 'not a primary Latvian cult name' became 'attested in Lithuanian tradition…'. (2) Section 5 now links the Vėlinės bullet to /festivals/velines and the Grabnyčios candles to /festivals/grabnycios. Both bullets were already one sentence, so nothing was cut. Festival-page gap, not edited: velines.mdx does not mention the custom of naming Giltinė when baking flatbreads for beggars. grabnycios.mdx already has the candle at the deathbed.

- **wrong:** Łasicki (1615) records Giltinė as a goddess associated with death and funeral rites — Giltinė does not occur in Łasicki's own text; MLE 'Giltinė' (Narbutas) states she was first mentioned by Praetorius. The name appears in the Łasicki edition only in Mannhardt's 19th-century commentary.
- **unverified:** Praetorius recorded that she had a long venomous tongue used to sting the dying — MLE says Praetorius listed her among the Namiszki Diewai with Pykullis and Magyla as gods of anger, nothing about the tongue. The poisonous tongue stays on the page as folk belief, with its existing sources.
- **disputed:** Tribes Latvians and Prussians; region Latvia/Prussia; Proto-Baltic origin — The Latvian side has its own death figures (Veļu māte, Nāve). Giltinė is Lithuanian, including Prussian Lithuania (Lietuvininkai). Proto-Baltic origin is speculative.
- **unverified:** Symbol snake; functions maintenance of world order, threshold guardian; does not judge but executes Laima's woven destiny — No source found.
- **unverified:** Vėlius 1996 on the fate-death complex — Not opened. The Laima relation is already sourced on the page (MLE Laima).

### deity:giraitis (merged)

Removed the two scholar-name paragraphs from Sections 1 and the Girstis variant (house rule). The VLE link https://www.vle.lt/straipsnis/giraitis/ returns 404 — Section 6 row now points to VLE: Girstis; meta.ts references (part-c.ts giraitisMeta, lines ~339/349) should be changed the same way. The theonym 'Giraitis' itself I could not find in any reliable source opened (only Girstis/Giristis/Girystis are attested) — consider renaming or making Girstis primary. Meta summary mentions Prætorius 'Girstis / Silvanus' and should use c. 1698. Many Section 2–5 items (oaths at groves, ribbons, offerings, visual elder) remain unsourced; kept per keep-unless-wrong.

- **wrong:** Łasicki's De diis Samagitarum records a grove deity Giraytis (deus lucorum) — Not in the Łasicki text; his grove guardian is Putscetus/Puskaitis ('qui sacris arboribus et lucis praeest'). Removed from page and Section 6 row deleted
- **unverified:** Prætorius recorded the name as Girstis / Giraitis (and Mischkinis and Giraitis) — VLE cites only Girstis for Prætorius; 'Giraitis'/'Mischkinis' attributions removed and the Section 6 'Mischkinis/Giraitis' row deleted
- **wrong:** Łasicki's Prigirstitis glossed 'pro auditu' — Actual Latin: 'qui murmurantes exaudire putatur'; corrected
- **unverified:** Ruhig described Girstis as guarding tree hollows and undergrowth — VLE: Ruhig likens Girystis to Faunus and satyrs only; attribution replaced
- **unverified:** Mierzyński analyses the name's etymology; Basanavičius tales of Miškinis leading travellers astray; Vėlius 1996 analysis of Girstis — Not opened; not added
- **unverified:** Symbols oak branch, birch catkin, pine cone, rowan stick, shuffling leaves; songbirds; etymology *girsti 'to hear/rustle' — No source; the girsti 'hear' link belongs to Prigirstitis, not the forest god

### deity:gulbi (merged)

FIXED ERROR: page attributed Gulbi to Jan Łasicki with an invented Latin quote; Łasicki does not list Gulbi - the source is Maciej Stryjkowski's Kronika (1582). Rewrote all three files: removed the non-standard 'Regional Variants & Alternate Names / Gulbis' block (duplicate content folded into Sections 1-2), removed scholar names from Sections 1-5, added localized '✅ Confirmed (on page)' heading, removed wrong Łasicki and VLE citations, added Beresnevičius 2006 and Mannhardt 1868 citations. PROPOSED META CHANGES (part-d.ts gulbiMeta, not edited): summary en/lt/lv - drop 'Jan Łasicki (1582)', keep Stryjkowski (1582) only; period -> en '16th century (Maciej Stryjkowski, Kronika, 1582)', lt 'XVI a. (Motiejus Strijkovskis, Kronika, 1582 m.)', lv '16. gs. (Macejs Strijkovskis, Hronika, 1582)'; references - remove both Łasicki entries and the VLE 'Gulbė' entry, add 'Gintaras Beresnevičius: M. Strijkovskio „Kronikos“ lietuvių dievų sąrašas (1), Metai 2006 no. 8–9 (http://www.tekstai.lt/zurnalas-metai/123-2006-nr-89-rugpjtisrugsjis/393-gintaras-beresneviius-m-strijkovskio-kronikos-lietuvi-diev-sraas-1)' and 'W. Mannhardt (ed.): Joh. Lasicii Poloni De Diis Samagitarum Libellus (Riga, 1868), note 12 on Stryjkowski's list (archive.org)'; altNames could add 'Gulbys'; tribe 'Latvians' unsupported (Stryjkowski's list is Lithuanian) - suggest 'Lithuanians'; the two meta locations ('Sacred Swan Lake, Lithuania' 55.3,25.4 and 'Swan Lake Sanctuary, Latvia') look invented with no source - suggest removal; symbols could add 'Offerings: young hens, white capons'. STILL UNVERIFIED pre-existing page content kept per keep-unless-wrong rule but should be reviewed: psychopomp role, swan taboo, lakeside bread offerings, table libations, white-feather talisman, LD dainas numbers, ATU 400 parallel, Dundulienė/Vėlius 1983 Ctrl+F briefs.

- **wrong:** Długosz (Annales, 1455) lists Gulbi as the Lithuanian Vulcan / god of fire, smithing and hearth; Gulbi as epithet of Teliavelis — Gulbi is a Stryjkowski (1582) figure, a personal guardian genius; no Vulcan mapping in any opened source. Dossier gulbis_spirit.md invented this.
- **wrong:** Łasicki records Gulbi ('Gulbi dzievos, uniuscuiusque genius bonus') — Łasicki's Latin text (Mannhardt ed.) and the lt.wikipedia list of Łasicki's gods do not contain Gulbi (nearest is the field god Guboi). The Latin phrase was fabricated. Removed from page (was in Sections 1 and 6).
- **wrong:** VLE 'Gulbė' article calls the swan 'Laimos paukštis' and confirms Gulbis as guardian spirit — vle.lt/straipsnis/gulbe/ is the ornithological/constellation article; only mythology mention is the Cygnus constellation flying along the Milky Way. Citation removed; the 'Avian avatar of Laima' bullet, which relied on it, removed.
- **unverified:** Stryjkowski's Polish wording 'anioł stróż abo duch dobry' — Polish original not opened; page now paraphrases Beresnevičius's Lithuanian rendering instead of quoting Polish.
- **unverified:** Symbols: graceful movement, pure water, solar disc; function: representing purity; firebrand, anvil — No source.
- **unverified:** Etymology attributed to Būga and Fraenkel / Kregždys; PIE *ghel- 'shine'; Old Prussian *gulbis — Not checked; scholar names removed from Sections 1-5 per house style (Būga ref kept in Section 6 as pre-existing). PIE/Old Prussian details dropped from narrative in the rewrite as unsupported.

### deity:herkus-monte (merged)

Rewritten into 6 sections in three languages; Section 5 holds death and commemoration as no cult exists. Place of death differs (VLE: probably Nadruva; Urban: west Prussia) so it is not stated. Links to /pantheon/glande, which needs the orchestrator to register glandeMeta. Proposed meta changes (part-e.ts herkusMonteMeta): symbols (War horn, Broken cross, Oak shield) and materialLegacy are unsourced; drop Livonian Rhymed Chronicle and Rowell from references; add Urban (1978).

- **unverified:** Dossier symbols: broken sword, rebel banner, burning pyre — Invented; no source.
- **unverified:** Dossier: led a final defence of their gods; 'last breath' of Prussian identity — Interpretive; only the symbol of resistance (Urban) added.
- **unverified:** Existing references: Livonian Rhymed Chronicle and Rowell, Lithuania Ascending — Could not confirm either supports claims about Herkus (Rowell covers 1295-1345); removed from page Section 6.

### deity:indraja (merged)

Existing page presented Indraja as an ancient Jupiter goddess recorded by Lasicki - wrong; fully rewritten into the 6-section structure as a 20th-c. literary figure, consistent with the meta summary, which already calls her a 20th-c. reconstruction. Proposed meta changes: epithet en 'Daughter of the Sun - heroine of Eugenija Simkunaite's 20th-century tales' (drop 'Personification of Jupiter') with lt/lv equivalents; summary: drop the Jupiter clause, keep Simkunaite/Tarasenka; region Eastern Aukstaitija (Tauragnai, Utena district); period 20th century (first published 1963); references: Kadzyte 2020 (https://www.zurnalai.vu.lt/td/article/download/27951/27234/62947), Sauka 1983, Simkunaite 1999.

- **wrong:** Indraja is an ancient personification of the planet Jupiter — Indraja is a 20th-c. literary creation (Simkunaite, from 1963); no source links her specifically to Jupiter in the opened material. Removed from the page (it was the page's headline).
- **wrong:** Jan Lasicki recorded 'Indrai' among Samogitian gods (c. 1582/1615) — Kadzyte/Sauka trace the name only to Tarasenka and Simkunaite in the 20th c.; Buga cites the place names without any mythic figure. Removed from page.
- **unverified:** Sister of Ausrine and Vakarine in a Sun-planet family described in dainos — Only the 'Daughter of the Sun' title of Simkunaite's book is confirmed; the planetary-family scheme appears only on wiki-type sites.
- **wrong:** Offerings to Indraja before journeys/agricultural seasons; priests and wise women observing Jupiter for divination — No basis; removed from page.
- **unverified:** Etymology from root *ind- 'to shine/spread'; VLE confirms Jupiter identification; Velius analysed Indraja in a planetary system — No VLE article found; attributions not confirmed.

### deity:janis (merged)

Section 5 (eight bullet items on Jāņi customs) was shortened in all three languages to one paragraph with a link to /festivals/jani. The festival page src/content/festivals/*/jani.mdx lacks these verified details from the deity page: Zāļu diena (Herb Day) as the start; tar-barrel fires on poles (pūdelis); leaping over embers; decorating buildings, gates and cattle with birch, calamus, oak, rowan and nettles against milk-stealing witches (zāļošana/pušķošana, LNE 'Jāņi' Ctrl+F 'pušķo sētu'); washing in morning dew (LNE Ctrl+F 'rasā'). Section 4 hill names (Zilaiskalns, Gaiziņkalns) and river valleys have no Section 6 citation and were left unchanged. No meta change needed.

- **unverified:** Jānis spreads 'fertility dust' over the fields while riding a golden horse — The golden horse is already on the page (Dainu skapis). 'Fertility dust' is not in any source.
- **disputed:** Etymology from a common IE root for 'door/passage' — Razauskas/Karulis put forward a *jā- 'go, ride' hypothesis next to the standard Hebrew Jōhānān origin and say neither can be proven. The page already gives it only as a philological connection. Not expanded.
- **unverified:** Period: Proto-Baltic origin; functions 'bringing solar fertility', 'protecting health'; symbol sunwheel — Generic or unsourced metadata; dropped.
- **unverified:** LNE describes Jāņi as 'the most vibrant living heritage of Latvian mythology' — This wording was not checked in LNE and was not used.

### deity:javine (merged)

Replaced the unstructured 4-paragraph essay in all three languages with a 6-section page. The barn/threshing-floor guardian role, the babytė last-sheaf ritual and the Ruigys attribution were removed as unverified. Proposed meta changes (javineMeta, part-c.ts): epithet -> 'Grain goddess' (drop barns); summary -> 'grain goddess (javų deivė) named in Jokūbas Brodovskis's 18th-century German–Lithuanian dictionary' (drop the klojimas role and Ruigys); symbols -> 'Grain (javai)' (drop barn, sickle, babytė doll); regionDetails -> 'Lithuania Minor (East Prussia)' (Samogitia is unsupported); tribe -> 'Lithuanians (Lithuania Minor)'; period -> '18th century (J. Brodovskis, before 1744)'; the location 'zemaitija-grain-barn' (Žemaitija Threshing Barn Shrine with first-sheaf offering) is invented, so remove it; references -> Vėlius, Tautosakos darbai (https://www4260.vu.lt/uploads/images/2013/Tautosakos%20darbai/Mitine_leksika_Jokubo_Brodovskio_zodyne.pdf) and VLE 'Jokūbas Brodovskis' (https://www.vle.lt/straipsnis/jokubas-brodovskis/). The Tautosakos darbai volume number is not printed in the PDF and has not been confirmed. Laurinkienė, 'Motina Žemyna baltų deivių kontekste II', Liaudies kultūra 2007/3 pp. 31-39, names Javinė in its title but its text was not read, so it is not cited.

- **unverified:** Pilypas Ruigys (1747) included Javinė in his dictionary as protector of the harvest — Vėlius says only that 'many' of Brodovskis's deities also appear in Ruigys and does not name Javinė. Ruigys's text could not be checked. Removed from the page.
- **unverified:** Javinė oversees the threshing floor and the barn (klojimas/kluonas) and guards stored sheaves from rot, fire, mice and dark spirits — The only source found gives just 'javų deivė' (grain goddess). The barn and threshing-floor role appears only in Wikipedia and name-day sites. Removed.
- **unverified:** First and last sheaves dedicated to Javinė; last sheaf 'babytė' braided into a doll and left in the barn corner as her offering — Last-sheaf customs exist in Lithuanian folklore, but no source ties them to Javinė. Removed.
- **unverified:** Javinė is a localised aspect or daughter of Žemyna — The page states only the verified overlap: Brodovskis also calls Žemyna a grain goddess. No source makes Javinė her aspect or daughter.
- **unverified:** Folklore 'Grandmother of the Grain' / 'Mistress of the Sheaves' aligns with Javinė (Basanavičius) — Not found in any source.
- **unverified:** Animal: field mouse; symbols sickle, wooden barn, babytė doll; period 'Medieval' — Unsourced. The record is 18th-century (Brodovskis), not medieval.
- **wrong:** VLE describes Javinė as an agricultural deity overseeing the barn — VLE has no 'Javinė' article (vle.lt/straipsnis/javine returns 404). VLE 'Žemyna' does not mention her.

### deity:jievaras (merged)

Corrections: (1) the existing Section 6 link https://www.vle.lt/straipsnis/jievaras/ returns 404; replaced it with the real VLE article https://www.vle.lt/straipsnis/ievaras/. (2) The existing claim that the harvest wreath was placed on the master's head (EN 'crown the master and mistress', LT 'uzdedamas seimininkui ant galvos', LV 'uzlikts saimniekam galva') contradicts VLE (wreath and last sheaf given to the mistress) - rewritten. Added the localised 'Confirmed (on page)' heading in Section 6. Existing unverified material was kept per house rule but is doubtful and worth a later fact-check: tree-name etymology (jovaras = sycamore/poplar/World Tree), Jievaro tiltas sutartines, quail/hare avatars, the sod-turning offering, and the Greimas/Velius/Dundulienė/LLTI citations whose Ctrl+F phrases were not checked. Proposed meta change (part-d jievarasMeta, not edited): add 'Ievaras' to altNames if missing; period -> '17th century (Praetorius) to early 20th century'; add reference 'VLE: Ievaras (https://www.vle.lt/straipsnis/ievaras/)' and drop any VLE 'jievaras' URL. The dozinkos festival page already covers all confirmed details; nothing missing there.

- **unverified:** Insects or small animals found in the last sheaf seen as the spirit's physical form — No Lithuanian source found tying animals in the last sheaf to Jievaras.
- **unverified:** Etymology: *jievar- possibly related to 'sycamore/maple' or 'everlasting' — No etymology found in VLE or other opened sources; not added (the page already carries an older, also unverified, tree-name etymology bullet - see notes).
- **unverified:** Balys catalogued the variations of the harvest-sheaf ritual across Lithuanian regions — Could not locate such a Balys catalogue entry.
- **unverified:** Period: medieval to 20th-century folklore — Only 17th century (first mention) to late 19th / early 20th century is confirmed; nothing medieval.
- **unverified:** Jievaras addressed in songs as a mountain or golden bridge on which gods sit; Latvian 'Jevars' as a harvest spirit — Not confirmed in sources opened; no Latvian 'Jevars' found.

### deity:jumis (nothing-new)

The page is already thorough and sourced, and no dossier claim added a verified new fact. Edits made: Section 5 now links Catching Jumis to /festivals/apjumibas and the Apjumības / Miķeļi bullet to /festivals/apjumibas and /festivals/mikeli in all three languages. The bullets were already short, so nothing was cut. I also fixed a Lithuanian typo ('Pjovejai apsiačia' became 'Pjovėjai apsupa'). Festival-page gap, not edited: apjumibas.mdx and mikeli.mdx lack two details that this page sources to lv.wikipedia 'Jumis': bread from three mornings' milling, and crumbs thrown under the table for Jumis. Meta suggestion: if the meta period says 'medieval', change it to 'first recorded in early 18th-century lexica (Depkin)'.

- **unverified:** Animals: cock (and two horses pulling his chariot) — No source links a cock to Jumis. The Miķeļi rooster sacrifice (enciklopedija.lv 'Miķeļi') is a Miķeļi custom for next year's harvest and the horses, not a Jumis attribute. Horses and cart are already on the page (epupa); the 'chariot' wording is not supported.
- **unverified:** Jumis depicted carrying a golden sickle / riding along the field edge in yellow cloth — The page's own fact-check already flagged the golden sickle as a romantic conflation. The page keeps the sourced golden broom (zalta slūta) and yellow boots.
- **unverified:** Jumis compared by Šmits to the Lithuanian Jievaras — Šmits not opened for this. The Jievaras parallel is already on the page as a typological parallel with its existing citation.
- **disputed:** Etymology *jum- 'to cover/join/twin' — The page already gives the sourced *jem-/*jum- twin-cognate link (Vainik, folklore.ee). The 'cover' sense mixes in apjumt / jumts (roof), which is a separate explanation of the festival name Apjumības.
- **unverified:** Mannhardt discusses Jumis among North European harvest spirits; Šmits calls him the primary agricultural deity of the Latvians; Barons' dainas — These are bibliography items, not page facts. They are proposed as meta references only once someone has verified them. Note that the dossier also gives two different titles and dates for Mannhardt (1875 'Die lettischen Sonnenmythen' vs 1877).
- **unverified:** Period: medieval to present folklore — The earliest written record is early-18th-century lexica (Depkin, Lange, Stender), already on the page. 'Medieval' is not supported.

### deity:junda (merged)

Proposed meta changes (not applied): summary/altNames should drop the unverified Narbutt/Buga/Velius/Beresnevicius/VLE consensus claims and say 'name drawn from the word janda in the Hypatian Chronicle, 1258 entry'; period: 13th century (1258) rather than 19th-c. reconstruction; references: Hypatian Chronicle PSRL 2 (http://litopys.org.ua/ipatlet/ipat36.htm) and VLE Andajas (https://www.vle.lt/straipsnis/andajas/); remove 'VLE: Teodoras Narbutas' and Narbutt-pantheon reference unless verified; check any locations entry tying Junda to Jundakalnis.

- **unverified:** Narbutt (1835) included Junda in his pantheon as a major goddess of war and victory / invented her from the war-cry — No opened source connects Junda to Narbutt; existing page and meta claim it. Removed from page.
- **unverified:** Buga, Velius, Beresnevicius, Greimas demonstrated janda was a battle cry related to judeti/jundeti — No source found; etymology jundeti not verified. Removed.
- **unverified:** Velius critiqued Junda for lacking folkloric foundation — lt.wikipedia cites Velius BRMS I p.261 for the chronicle passage only; not opened. Not added.
- **unverified:** Mannhardt read janda as a goddess of time or fate — Only lt.wikipedia; not added.
- **unverified:** Jundakalnis hillfort at Panemune/Kaunas associated with Junda; Kernave/Pajauta assembly grounds; Nemunas defence line — No reliable source found. Removed.
- **unverified:** Visuals (armed warrior maiden, sun shield, oak/laurel wreath, warhorse) and rites (weapon consecration over fire, spoils dedication, mead brotherhood vow, shield clashing) — Invented Romantic-style imagery with no source. Removed.
- **unverified:** War deities like Kovas were more widely documented in chronicles — No source for a deity Kovas. Not added.
- **wrong:** Chronicle says warriors attacked shouting 'yanda' (existing page) — Chronicle: they lamented and spat in the burned town after finding nothing. Corrected.

### deity:juras-mate (nothing-new)

Nothing new to merge.

- **unverified:** Juras mate lives in a palace of amber on the sea floor — No source; the amber palace belongs to the modern Lithuanian Jurate legend, not Latvian Juras mate.
- **unverified:** Waves are her servants; fishermen's offerings for safety and catch; dual provider/taker — Already on the page in equivalent form (pre-existing); not re-added.
- **unverified:** Symbols: sea-foam, amber, fishing net, wave-crest; Region Kurzeme/Vidzeme coast — No source; coast locations already on page.

### deity:kangars (merged)

Old page was a 2-section stub with a dossier paragraph pasted below the references; rewrote all three files into the 6-section structure. Proposed meta changes: references -> add Nacionālā enciklopēdija '“Lāčplēsis”, eposs' (https://enciklopedija.lv/skirklis/37565) with a proper URL, Tēzaurs.lv 'kangars' (LLVV), Wikisource text of the epic; any epithet/summary saying 'priest' or 'jealousy' should become 'holy man (svētulis) who sold himself to the devil Līkcepure and betrayed the secret of Lāčplēsis's bear ears to the monk Dietrich'. Period: 1888 (literary).

- **wrong:** Kangars is a 'traitor priest' (krīvs) driven by jealousy (existing page) — Epic calls him a holy man/benefactor (svētulis, svētnieks), not a krīvs; his motive is a pact with Līkcepure to save his life, not jealousy. Rewritten.
- **wrong:** Kangars is a Latvian nobleman collaborating with the Teutonic Knights for personal advancement (dossier) — He is a hermit holy man; he deals with the monk Dietrich and Bishop Albert's crusaders, not the Teutonic Order. Not used.
- **unverified:** Associated with the forces of Velns (underworld, chaos) — He makes a pact with the devil-lord Līkcepure (on page); the generic 'Velns/underworld' framing was not used.
- **unverified:** Kangars reflects folk memory of actual 13th-century collaborators with the Livonian Order — No source opened states this.
- **unverified:** Symbols: rolled-up letter, betrayer's knife, two faces — Invented; not in the epic.

### deity:kapu-mate (nothing-new)

Nothing new to merge.

- **unverified:** Kapu mate as key-keeper of the gates of the dead who welcomes the newly deceased — Already on the page (pre-existing, with LD 27519/27523 citations); not re-added.
- **unverified:** Smilsu mate 'takes the deceased into her lap'; burials in the 'white sand hill' — No source found for the wording; not added.
- **unverified:** Symbols: sand mound, cemetery gate, white cloth, key — White cloth unsourced; key/gate already on page.

### deity:kaukas (merged)

Page fully rewritten into the 6-section structure; all previous unsourced narrative removed or corrected. Proposed meta changes (not applied): references should include VLE kaukai (https://www.vle.lt/straipsnis/kaukai/), Mannhardt 1868 ed. of Lasicki incl. Malecki's Epistola, and Velius 1977 'Mitines lietuviu sakmiu butybes' (current meta/page cited a non-existent title 'Mitines butybes: kaukai, aitvarai'); remove any duplicate Velius entry. No festival covers kaukas customs.

- **unverified:** Kaukai are hairless or lightly furred; sensed through unexplained warmth in soil — Not in VLE or primary texts; sources describe them as bearded. Removed from page.
- **unverified:** Kaukai thresh grain, tend livestock, carry harvest burdens (specific tasks) — VLE only says they do farm work and bring grain/livestock; specific tasks removed.
- **wrong:** Barzdukai live under elder trees / in deep forests — Malecki places Puskaitis (Putscetus) under the elder; barstukai are fed in the barn. Page corrected.
- **unverified:** Praetorius documented the Kaukai and Puschkaitis cult with offering rituals; belief reaching back to Bronze and Iron Ages — VLE attributes to Praetorius only the description of kaukai; Puskaitis/barstukai offerings come from Malecki (16th c.). Bronze/Iron Age continuity unsourced. Removed.
- **unverified:** Barzdukai first recorded in the 1561 Sudovian Book and in Lasicki 1582 — Verified source is Malecki's Epistola (printed with Lasicki); the Sudovian Book date/wording not checked. Page now cites Malecki.
- **unverified:** Kaukutis smaller form; Ukinis 'Master of the House' recorded by Lasicki; kaukai live under the hearth — No reliable source found; Ukinis not in Lasicki text. Not added.
- **wrong:** Region Latvia / Tribe Latvians for kaukas; symbols fireball, black rooster, coin, scythe; Pukis name — Dossier merged aitvaras/pukis data; kaukas is Lithuanian/Prussian. Not added.
- **unverified:** Kaukai differ from aitvaras by being social community-dwelling beings — No source found.
- **wrong:** LV page: barzduki live under 'melnalksni' (black alder) — Elder = plukoks; page rewritten.

### deity:kaupolis (merged)

Proposed meta change: drop Łasicki and VLE 'Kaupolis' from references; add the Marcinkevičienė and Vaitkevičienė works. Existing page still has unverified visuals (sun-bronzed youth, garments, fiery wheels around him, spruce pole with birch branches, Kernavė/Rambynas hills) and weak Section 6 links (epaveldas.lt, lituanistika.lt home pages).

- **wrong:** Łasicki records Kupolė (deity of flowering plants; St John's eve) — No Kupolė in De diis Samagitarum; the existing sentence and its Section 6 row were removed from all three languages.
- **unverified:** Greimas: Kupolė pole as world axis; sieve symbol; Prussian tribe metadata — Not checked in any opened source.
- **wrong:** VLE article 'Kaupolis' — https://www.vle.lt/straipsnis/kaupolis/ returns 404; link removed.

### deity:kelukis (merged)

Existing content was kept. Proposed meta changes for kelukisMeta in part-d.ts: altNames could add 'Kellukis, Kelu Diewos / Kelių dievas' (only 'Kelukis' is there now); references could add 'Dainius Razauskas: Iš baltų mitinio vaizdyno juodraščių: Čiužė, arba Gūžė (Būdas, 2021, Nr. 1 (196), p. 23–29)'. The lv summary misspells Stryjkowski's form as 'Keliu Dziewos'; the page and the other languages have 'Kielu Dziewos'. Some older page items (dievų kauburiai cairns, crossroads libations, white-feather symbol) were not checked in this pass. They were left alone because nothing showed them to be wrong, but they deserve a future fact-check.

- **wrong:** Łasicki records 'Keluki' as the god who presides over roads (qui viis praeest) — The full text of Łasicki's De diis Samagitarum on archive.org has no Keluki and no 'qui viis praeest'. The road god comes from Stryjkowski ('Kelu Diewos'). Kellukis comes from later Prussian-Lithuanian sources.
- **wrong:** Ruhig recorded Čiužė as goddess of smooth winter (sledge) travel — Ruhig gives the form Gūžė. Brodowski gives Čiužė. Razauskas does not connect her to winter or sledges.
- **unverified:** Etymology of Kelukis/Čiužė as kelias + čiuožti — The source links Čiužė to čiužas/čiužus (smooth, easy to go), not to the verb čiuožti in a compound with kelias. Only the čiužas/čiužus link was added.
- **unverified:** Symbols walking stick, wheel, sleigh runner, sand shoe — No source states these. The walking staff already on the page was kept as it was.
- **unverified:** Vėlius analysed a 'travel and crossroads complex' in the agrarian cycle; VLE confirms these as road deities — No VLE article on Kelukis or Čiužė was found, and the Vėlius claim could not be checked.
- **disputed:** Razauskas: Čiužė's status as a personified goddess is doubtful because folklore does not show her — This scholarly caveat is reported here only, as house rules require (no doubt or absence statements on the page).

### deity:kempe (nothing-new)

No dossier claim could be verified, so the page was not edited. WARNING for review: the existing page treats 'Kempė' as a woodland numen based on the Lithuanian noun kempė ('bracket/tinder fungus'). Its Section 6 cites Būga, Kregždys, Vėlius and VLE for this, and its Sections 2–5 describe tinder gathering, offerings and fungus 'visuals'. None of these attributions could be confirmed: VLE 'Pintis' has no 'Kempiniečiai' and no mythology, and Łasicki has no Kempe. Sections 2–5 describe a common noun's material culture as if it were a cult. No source found in this run attests a Baltic mythological being named Kempė. Recommend a human decide whether to delete the kempe entry (kempeMeta in src/content/deities/meta/part-d.ts, its 'samogitian-woodlands' location, and the three MDX files) or at least strip the unverified Section 6 attributions. This agent did not delete anything because the brief says to keep existing page content unless shown wrong, and the fungus-lexeme framing itself was not shown wrong.

- **wrong:** Jan Łasicki (De Diis Samagitarum, 1582/1615) records Kempe as a Samogitian deity of beetles/cockchafers ('pro scarabaeis') — The archive.org text of Łasicki, De Diis Samagitarum libellus (1866 edition), has no 'Kemp-' and no 'scarab-'. Neither does Mierzyński's 1870 Łasicki edition. The dossier invented the attribution.
- **unverified:** Kempė is a minor Lithuanian spirit/deity of beetles that protects crops from insect damage — A search of VLE, Lituanistika and academic sources found no mythological being called Kempė.
- **wrong:** VLE mentions Kempė as a specialised minor deity of 16th-century historiography — VLE has no such entry. VLE 'Pintis' (the tinder fungus) does not mention kempė or any mythology.
- **unverified:** Vėlius (BRMŠ vol. 2) analysed Kempė's role in the agricultural cycle — Not confirmed.
- **unverified:** Etymology from kemps (clump/tussock) or kempti (to harden) — No source found.

### deity:kirnis (merged)

Added a '### ✅ Confirmed (on page)' sub-heading in Section 6 with the new citations; existing citations kept below. Mierzyński (1870) also proposes kirnis = 'cherry stone' as an etymology, which conflicts with the kirna ('marshy thicket') etymology on the page - not added (disputed). Existing Section 2/5 Latvian parallels (Krūmu māte, Dārza māte, ziedojumi) were not re-verified in this pass.

- **wrong:** Łasicki calls Kirnis 'deus cerasorum' / 'qui cerasos tuebatur' — Actual Latin is 'Kirnis caerasos arcis alicuius secundum lacum sitae curat' (already quoted correctly on the page); the dossier phrases are invented.
- **unverified:** Alternative form 'Kirsnis' — Not found in Łasicki text, Mierzyński or Jaskevičius.
- **unverified:** Vėlius 1996 noted 'unique personification of cherry trees' — Could not open the passage; vague paraphrase.
- **unverified:** Symbols cherry blossom, red fruit, cherry wood, basket, bee — Generic, no source states them.

### deity:kizmas (nothing-new)

No reliable source for the theonym Kizmas was found (Łasicki Latin text, Mierzyński, VLE, Lithuanian god lists, Jaskevičius' study of Łasicki's Samogitian gods, web search). Page not edited. Reviewer attention recommended: the existing page has no source for Kizmas himself; its Section 3 visuals (amber eyes, sheepskin vest, axe and wedge), Section 5 rites (bread on woodpile, twelve birch logs at the solstice) and the cooperation with Gabija/Uguns māte carry no sources and look invented. Section 6 has no '✅ Confirmed (on page)' heading. Consider whether the entry should remain on the site.

- **wrong:** Kizmas is recorded in Jan Łasicki's 16th-century list — Not in the full Latin text of Łasicki's De diis Samagitarum (archive.org djvu text, 1868 Mannhardt ed.) nor in Mierzyński's 1870 edition.
- **wrong:** Łasicki: Kizmas 'qui arborum ramenta, et strues lignorum ... tuebatur' (guards woodpiles and tree fragments for winter heating) — The Latin quotation does not occur in Łasicki; invented by the dossier.
- **unverified:** VLE mentions Kizmas among minor deities of 16th-century historiography — vle.lt/straipsnis/kizmas/ is 404; no VLE hit.
- **unverified:** Vėlius analysed Kizmas in the household cycle — No source text found.
- **unverified:** Period 16th century; symbol winter branch; function protection of firewood; etymology from 'kizti' or 'kizmas' (mixture) — Generic metadata without source; the verb 'kizti' could not be confirmed either.

### deity:kovas (merged)

Sections 2-5 (appearance, hillforts, weapon/horse rites, rook omens) look invented; lt.wikipedia says Kovas rests on Narbutt's reconstruction, authenticity uncertain (sign: horse or black rooster). Recommend audit. Remaining Section 6 links/Ctrl+F briefs (archive/VLE/Buga) are unverified. Section 1 etymology narrative not re-checked. Meta summary in all languages still says Lasicki's Chaurirari - change to Stryjkowski.

- **wrong:** Lasicki records Kovas as deus belli and Kaurirari as a military spirit — Neither is in Lasicki's Latin text.
- **unverified:** VLE confirms Kovas as war god linked to month and rook — No such VLE entry found.
- **unverified:** Velius 1996 analysed Kov- root and warrior tier — Not checked/found.
- **unverified:** Symbols sword, spear, red shield; function protection in warfare as new data; Latvian 'aspect of Perkons' — Dossier only.

### deity:krumine (merged)

Fixed: removed the wrong claim that Łasicki recorded Krūminė (Section 1 bullet and the Łasicki Section 6 entry) in all three languages. Proposed meta change: drop any Łasicki reference from krumineMeta.references if present and add 'Visuotinė lietuvių enciklopedija: Krūminė (https://www.vle.lt/straipsnis/krumine/)'. The alternative form 'Kruminie Pradziamuarpu' in the page intro was left as is but its origin is unverified.

- **wrong:** Łasicki records 'Kruminie Pradžiamuarpu' as caring for all shrubs, thickets and meadows ('qui omnes feticos, arbusta, dumos et pratia curebat') — Not in the Latin text of De diis Samagitarum; the Mannhardt edition index lists Kruminie only in the editor's commentary on Stryjkowski (p. 106), and VLE names Stryjkowski as the source. The fake Latin is invented.
- **wrong:** Page statement that Łasicki recorded Krūminė (Section 1) and the Łasicki citation in Section 6 — Removed from en/lt/lv pages for the same reason.
- **disputed:** S. Stanevičius denied that such a deity existed — Stated in VLE; it is a negative/historiographic dispute so kept off the page.
- **unverified:** Vėlius: Krūminė as 'mediator of early growth'; VLE: 'initial harvest phase' — VLE does not say this; Vėlius passage not opened.
- **unverified:** Symbols scrubland, meadow flower; function thickets/initial harvest; etymology from 'pradžia' — Generic/no source; the shrub/meadow function contradicts the grain-deity record.

### deity:kurbads (merged)

Restructured from 3 sections into the full 6-section people format in en/lt/lv. Kept the Zarins etching (1908-1911) and the existing reference list (LNE Kurbads link is only the site root - the article could not be located on enciklopedija.lv; orchestrator may want to replace it with the Satori text URL in kurbadsMeta.references). Removed the claim that Smits took the tale into his edition (not checked). Proposed meta: references add 'Satori: Keves dels Kurbads (https://satori.lv/article/keves-dels-kurbads)'; region Zemgale (Dzukste, Pienava).

- **wrong:** Existing page: grew to adulthood in nine days — Tale text: strength grows in his 5th, 6th and 7th years. Corrected.
- **wrong:** Existing page: heavy iron club; multi-headed devils and dragons — Tale gives a club (vale) and sword, no iron; enemies are multi-headed giants and devils, no dragons. Corrected.
- **wrong:** Fathered by a wind/spirit on a horse, or only suckled by a mare — Tale: born of the mare after she ate the fish's scales and fins.
- **wrong:** Descends to rescue imprisoned kings — He rescues the ruler's three daughters.
- **unverified:** Baltic/Finno-Ugric equivalent of IE 'divine son of a horse' archetype; parallels to LT giants and Slavic bogatyr — No scholarly source opened.
- **unverified:** Name from Latvian kurls 'deaf' or a personal name — No etymological source found; omitted.
- **unverified:** Symbols: horse, giant club, three-headed devil; role 'champion of the people' — Generic dossier metadata; only the sourced club/sword kept.

### deity:kurke (merged)

Page rebuilt to the 6-section structure in en/lt/lv; the 'Regional Variants' block (Curche/Curcho/Kirkis) was dissolved because most of it was unverified or wrong. Proposed meta changes (part-b.ts kurkeMeta): altNames -> 'Kurke, Curche, Curcho, Gurcho, Gorcho' (LT add 'Kurkė'), drop Chyurchas/Kirkis/Kiurchas/Kirhis/Idolum Curche; period 13th century (1249); region Pomesania/Warmia/Natangia (Old Prussia); tribe Prussians; references: Kregzdys 2009 (Studia Mythologica Slavica 12, doi:10.3986/sms.v12i0.1674), VLE 'Christburgo taika', Wikipedia 'Prussian mythology'. Remove any grain/last-sheaf keywords that imply the disputed interpretation as fact.

- **unverified:** Dlugosz (1455) records 'Chyurchas, quem Cererem deam frugum credebant...' / Kirkis mapped to Ceres, with cattle sacrifices after harvest (BRMS I pp. 556, 563) — Not found in any source; Kregzdys' exhaustive survey of all written forms of the theonym lists no Dlugosz attestation. Removed together with the 'Kirkis' variant section; meta altNames 'Chyurchas', 'Kirkis', 'Kiurchas', 'Kirhis' should be dropped.
- **wrong:** Stryjkowski records 'Kircho / Kirkas' — Stryjkowski writes Gurcho (BRMS II 510), per Kregzdys 2009.
- **wrong:** Sudovian Book (Sudauer Buchlein) lists Curche as god of food and drink — en.wikipedia Prussian mythology: Curche is missing from the Constitutiones list and the Sudovian Book list mirrors it; Kregzdys' source survey has no Sudovian Book attestation. Food-and-drink epithet is Grunau's.
- **wrong:** Etymology from *kurk-/kurkti 'to swell, form grain buds, sprout'; Kregzdys derives it from *k'er-/*kerp- 'to harvest' and kurklys 'mole cricket' — Kregzdys 2009 derives it from *Kurkas 'lord of horned cattle' < *kurvas 'bull'; the swell/sprout etymology has no source.
- **disputed:** Kurke as last-sheaf grain spirit; effigy woven from the last sheaf and crowned with a harvest wreath; kept in the granary over winter; its grain mixed into the first spring sowing; Sambaris banquets with new bread and ale — Last-sheaf reading is a hypothesis (Mannhardt, Dunduliene, Maziulis) explicitly contested by Kregzdys 2009; the granary/sowing/banquet rites had no source at all. Removed.
- **disputed:** Kurke as West-Baltic equivalent of Latvian Jumis / Lithuanian Rugiu boba; functions alongside Pergrubrius, Zemepatis, Pilvytis; harvest rooster — Kregzdys 2009 calls the Curche-Jumis comparison unsuccessful; other relations unsourced. Removed.
- **unverified:** Hartknoch analyses a human-shaped last-sheaf effigy carried through fields; Lucas David documented harvest effigy rites; Grunau notes an autumn feast with new beer and bread — Kregzdys says Hartknoch relied on Grunau; Grunau's text speaks of burning grain, flour, honey, milk and first sheaves, not a beer-and-bread feast.
- **unverified:** Dossier metadata: woven straw figure, sacrificed cock, ram, bread loaf, plowing horn, cow, goose; Kirkis as misreading of Zemyna or Kirnis — No source; dropped.
- **unverified:** Section 6 rows citing archive.org 'brms-vol-1'/'brms-vol-3', epaveldas/lituanistika homepages, vle.lt/straipsnis/curcho and /kurka, Stephen Rowell, Dusburg — Generic or unverifiable links supporting removed claims; removed. VLE Christburgo taika does not name Curche (used only for date/parties).

### deity:kurvaitis (merged)

Dossier added nothing verifiable; the one new fact (Gardunithis) comes from re-reading the Łasicki passage. Existing page content kept. Not verified by me and left as-is (flag for a later fact-check): the Karvaitis < karvė / Prussian curwis etymology and the attributions to Būga, Balsys and Kregždys in Section 1; Sections 2-5 customs (Atgaugai calving feast, salt-and-bread threshold charms, first-grazing water sprinkling), which carry no source; Sections 1-5 name scholars, which the newer house style avoids. Proposed meta: add reference 'Łasicki, De Diis Samagitarum libellus, ed. Mannhardt/Bielenstein (archive.org)'.

- **wrong:** Kurvaitis (Kurvvaiczin) is the deity of foals and colts (pro equulis), guarding them as future warhorses/draft animals — Łasicki's text reads 'Kurvvaiczin Eraiczin agnellorum est deus' - a god of lambs. The horse god in the same passage is a different name ('equorum habetur deus'). Not added; the existing page (lambs/calves) is correct on this point.
- **wrong:** Etymology from *kumelis (foal) — Follows from the invented foal reading; no source.
- **unverified:** Symbols foal, horsehair, guests, grain sack, open hand; 'Minor Guardians' grouping with Sveitiks and Aperušis; function 'social transitions and grain segments' — Dossier generalisations, no source. Sveitiks/Aperušis are not this page's beings.
- **unverified:** VLE mentions these figures as specialised minor deities — No VLE article for Kurvaitis found (vle.lt/straipsnis/kurvaitis returns 404).

### deity:lacplesis (merged)

Restructured into the 6-section people/deity format (previous page had 2-3 non-standard sections). Fixed: mother is a she-bear (not a human woman), Kangars betrayed the secret to the Germans. Kept Pumpurs 1888 and Kursite reference; the LNE link now points to the actual article (skirklis/37565). Epic subtitle written as 'Latvju tautas varoņdziesma' (old page had 'Latvju tautas eposs'). Proposed meta changes: references add 'B. Kalnacs: Lacplesis, eposs, Nacionala enciklopedija (https://enciklopedija.lv/skirklis/37565)', 'Pumpurs: Bearslayer, tr. A. Cropley (Project Gutenberg #17445)', 'VLE: Lacplesio ordinas'; period '1888 (literary epic on folk motifs)'; altNames could include 'Bearslayer', LT 'Lačplėsis'.

- **wrong:** Lacplesis born of a human mother and a bear (existing page, all three languages) — In the epic his mother is a she-bear and he was nursed by her; corrected on page.
- **wrong:** Kangars betrayed the secret to the Black Knight (existing EN page) — Kangars reveals it to the Germans (Dietrich/bishop); reworded.
- **wrong:** Koknesis is fated to fall in battle before the final confrontation (dying-companion archetype) — In the epic Koknesis survives and marries Spidala at Burtnieki castle.
- **unverified:** Koknesis named after Koknese castle / folk memory of a 'Kokenhusen' noble who submitted to the Order — Plausible name link but not confirmed in an opened source; Kokenhusen is the German name of Koknese, not a person. Left out.
- **unverified:** Burtnieks keeper of a community of sages (burtnieki) / historical pre-literate priestly class analogous to Lithuanian vaidilos; runic staff, silver hair, library of songs — No source; only the dictionary meaning of 'burtnieks' was added.
- **unverified:** Lacplesis is champion of Dievs, Laima and Perkunas specifically — Encyclopedia says only 'chosen by the gods'; that wording used.
- **unverified:** Black Knight symbols: iron armor, black banner, cross-shield — Not confirmed; dropped.
- **unverified:** Lacplesa mate as a human woman who lived among bears; animal-mother archetype parallel to Romulus and Remus — Epic says she-bear; comparative archetype reading not sourced.
- **unverified:** Lacplesis symbols: giant boulder, oak-staff — Not confirmed; dropped.

### deity:laima (merged)

Also fixed LV typo 'dļa' -> 'daļa'. Most dossier content was already on the page. The pre-existing 'Laimė (Abstract)' subsection (Greimas distinction, moral-sensitivity bullets) was kept as found; I did not re-verify it. No meta change proposed.

- **wrong:** Łasicki records Laima as a goddess of fortune important in domestic cults — Laima is not in Łasicki's text (checked Mannhardt ed. full text); the first Lithuanian mention is Martini's 1666 'Laimella' poem in Klein's hymnbook (VLE, and Mannhardt ed. commentary).
- **unverified:** Dēkla is 'the plan-maker' and Kārta 'the thread-measurer' — Triad itself already on page; these role glosses not confirmed.
- **unverified:** Symbol: Axe (fate); Symbol: Thread/Loom as generic symbols; Tribe: Prussians; Period: Proto-Baltic origin — No source; dropped.
- **unverified:** Folk tales of a person whose Laimė was stolen by a rival — Not found in an opened source.
- **unverified:** Laimė depicted as a bright maiden or golden bird — Not found.

### deity:lauksargis (merged)

Rewrote all three files keeping only verified material; fixed Mažvydas quotation to original spelling and corrected the attribution of Laucosargus (Mažvydas) vs Laukpatis (Łasicki). Proposed meta changes: altNames add 'Laukosargas, Laukpatis' (LT 'Laukosargas, Laukpatis'); tribe -> 'Lithuanians, Samogitians' (drop Latvians, Old Prussians); regionDetails -> 'Lithuania, Samogitia'; summary -> 'Lithuanian guardian(s) of the grain fields, Mažvydas's laukosargai (1547), worshipped for the grain crop; identified with Łasicki's Laukpatis, prayed to before ploughing and sowing' (drop 'agricultural boundaries'); references -> Mažvydas 1547; Łasicki ed. Mannhardt 1868 (archive.org); Ford, Lituanus 18:2 (1972); Jaskevičius, Liaudies kultūra 2010 no. 5. Remove symbols/keywords about boundary stones unless otherwise sourced.

- **wrong:** Łasicki records 'Laukosargus' and Lauksargis as 'custos', Laukpatis 'pro agris' (page, dossier field_lords) — Łasicki has only 'Laukpatimo ituri aratum vel satum supplicant'; Laucosargus is Mažvydas's form. No 'pro agris'/'custos'. Corrected.
- **unverified:** Praetorius (Deliciae Prussicae) documents Lauksargiai with food left at boundary stones — Not found in any opened source. Removed.
- **unverified:** Boundary (rubežiai) and boundary-stone guardian; protection from hail, storms, theft of sheaves; relations to Jumis, Dimstipatis — No source links these to Lauksargis. Removed.
- **unverified:** Latvian equivalents Lauka sargs / Lauku māte / Tīruma māte; Prussian Lauksargis/Laukpatis; Barons dainas to Lauku māte — Equivalence not confirmed in opened sources; Prussian forms unattested. Removed.
- **unverified:** Visual description (tall sun-tanned man, straw-blond hair, straw hat, linen smock, bast shoes, boundary staff, sickle, plowshare, rye sheaf); symbols woven sheaf, plough, wheat stalk, walking stick; animals field cricket, lark — Invented; removed.
- **unverified:** Rites: first-furrow bread/salt/egg offering, boundary circumambulation with beer, last-sheaf tribute, Midsummer birch/rowan charms; bread and butter offerings before sowing — Only prayers before ploughing/sowing, vows and gifts are attested. Removed.
- **unverified:** Dundulienė, Žemdirbystė Lietuvoje (1963) and VLE article 'Lauksargis' — VLE URL returns 404; Dundulienė not opened. Dropped from Section 6.

### deity:laumes (merged)

Only the dossier lines 8-11 of creatures_lt_1.md were routed here and they added nothing verifiable; the page was instead corrected (Lasicki, Einhorn, etymology, feet/fingers) and supplemented from VLE. Scholar-name sentence (Velius, Biezais studies) removed from Section 1 per house rules; Velius and Laime remain cited in Section 6. Not re-verified and left as is: Thursday spinning taboo, iron/rowan/salt under the cradle, offerings of yarn/bread at stones, Perkunas pursuing laumes, Laumagarbis toponym, fairy rings - these remain from earlier content and should be checked in a later pass. Proposed meta: drop Lasicki 1582 as earliest mention if meta period cites it; period could read '17th-18th c. (Praetorius, Brodowski, Mielcke)'; add reference VLE 'laume' (https://www.vle.lt/straipsnis/laume/).

- **wrong:** Lasicki (1582) records Lauma as presiding over childbirth ('Lauma praesidet obstetricibus') (on page) — Lasicki's De diis Samagitarum (Mannhardt ed., archive.org full text) has Laimele/Laimella, not Lauma; no 'obstetricibus' phrase. Removed; birth-goddess role now attributed to Brodowski per VLE.
- **unverified:** Paul Einhorn, Historia Lettica (1649), documents postpartum offerings to Lauma (on LV page) — No source found; Einhorn is usually cited for Laima. Removed.
- **unverified:** Etymology from Proto-Baltic *lauma < PIE *leu-/*lu- 'to bend, loosen', related to Lith. lameti (on page) — No etymological source found; removed. The vague link to *laim- (Laima) was also dropped from Section 1.
- **unverified:** Praetorius described laumes spinning, weaving and washing at night — VLE attributes to Praetorius only the water-deity classification and the flat limbs; attribution removed (the spinning/washing functions themselves remain in Section 2).
- **wrong:** 'Avian feet or webbed fingers' (on page) — Replaced with what VLE gives: hen's or mare's body; Nadruvian flat hands, feet and fingers.
- **unverified:** Dossier: Laume is 'one of the most archaic and complex entities'; key motif 'spinning the thread of life' — Generic/evaluative; spinning the thread of fate belongs to Laima in the sources checked. Not added. Washing at night is already on the page.
- **disputed:** Laume as thunder god's wife cast down for infidelity, later married to the devil (Ivanov, Toporov, Laurinkiene) — VLE presents it as a scholarly reconstruction that other folklorists reject; not placed on page.

### deity:lazdona (merged)

Fixes: 'Lasdona nucum' -> 'Lasdona auellanarum' (Łasicki); removed dead VLE 'Lazdona' citation (404). Proposed meta change: remove 'VLE: Lazdona' from lazdonaMeta.references if present; add altName 'Lazduona' and the Jaskevičius 2010 reference. The page's existing etymology bullet (-ona theonymic suffix) and hazel-lightning/viper/dowsing lore were not re-verified; Jaskevičius instead explains the name from the river name - maintainers may want to review the suffix claim.

- **wrong:** Łasicki 'cerasos tuebatur' for Lasdona / confusion with Kirnis — Łasicki's Latin for Lasdona is 'auellanarum'; the cherry phrase belongs to Kirnis.
- **wrong:** Page/dossier Latin 'Lasdona nucum' — Not Łasicki's wording; corrected to 'Lasdona auellanarum' in all three languages (Section 1 and the Ctrl+F hint in Section 6).
- **wrong:** VLE describes Lazdona as the personified spirit of the hazel grove — vle.lt/straipsnis/lazdona/ returns 404; no VLE article found. The dead VLE citation was removed from Section 6 in en/lt/lv.
- **unverified:** Barons catalogued dainas to Lazdu māte and the ritual significance of hazelnuts — Not checked against dainuskapis.lv in this pass (existing page bullet left as is).
- **unverified:** Period 'Medieval to 17th-century folklore'; squirrel as associated animal; protection against lightning and snakes as Lazdona's function — No reliable source ties these to Lazdona; generic hazel lore.

### deity:lietus-mate (nothing-new)

Existing page is a one-section essay with no references and unsupported narrative (rain-asking processions by women, weeping/vessel imagery, contrast with Perkons); not 6-section. Lietus mate herself was not confirmed in any scholarly source opened. Needs a separate audit/rewrite or removal.

- **unverified:** Miglas mate, Mother of Mist/Fog, mistress of fog — Only seen via English Wikipedia (citing West 2007 p.141 and Doniger); could not open those works or a Latvian scholarly source. enciklopedija.lv, folklore.ee (Kokare), encyclopedia.com, tezaurs do not name her.
- **unverified:** Fog blurs living/dead boundary; travellers avoid her path — Dossier only.
- **unverified:** Salna mate / Bangu mate lines — Routed to their own pages (not in this batch).

### deity:lietuvonis (merged)

Existing page contained a wrong Lasicki attestation and an unsourced Pliuktis variant; both removed. Proposed meta changes (not applied): altNames -> 'Lituwanis, Lytuvonis, Lituans' (drop Pliuktis, Plusczius, Pliukstis, Plukstis); summary should cite Stryjkowski 1582 only (not Lasicki); regionDetails/tribe 'Lithuanians, Samogitians' per Stryjkowski's list; period: 16th c. (1582); references: Stryjkowski Kronika 1582, Balsys 2005 (Senoves baltu kultura 7), Mannhardt 1868 ed. of Lasicki; remove the locations entries tying Lietuvonis to 'kernave-warrior-boundary' and the drought-prayer significance texts (unsourced).

- **wrong:** Lietuvonis is Dlugosz's Lithuanian equivalent of Mars / war god and national protector (Annales 1455) — Stryjkowski's list compares Chaurirari (horse god) with Mars; Lituwanis is the rain god. No Dlugosz attestation found.
- **unverified:** Dlugosz recorded Kirkis (Ceres) and Pizius (Priapus) alongside Lituanem (Mars) — Not found; dossier 'Roman-mapped gods' block not added.
- **wrong:** Lasicki recorded 'Lituwanis, qui pluvias dat' (existing page) / Plusczius 'qui pluviam regit' (dossier) — Neither form occurs in Lasicki's text (Mannhardt 1868 ed., archive.org); Lituwanis comes from Stryjkowski. Removed from page.
- **unverified:** Pliuktis/Pliukstis/Plusczius is a variant of Lietuvonis, derived from pliuksti/pliuptelti; patron of flax and spring barley — No reliable source found for a deity Pliuktis; not in Lasicki or Stryjkowski texts. Variant section removed.
- **unverified:** PIE *leyH- root and agentive suffix -uonis; Proto-Baltic *lei-tu- — Only the derivation from lietus (Poska) is sourced; detailed morphology removed.
- **unverified:** Latvian dainas LD 28356-0, LD 33170-0, 'auguma lietus', 'lietus sauksana' correspond to Lietuvonis; Lietus mate parallel — Not checked against any source linking them to Lietuvonis; removed.
- **unverified:** Visual imagery: mist garments, clay pitcher/sieve, rye shoots; habitats alkakalniai, springs, field borders before solstice — Invented imagery; removed.
- **unverified:** Rites: water on cup-marked stones; dousing the first ploughman — Not linked to Lietuvonis in sources found; replaced with Balsys's sourced rain-summoning customs.
- **unverified:** Stryjkowski describes drought offerings at field boundaries to secure rain without thunderbolts — Not in Stryjkowski's list text.
- **unverified:** Lietuvonis may be a 16th-c. euphemism for Perkunas — Only lt.wikipedia (citing Mitologijos enciklopedija 1999, not opened). Not added.

### deity:lygyna (merged)

Page rewritten around Ligiczus. META MUST CHANGE (part-c.ts): name/epithet/summary/keywords describe a fabricated weed goddess; rename to Lygycius (male god of concord), drop altNames Lyginyte/Lyginitem and the location 'samogitia-grain-field-altar'; references: Lasicki (Mannhardt ed.), Jaskevicius 2010. Possibly overlaps derintojas.

- **wrong:** Lasicki records Lyginitem invoked pro lolio; goddess of weeds/cockle and field purification (old page, meta, dossier) — Full OCR text of the Mannhardt edition has no Lyginitem, Lyginite or lolio; Jaskevicius' treatment of the list has only Ligiczus. Removed entirely, with invented visuals, rites and places.
- **unverified:** VLE confirms Lygyna; Velius 1996 analysis — No such entry found.
- **disputed:** Jaskevicius argues Ligiczus was never a real deity — Scholarly doubt, kept off page.

### deity:linksmine (merged)

No reliable source for Linksminė was found at all (not in Łasicki, VLE, LT/EN Wikipedia lists; only GodChecker). Removed the demonstrably wrong Łasicki/Brückner attribution and the Section 6 citations built on it (Ctrl+F 'Lymschnis'). Sections 2-5 (feasts, toasts, kanklės, flower crown, etc.) are unsourced embellishment left untouched per 'keep unless wrong', but the page now has only one generic citation (LLTI homepage). Strongly recommend reviewing whether this page should remain, and removing any Łasicki/Brückner/'Lymschnis' references and altNames from linksmineMeta (part-c.ts) - period '16th c.' in meta is likely unsupported.

- **wrong:** Łasicki records Linksminė / 'Lymschnis' as a deity of joy ('pro gaudio') — Searched the full Latin text and name index of De diis Samagitarum (Mannhardt ed., archive.org) and Mierzyński 1870: no Lymschnis/Linksmine, no 'gaudio'. The claim was on the page in all three languages and has been removed (intro parenthetical, Section 1 bullets, Section 6 citations).
- **wrong:** Brückner (Starożytna Litwa, 1904) confirmed Lymschnis as authentic — Depends on the non-existent Łasicki entry; removed from page.
- **unverified:** Vėlius, Ališauskas and Beresnevičius examine Linksminė as a social genius loci — No passage found; Ališauskas's book is about Łasicki, where the name is absent. Bullet removed together with the Łasicki-based bullets.
- **unverified:** Vėlius 1996 analyzed minor domestic spirits incl. Linksminė — Not found.
- **unverified:** Symbols smile, open arms, sunrays, cup, kanklės; household-joy function — Generic; no reliable source. Only GodChecker (not acceptable) mentions Linksminė.

### deity:lizdeika (merged)

Rewrote all three files into the full 6-section people structure (previously only 2-3 short sections; LV lacked VLE ref). Corrected the existing claims about finder (Vytenis per Stryjkowski), the hill (Kreivasis, not Tauras) and removed the 1323 founding date. Proposed meta changes (lizdeikaMeta, not edited): period '16th-century legend (set in the reign of Gediminas, 1316-1341)'; region Vilnius (Aukstaitija); references add VLE Lizdeika and ldkistorija ?p=8436; drop any 'krivis' epithet if present unless sourced.

- **wrong:** Found by hunters of Grand Duke Narimundas (or Skirmantas) — VLE (Stryjkowski) names Vytenis as finder; Narimantas/Skirmantas not supported.
- **unverified:** The eagle as Perkunas's bird made Lizdeika a conduit of the sky-god's will — Interpretive dossier claim, no source.
- **unverified:** Titles vaidila / krivaitis / 'Krivis' — Sources say 'high priest of the pagans' / zynys; krivis title not confirmed in sources opened. Removed 'Krivis' from page.
- **unverified:** Symbols: oracle staff, sacred fire — No source.
- **wrong:** VLE notes eagle-nest motif as Eurasian marker of divine election — VLE Lizdeika article says nothing of the sort; the Siberian comparison is Beresnevicius via ldkistorija.
- **wrong:** Existing page: Bychowiec says he was found by Vytenis or Gediminas; dream on Tauras Hill; Vilnius founded 1323 — Finder (Vytenis) is Stryjkowski's detail; chronicle hill is Kreivasis (Plikasis), not Tauras; 1323 is the first written mention of Vilnius, not part of the legend (could not open a source for it) - corrected/removed.
- **unverified:** Name means 'one from the nest' (lizdas) — Plausible but no source opened stating the etymology; left off page.

### deity:lopu-mate (nothing-new)

Page already covers the verified content; no MDX change. Smits regards the general animal deity recorded by Einhorn as doubtful, possibly a byname of Mara as cow-keeper.

- **unverified:** Function: protecting the health and fertility of the herd — Generic; the page already states she is patroness of livestock. No source states health and fertility for Lopu mate.
- **unverified:** Offerings to her at Jurgi or Mikeli to bring herds through winter — No source found. Smits discusses Lopu mate without such a rite.
- **unverified:** Symbols: barn key, woven hay, capercaillie — No source.

### deity:majas-mate (nothing-new)

No page edits were made. Concerns for a later fact-check: (1) No reliable source opened here confirms Mājas māte as a distinct named Latvian deity. Reference summaries list mājas gars / mājas kungs (male) as the house spirit, plus place 'mothers' such as Pirts māte and Rijas māte. Several existing page claims (gender division with Mājas kungs; white headcloth, shawl and keys as her attire; Einhorn recording rituals 'in honour of Mājas kungs' led by the mistress) look like they come from the dossier and should be re-verified against Šmits, Biezais or Kursīte (1999). (2) The Section 6 link https://valoda.ailab.lv/folklora/pasakas/lasit/smits/latvmit/ returns HTTP 404. (3) Several Section 6 links point to general articles (enciklopedija.lv 'Latviešu mitoloģija', epaveldas.lt homepage) and not to the cited works.

- **unverified:** While the House Lord (Mājas kungs) presided over external prosperity (fields, barns), Mājas māte governed internal harmony, children's health and household crafts — No reliable source opened in this pass describes such a division. Searches (enciklopedija.lv, Kursīte's 'Mātes latviešu mītiskajā pasaulē' (bibliographic record only), Šmits) found no Mājas māte entry. Available summaries describe the house spirit (mājas gars / mājas kungs) as male. The page already says the same thing in Section 2 ('Complementary Gender Division of Cult'), so the page is not changed, but this claim should be re-checked.
- **unverified:** Symbols: threshold, key, loom — No source states these as her symbols. Keys and threshold are already on the page from an earlier pass; loom was not added.

### deity:mara (merged)

Rewrote all three files into the standard 6-section order (old pages used non-standard sections 3 'rites', 4 'dainas', 5 'geography'; LV was a stub). Removed several invented claims (see rejected). Proposed meta changes (maraMeta, not edited): references add Kursite 'Mara (and Great Mothers)', Encyclopedia of Religion 2005, and Kencis 'Latviesu mitologija' (Nacionala enciklopedija); region Latvia (especially Kurzeme in folk songs; merged with Mary in Latgale); drop any etymology '*mar- earth/moisture' in meta; relatedFestivals could include maras-diena if the type supports it.

- **wrong:** Etymology from Baltic *mar-/*mar-e 'earth, moisture, waters' (existing page) — Kursite gives a possible IE root for 'mother'; the 'earth/moisture' root is unsupported. Replaced.
- **unverified:** Ancient Earth Mother (Zemyna/Laima) syncretised with Mary to form Mara (existing page) — Not in sources; replaced by the documented scholarly positions.
- **unverified:** 'Dievs gave the soul, Mara gave the body' / daina 'Dievs iedeva dveselite, Mara dos augumiņu' (existing page) — Could not find the daina in any source opened. Removed.
- **unverified:** Mara invoked over 6,000 times in the dainas; daina 'Mila Mara govis gana, Zida svarki muguraa...' (existing page) — Figure and quoted daina not found; likely invented. Removed.
- **unverified:** Mara's cross cut onto bread dough before baking; first spring milk and butter offered at stones/springs (existing page) — Not found in sources opened; Kursite lists hens, sheep, wool on lindens. Removed.
- **unverified:** Manifests as a gentle breeze (existing page) — Kursite lists woman in white, cow, toad, snake only. Removed.
- **unverified:** Mother of all Mates; sovereign of birth and death; gives body at birth and takes it at death — Dossier claim; not supported in the sources opened.
- **unverified:** Symbols: coiled snake, golden beetle; animals: black beetle — Beetle form not in sources (toad and snake are). Dropped.
- **wrong:** Biezais researched the 'Sky Family' with Mara as partner of Dievs — Biezais' relevant work is Die Hauptgoettinnen der alten Letten (1955), on main goddesses; Mara is not presented as Dievs' partner.
- **disputed:** Mara's sacred stones and springs as core pilgrimage sites (existing page) — Aglona is a Catholic Marian pilgrimage site; page now states it only as continuing the merged Mara/Mary veneration in Latgale.

### deity:markopoles (merged)

META MUST CHANGE (part-e.ts): summary/epithet/keywords/references cite Praetorius 1690 and field stones; replace with Sudovian Book c.1520-30, servants of Puskaitis; references VLE puskaitis-1 and Kregzdys 2020.

- **unverified:** Praetorius 1690: noble wights under field stones, milk offerings from herders, boundary protectors (old page and meta) — No source found. Removed.
- **unverified:** Name linked to marka 'field/limit'; field counterparts of kaukai; ensure crops grow; symbols furrow and field-stone — Dossier only.
- **disputed:** Name = EHG mar 'dwarf' + Pockols; pseudo-theonym, not indigenous — Kregzdys' interpretation; kept off page.

### deity:maro-deive (merged)

Existing page content kept. Note: existing Section 6 links for 'raudona skepeta' / 'paleistomis kasomis' point to a malformed zurnalai.vu.lt URL path (/tautosakos-darbai/article/view/28871); the working URL is /td/article/view/28871 (the article does contain 'paleistomis' kasomis wording). Latvian name 'Mera mate' on the page could not be confirmed in a Latvian source; worth review. Proposed meta reference: Skujyte-Razmiene 2016, Tautosakos darbai 52.

- **unverified:** Communities barred doors and prayed to Perkunas or Zemyna for protection — No source; the 2016 study finds divine-wrath framing weak in Lithuanian plague lore.
- **wrong:** Diedewaythe = 'Grandmother-Goddess', invoked in West Prussia, recorded by Praetorius (17th c.) — Page already has the correct 1571/1576 Labiau record (Dide dievaite 'great goddess'); the Praetorius attribution and gloss are not supported.
- **unverified:** Legends of people outsmarting the goddess by hiding in chimneys or wells — Not found in the 2016 plague-lore study.
- **unverified:** Symbols bell (death knell), red scythe; animals crow, bat; 'testing community resilience' — Dossier only.
- **unverified:** Tribe: all Baltic tribes — Too generic; meta unchanged.
- **unverified:** Latvian Mera mate travels at night, dainas ask her to pass the house, digging/fire rites — Search found no Latvian scholarly source for Mera mate specifics.

### deity:martins (merged)

Festival customs in Section 5 shortened to two sentences linking /festivals/martindiena, as instructed. Replaced the Section 6 citation enciklopedija.lv/skirklis/95646 (does not open a Martini article per martindiena agent) with Rancane's Martini article (304329) under a Confirmed heading. Remaining unverified existing items worth review: 'Settlement of accounts' bullet (Section 2), rooster with 'nine combs' (Section 3), noble rider on white/bay stallion and winter garments (Section 3), VLE link to bare vle.lt. Proposed meta change: references add Rancane, A. 'Martini', Nacionala enciklopedija, https://enciklopedija.lv/skirklis/304329; drop 95646. Festival page lacks nothing verified from this deity page.

- **unverified:** Black or red rooster sacrificed on the festival eve; blood smeared on manger beams and cribs (existing page) — Removed while shortening Section 5 to a festival link; Rancane gives rooster/hen, oats, left hind leg, doorposts only.
- **unverified:** Martinberni dressed as bears, cranes, goats and wolves (EN/LT) / bears, cranes, goats and death (LV) (existing page) — Removed with Section 5 shortening; festival page has sourced masker descriptions.
- **disputed:** Festive meal of roasted rooster or goose, kvass, blood puddings (existing page) — Rancane: boiled rooster/hen, pork, beef; goose custom is Western European via St Martin cult. Removed with Section 5 shortening.
- **wrong:** Location id 'kurzeme-martins-festival-site' in Section 4 — Not an existing location; removed the stray code id.
- **unverified:** Barons catalogued numerous dainas to Martins (dossier source line) — Plausible but specific LD numbers on page (30215, 30216) not checked; left as is.
- **unverified:** Smits analyses the horse-cult role of Martins and its development from older archetypes (1926) — Could not open Smits.
- **unverified:** Legends where Martins protects horses during a night wolf attack — Not found.
- **unverified:** Function: settling annual accounts / farmhands' contracts — Not in Rancane or LSM (also flagged by the martindiena agent). Existing Section 2 bullet left in place but should be reviewed/removed.
- **unverified:** Period: Medieval to present folklore — Generic; Rancane dates written sources from the late 17th to 19th c.

### deity:medine (merged)

VLE: Medeina confirms the existing chronicle facts (Ipatiev chronicle / Mindaugas, Długosz = Diana, Łasicki Modeina, Daukša medeinas, possible identity with Žvorūnė). Flag for review, not changed: the Medziojna variant section says the Malalas insertion 'glossed Zveruna with classical Roman Diana', which contradicts Section 1/2 (Malalas glosses Žvorūna as 'kalė', bitch; Diana is Długosz's comparison) — I could not open the Malalas text to confirm either way. VLE: Žvorūnė also says Žvorūnė appears in the Ipatiev chronicle, so the variant section's Hypatian Medeina+Žvorūna line was left. Proposed meta: add reference 'VLE: Žvorūnė (https://www.vle.lt/straipsnis/zvorune/)'. Page is long and in parts duplicated (variant sections repeat Section 1–2 material) — candidate for later consolidation.

- **wrong:** Łasicki records Medziojna as a hunting deity 'qui venationem rexit' — Łasicki's text has only 'Medeina/Modeina et Ragaina sylvestres sunt dii'; Medziojna is Narbutt's 19th-c. form (page already says so)
- **unverified:** Medeina often depicted as a beautiful woman riding a wolf — Wolf companion / she-wolf form is already on the page; riding a wolf not confirmed
- **unverified:** Symbols birch, forest glade, bow and arrow, spear, footsteps, hunting dog; Meža māte symbols oak branch, green cloak, fir cone, pine sap; animals fox, cuckoo — No reliable source opened states these; dropped
- **unverified:** Vėlius analysed Medeina as personification of the forest edge — Not confirmed
- **unverified:** Barons catalogued hundreds of dainas with Meža māte as central figure — Dainas already cited on page; 'hundreds' not checked

### deity:meness-mate (nothing-new)

No MDX created despite writesFirstBody: nothing verifiable. Existing meta (menessMate2Meta: Latgale lake cult, offerings under full moon, enciklopedija.lv/skirklis/Mēness māte URL, Biezais claim) looks fabricated; recommend removing the entry.

- **unverified:** Mēness māte governs lunar phases and guides night travellers; silver crescent symbol — No reliable source opened names a Mēness māte (checked LNE, Kursīte 2013, Kokare, Vīķe-Freiberga solar study, Mahte list, several searches; dainuskapis.lv refused access). Moon (Mēness) is male.
- **unverified:** Saules māte distinct from Saule, sends and welcomes her — Belongs to saules-mate; no source.

### deity:menulis (merged)

The old page used non-standard headings, had a 5-section layout with no Section 6, and quoted song texts that may be invented. It was rewritten as a 6-section page in all three languages. Removed from the page: silver armour, steed and sword; the new-moon incantation and coin-shaking; the farm-task calendar; the star-counting daina; crescent iron crosses. Old Prussian 'Menig' and the IE cognates (Latin mensis, Greek mēn, Sanskrit māsa) were already on the page and were kept, but they have no Section 6 citation. The Elbing Vocabulary PDF at sitti.vdu.lt returned 404, so 'Menig' (EV 8) could not be checked in an opened scholarly source; German Wiktionary agrees. Proposed meta changes (menulisMeta, deities/meta/part-a.ts): summary and epithet should drop 'silver armor' and 'counting stars, guiding travelers'; suggested summary: 'The masculine Baltic Moon, husband of the Sun and father of the stars, whose love for the morning star Aušrinė is punished by Perkūnas or the Sun – the myth behind the lunar phases.' Keywords: drop 'silver armor' and 'star counter'. The materialLegacy items 'Silver Shard Pendant' (worn by night travellers and sailors) and 'Star-Counter Woven Belt' are unsourced and look invented, so remove them. altNames: add 'Mėnesis' (LT). References -> Laurinkienė 2018 (https://www.lituanistika.lt/content/81896), LNE 'Latviešu mitoloģija' (https://enciklopedija.lv/skirklis/242766), VLE 'baltų religija ir mitologija'. The earlier ventspils-shore report also flags the menulis location 'Ventspils Tide Silver Shore' as invented. 'Aušrinės kalnas' (Šilalė district) could be proposed as a verified related location, but its coordinates were not checked.

- **unverified:** Mėnulis wears silver armour, rides a silver steed and wields a silver sword — Not in any opened source. The sword belongs to Perkūnas or the Sun in the myth. Silver is attested only as the Moon's 'silver shards' in one Latvian tale. Removed from the page.
- **unverified:** New-moon greeting: removing hats, bowing and reciting 'Hail, young King Moon! Grant me health, fill my purse!'; shaking purses and coins under the new moon — No source found for this formula. The money-shaking custom is attested for the first cuckoo, not the moon (Kudirkienė 2004). Removed.
- **unverified:** New moon (jaunatis) for planting, housebuilding and weddings; waning (delčia) for timber cutting and pest control — LNE confirms only the general link of the Moon with farming beliefs and with growth and waning, and the page keeps it at that level. The specific task list is unverified.
- **unverified:** Latvian daina 'Mēness skaita savas zvaigznes, vai ir visas vakarā... tikai Auseklīša nav' (Moon counting his stars) — Could not check in Dainu skapis (site returned 403). Removed from the LV page and from the EN paraphrase.
- **unverified:** Mēness wears a starry cloak; animals silver horse and white bull; protector of travellers, orphans and the dead — No source. A horse appears only in the verified Latvian courting legend.
- **unverified:** Mėnulis is father of the stars, rides a silver chariot or boat — Stars as children of the Sun and Moon is confirmed (Stender; Latvian legend) and is on the page. Chariot and boat are not confirmed.
- **unverified:** Vėlius analysed Mėnulis as the 'nocturnal/temporal tier'; Greimas: Moon as social mediator; VLE summarises his drama with the Sun and Perkūnas — Not confirmed. VLE 'baltų religija ir mitologija' only mentions fragments of the Sun-Moon spouse myth, and VLE 'Mėnulis' is purely astronomical.
- **unverified:** Crescent symbols (rageliai) prominent in Baltic blacksmithing, distaff carvings and iron roof crosses — This was the old Section 5. No source was opened for it, so it was dropped.
- **disputed:** Rėza's 'Mėnesio svodba' represents genuine Lithuanian tradition — Laurinkienė notes that scholars still doubt whether Rėza's editing was influenced by Latvian folklore. The page reports only that the song was published in Rėza's 1825 collection.

### deity:milda (merged)

Fixed: Narbutas's month changed to April in all languages (VLE). Added 'matchmaking' to Narbutas's description and the Zikaras artwork in Section 3. Added the '✅ Confirmed (on page)' sub-heading to Section 6. Not re-verified and possibly wrong: 'temples in Vilnius and Aleksotas' (VLE mentions only Vilnius), white doves/aerial chariot, 'Mildos diena May 13', and en Section 3 'myrtle (*rūtos*)' (rūta is rue, not myrtle). Maintainers may want to check these against Narbutt's text.

- **unverified:** Balsys analyses Milda as a 'ghost deity' ('fantomizacija') — Balsys article not opened; the term could not be confirmed (existing page Ctrl+F hint kept, not expanded).
- **unverified:** Contemporary consensus incl. VLE, Vėlius and Balsys classifies Milda as a 19th-c. Romantic reconstruction created by Narbutas — VLE calls her a 'tariamoji' (supposed) goddess described by Narbutas; the page already presents her as a Romantic reconstruction. Vėlius not checked; nothing new to add.
- **unverified:** Symbol April/May flowers; marriage function (postulated); etymology from *mild- 'soft' or *milė- 'to love' — Generic or contested; not added.
- **unverified:** 'Status: flagged as non-authentic' — Absence/status wording is kept off the page by house rules; VLE's 'tariamoji' already supports the page's Romantic-reconstruction framing.

### deity:miline (nothing-new)

No file edited: no dossier claim about Miline could be confirmed, and the being itself appears unattested. WARNING for orchestrator/user: the existing page is unsupported. Its Section 6 cites 'VLE: Malunas — Ctrl+F sakmėse / mitinė' and 'VLE: Girnos — Ctrl+F apeiginė', but both VLE articles were opened and contain no folklore, ritual or mythology content at all (the only near-relevant facts: a chapel built from millstones in Salakas, and a 17th-18th c. Prussian ban on household querns in Lithuania Minor). Sections 1-5 (holy-day grinding taboo cracking stones, porridge/first-flour offerings on the millstone, phantom miller in flour dust, Dubysa/Neveezis mills, Vidzeme 'malēju dainas' streams) therefore have no verified source. Recommend removing the miline page, or replacing it with a verified topic such as 'Perkūno girnos' (Perkunas grinding with millstones in the sky during thunder; root *melh- in Prussian mealde 'lightning' and Latvian milna; folktale of the crayfish as a flour-stealing miller punished by Perkunas) - source: Virginijus Savukynas, 'Perkūno girnos, arba malimo mitologija', Būdas 2025 no. 4 (223), pp. 49-64, https://www.lituanistika.lt/content/72218 (abstract read). This material would fit better on the perkunas page.

- **unverified:** Miline / Maluninė / Maltuvės dvasia is a Lithuanian mill spirit (also Militė, Maluniukstė) — No reliable source found naming such a being; VLE Malunas and VLE Girnos contain no folklore; web search finds no attestation. The being appears to be a project/dossier invention.
- **unverified:** Balys (1956) catalogued night-milling spirits who grind if left grain or porridge — Not confirmed in any source opened.
- **wrong:** VLE describes the 'Mill Spirit' as a specialised domestic spirit — VLE Malunas is purely technical/historical; no spirit mentioned.
- **unverified:** Miline helps night-milling, protects machinery, ensures fine flour; breaks gears or traps the miller if insulted or if one works on holy days — No source.
- **unverified:** Symbols water-wheel, wind-sails; animals mouse, white cat; LV 'Dzirnavu mate' equivalent — No source.
- **disputed:** Etymology *mil- 'to grind' — The grinding root is *melh- (Lith. malti); Savukynas (Budas 2025, lituanistika.lt/content/72218) links it to Perkunas (Prussian mealde 'lightning', Latvian milna), not to any mill spirit. 'Miline' itself is not shown to derive from it.

### deity:milzinai (merged)

Rewritten to 6 sections. Proposed meta changes (not edited): summary drop wooden plows / river valleys; Medvėgalis location claim 'created from a giant's clog' is unsourced (Radauskienė instead tells of a Medvėgalis giantess); references: add VLE, Vaitkevičiai, Urtāns 2013.

- **unverified:** Giantess Neringa built the Curonian Spit to protect fishermen from sea monsters — Only tourism/school sources; page names Neringa as a giant only.
- **unverified:** Symbol boulders / Role primordial builders (label) — Generic.
- **unverified:** Giants carried soil in aprons and dug river valleys with wooden plows (was on page and meta) — No source found; removed from page. Vėlius 'Senovės baltų pasaulėžiūra' and Šmits references dropped as unchecked.

### deity:nakts-mate (nothing-new)

writesFirstBody=true but no verified fact about Nakts māte could be found, so no MDX was created (an empty or invented body would violate the verification rule). The existing meta (part-d.ts naktsMateMeta) itself rests on unverified claims: its enciklopedija.lv reference URL resolves to an empty page, the summary/keywords/symbols (black blanket, dream thread) and the 'Dark Forest Sanctuary of Latgale' location look invented. Recommend the orchestrator review whether nakts-mate (and the sibling rita-/dienas-/vakara-mate meta-only entries) should be kept at all.

- **unverified:** Nakts māte is the mistress of the dark and of sleep, mother of dreams, bringing a 'black blanket' over the earth — No reliable source found. enciklopedija.lv/skirklis/Nakts%20māte (cited in the page meta) returns no entry; searches of Latvian scholarly sources (Kursīte 'Mātes latviešu mītiskajā pasaulē' abstract, Šmits, Biezais, LU LFMI) found no Nakts māte.
- **unverified:** Rīta/Dienas/Vakara/Nakts māte personify the four thresholds of the day — No scholarly source found for this scheme; appears to be dossier construction.

### deity:namejs (merged)

Proposed meta changes (part-e namejsMeta): tribe 'Semigallians, Lithuanians' -> Semigallians; altNames lv could be 'Nameisis'; location description/significance 'repelled sieges / capital' unsupported; reference enciklopedija.lv/skirklis/136747 is wrong (that entry is not about Namejs) - replace with VLE Nameisis, Tērvetės piliakalnis and žiemgaliai; summary 'braided Namejs Ring central figure' fine as modern legend.

- **wrong:** Namejs led a mass migration (Semigallian Exodus) in 1290 — VLE: he withdrew after the rising was crushed; later southern Semigallians moved to Lithuania, not tied to him.
- **unverified:** Destroyed Jelgava in 1279 — No source opened.
- **unverified:** Last great pagan Latvian tribal king — No source.
- **unverified:** Namejs ring officially adopted as national symbol; twisted silver torc — It is a finger ring; no official adoption found.
- **disputed:** Ring as symbol of unbroken sovereignty since Namejs — LSM historian: the Namejs-ring link is invention. Page says only modern linkage.
- **unverified:** Repelled sieges at Tērvete (was on page) — VLE only says it was besieged in 1281; reworded.

### deity:negali (nothing-new)

Nothing from the dossier could be confirmed, so the page was not edited. Warning for the orchestrator: no reliable source attests a Lithuanian deity 'Negali' at all, and the existing page looks wholly unverified. It has a veiled sentinel with a keyless iron lock, boundary-stone pebble offerings, the 'Tegul būna...' formula, and Section 6 refs to Vėlius 1983 pp. 110-135, Beresnevičius 1995 and Kursīte 2007 with made-up-looking Ctrl+F strings. The LD daina numbers and the quote 'Ko Laimiņa nolikusi, to nevar pārrunāt' were not checked. Recommend a human review on whether this page should exist (the Laima/fate material belongs on the Laima page, if anywhere). The meta period '15th Century (Recorded)' / Długosz reference should not be relied on.

- **unverified:** Negali is recorded by Jan Długosz (15th c.) as a deity of the 'unobtainable' (inaccessibile) — Searches for Negali/Negalius with Długosz, Łasicki or Praetorius returned nothing. The Wikipedia list of Lithuanian gods and mythological figures, which covers Długosz's and Łasicki's names, does not contain it. Długosz's pagan god lists (Jesza, Nya, Dzidzilela, Lada) are Polish and themselves doubted. Most likely invented.
- **unverified:** VLE mentions Negali as a minor 15th-century deity personifying impossibility — No VLE article or mention was found.
- **unverified:** Vėlius (1996) analysed specialised abstract spirits including Negali — Not found; looks like a fabricated attribution.
- **unverified:** Prayers to Negali to accept that not everything depends on human strength (LT dossier) — No source.
- **unverified:** Symbols locked gate, unreachable peak, stone wall, shadow, barrier, closed eye; function cosmic and human limits; etymology negali 'cannot' — No source names such a figure, so these attributes cannot be confirmed. The etymology is only the ordinary Lithuanian verb form.

### deity:pagirnis (merged)

Page rewritten: earlier text contained a fabricated Łasicki gloss and misdated Jesuit report. Proposed meta (part-d.ts pagirnisMeta): altNames add 'Pagirniai, Dugnai' (drop 'Pagirinis' unless sourced); period -> 'Early 17th century (Jesuit report 1601)'; region Samogitia / central Lithuania; references -> Laurinkienė N. 2008 'Pagirniai – podėlio sergėtojai', Tautosakos darbai 35: 231–248; Balsys R. 2006; BRMŠ vol. 2 (Vėlius ed. 2001) pp. 621–633.

- **wrong:** Łasicki records 'Pagirnis pro mola' — No Pagirnis or 'mola' in Łasicki's text (Mannhardt ed. full text searched); earliest records are Jesuit reports of 1601/1604. Removed from page (was in the old Section 1 variant block and Section 6).
- **wrong:** First recorded in Annuae Litterae 1605, compared to Ceres there — Earliest reports 1601 and 1604; the Ceres comparison is in the 1611 Kražiai report. Corrected.
- **unverified:** Etymological cognates Old Prussian girnoy, PIE *gʷr̥h₂n- — Dropped; kept pa- + girnos and the Jesuits' own explanation.
- **unverified:** Linked to Skalsa; neglect makes flour sour; prevents quern cracking/jamming — Removed.
- **unverified:** Triad with Dimstipatis and Gabija; distinct 'Inner Guardian' vs Dimstipatis/Lauksargis — Replaced by the attested 1611 companion list.
- **unverified:** Amber-crowned snake; tvorelė term; granite stones iconography — Fenced space under quern kept (attested), decorative details dropped.
- **unverified:** First pinch of new flour scattered before each grinding; taboos on grinding on Sundays, Kūčios, turning quern backward — Replaced by attested milk/flour/bread offerings (1690).
- **unverified:** Pagirinis as a separate form/name; guards family health and fertility; killing a grass snake brings lightning — Form 'Pagirinis' not found in sources opened; family-increase link is left open by Laurinkienė. Variant section folded into main text.
- **unverified:** Section 6 refs to Beresnevičius 2001, Mitologijos enciklopedija 1999, Vėlius BRMŠ page numbers 600–625 — Not opened; replaced by Laurinkienė 2008 which quotes BRMŠ directly.

### deity:pajauta (merged)

Page restructured from 3 ad-hoc sections into the 6-section structure in all three languages; LT/LV previously lacked the cultural-legacy section, now aligned. Proposed meta: add references VLE 'Feliks Bernatowicz' and kernave.lt site history; consider altNames 'Pojata' (Polish). Possible mismatch: the period/tribe in meta should reflect that the Pajauta legend is late (Kojalowicz 17th c.; Bernatowicz 1826) if the chronicle attribution cannot be confirmed.

- **unverified:** Pajauta as a sacrificial princess who offered herself on a sacred hill to save her people from plague or war — Dossier lt_legendary_rulers.md; no source found in Kernave legend material.
- **unverified:** Name derived from 'pajutimas' (feeling) or an archaic root meaning 'pure, sincere' — No etymological source found; looks invented.
- **unverified:** Love story embedding the founding of Kernave's mound-fortresses; symbols white flowers, spring waters — No source.
- **disputed:** Pajauta is not attested in early chronicles, known only from Kernave regional folklore — Conflicts with the existing page (Bychowiec/Stryjkowski); also an absence claim, not written to the page.
- **unverified:** Existing page claim: Bychowiec Chronicle and Stryjkowski record Pajauta; son Kukovaitis erected a wooden idol to her in Pajauta Valley — Kept on the page (pre-existing, not shown to be wrong) but I could not confirm it online: ldkistorija cites Stryjkowski/Bychowiec only for Kernius and gives the Pajauta marriage from Kojalowicz; no source found for the idol. Orchestrator should flag for a native-source check (BRMS / Bychowiec text).

### deity:patollo (merged)

Existing content kept (already sourced). Proposed meta: add altNames Pikulas/Peckols/Pikols if not present. The pirmoji-arba festival page already covers the Pergrubrius prayer against Pikulas, so only one sentence + link was added.

- **wrong:** Etymology from *peck- / Slavic peklo 'hell' — VLE Pikulas: Velius held links to Slavic pekla unfounded; the name derives from pykti/piktas.
- **unverified:** Pocclusium as flying spectral manifestation / 'spirits of the air' duplicate of Peckols — Not found in VLE Pikulas or Patulas; dossier sudovian_spirits.md lead not confirmed.
- **unverified:** Symbols: three-headed flag, winter frost; animals: black bird, toad — No reliable source found.
- **unverified:** Sudovian Book mentions Patrimpas and Pikuolis together as Sudovian pantheon; tribe Lithuanians via syncretism; Velius linked the triad to Indo-European trifunctionalism — Not confirmed in VLE/MLE; Sudovian Book does list Peckols (already on page).
- **unverified:** Function: guarding graves / closing the life cycle as a separate role — Generic; page already carries the verified underworld/death role and the triad cycle.

### deity:patrimpas (merged)

Corrected Grunau date 1526 -> 1529 on the page. Proposed meta changes: summary should drop 'and flowers' (sources give a grain-ear wreath only); the meta gallery items 'Grain wreath festival crown ... worn by the lead dancer' and 'Spring waters vessel ... first river-water of spring as an offering' are unsourced and should be removed or relabelled as illustrative; add altNames Potrimpus, Potrympus, Natrimpas; references: VLE Patrimpas, MLE Patrimpas, Lasicki (archive.org). No festival page covers Romuva rites, so nothing linked.

- **wrong:** Etymology *trim- 'to thrive' / Russian trema 'growth' — VLE/MLE: root trimp-, linked to Lith. trempti 'to trample'.
- **unverified:** Symbols morning dew, full basket; animals white horse, lamb (spring sacrifice); functions overseeing youth and marriage, blessing the seeds — No reliable source found.
- **disputed:** Sudovian Book lists Potrimpo as god of fertility and water — VLE/MLE: Sudovian Book calls him god of flowing waters only; fertility comes from Grunau.
- **unverified:** Snake kept in a 'clay' jar (old page wording) — MLE says a large pot; material not stated. Reworded to 'large pot'.
- **unverified:** Tribes Sudovians and Lithuanians via syncretism; region Lithuania — Not confirmed; meta keeps Old Prussians.
- **unverified:** Grain-and-flower crown (meta summary) — Sources give only a wreath of grain ears.

### deity:pergrubrijus (merged)

Rewrote all three files into the 6-section structure (previous page had a single unstructured section and a garbled, diacritic-less LT text). Before-ploughing sacrifice shortened with link to /festivals/pirmoji-arba (which already covers it); the pirmoji-arba page lacks the St George's Day bowl-in-teeth rite, the goat thanksgiving after harvest and Praetorius' March/autumn pigs'-heads detail - possible additions for that page or a future jurgi page. VLE notes the Sudovian Book may contain pseudo-theonyms. Proposed meta changes: altNames add 'Pergrubrius' (en/lt/lv; LV page now uses native 'Pergrubrijs'); tribe 'Prussians, Sudovians'; region 'Prussia, Sambia'; period '16th century (Sudovian Book, Malecki)'; references add VLE 'Pergrubrijus', Łasicki ed. Mannhardt 1868, Blažek & Běťáková 2014; drop any 'key' symbol; summary: replace 'awakens the frozen earth' with 'makes leaves and grass grow; feast on St George's Day'.

- **unverified:** Pergrubrijus holds the key to the frozen earth and 'unlocks' it in spring (existing page and dossier) — Not in VLE, Malecki or Łasicki; removed from page.
- **unverified:** St George later absorbed his functions as the one who 'opens' spring (existing page) — No source opened; removed.
- **wrong:** Łasicki describes him as 'qui herbis et oleribus praeest' — Łasicki/Malecki: 'qui florum, plantarum omniumque germinum deus creditur'; Łasicki's list also has 'Pergrubrium veris'.
- **wrong:** Festival held at the first spring thunder; beer thrown onto a fire — Malecki: feast on St George's Day; beer drunk from a bowl held in the teeth, bowl thrown over the head - no fire.
- **unverified:** Etymology from *grubti 'to harden' or *grūsti 'to push'; Prussian grabis 'growth' — VLE gives grubus/grubas (Toporov, Greimas); Blažek gives hornbeam. Dossier forms not found.
- **unverified:** Region Samogitia; Latvian equivalent Ūsiņš or 'Pavasara māte' — Sources place him among Prussians/Sudovians; no source for Latvian equation.
- **unverified:** Symbols: first petal, sunrays, key, plough, birch branch, golden seed, beer horn; animals lark and lamb — No source; dropped.
- **unverified:** Contrast with harvest god Potrimpas — Dossier opinion; dropped.

### deity:perkunas (merged)

Pre-existing problems found but not fixed (could not be proven wrong): the 'Perkūnas Tikras' subsection and the Diviriks subsection between Section 5 and Section 6 contain unverified claims (Malecki 'Percunos Tikros', Proto-Baltic *Deivarīkīs, trifunctional 'Second Function', 'invoked by rulers for victory', 'Scholarly Consensus' line) and scholar/chronicle names in narrative; Section 6 has several reference rows without links and a Laurinkienė 'Ctrl+F: Perkūnas Tikras' brief that is unverified. Recommend a full fact-check of these subsections. Proposed meta (not edited): altNames could add 'Perkūnas Dievaitis'; keep 'Diviriks'; drop 'Perkūnas Tikras' from altNames if present unless a source is found.

- **unverified:** 'Percunos Tikros' / 'Perkūnas Tikras' as a Malecki term for the 'True Thunderer' — The dossier itself flags it as unverified; VLE Perkūnas has no 'tikras' epithet and no other source found. NOT added. The pre-existing 'Perkūnas Tikras' subsection on the page (Malecki formula 'Perkunatelete / Percunos Tikros', *tekʷ- etymology of Tikras, 'Īstais Pērkons') rests on this unverified attribution and should be reviewed/removed in a fact-check pass; left in place because it could not be proven wrong within this merge.
- **unverified:** Etymology of Tikras from *tikr- / PIE *tekʷ- — No source.
- **unverified:** Gandras (white stork) is the sacred messenger of Perkūnas, protector against fire — VLE Perkūnas does not mention the stork; LLTI/VU folklore searches found nothing.
- **unverified:** Łasicki records goat sacrifices to Perkūnas — Not confirmed in sources opened; page already has goat/beer drought rite (Fabricius, via Biezais).
- **unverified:** Stryjkowski: Perkūnas supreme god worshipped with eternal fire in groves — VLE cites Długosz for sacred fire (already on page); Stryjkowski statement not confirmed.
- **wrong:** Praetorius describes Perkūnas iconography as a middle-aged bearded stern man — VLE attributes the middle-aged (black-bearded) depiction to Simon Grunau's banner description, not Prätorius; added with the correct attribution.
- **wrong:** Goat-drawn chariot is a Norse/Thor motif not natively attested in Baltic sources — VLE: Perkūnas has a two-wheeled cart 'pakinkytas žirgais arba ožiais' (horses or goats).
- **unverified:** Diviriks: symbol scepter; protector of the ruler; leader of divine assembly (Vėlius); reflection of social-religious reforms (Beresnevičius) — Generic dossier metadata/attributions; not added.
- **unverified:** Dievaitis/Dieviņš as a separate 'Young God' arriving on a white horse; symbols plow, sunbeam; animal stork; helping the humble — No source; only the epithet 'Perkūnas Dievaitis' was confirmed and added.
- **unverified:** Perkūnas Tikras as a distant majestic figure vs 'Perkūnas senelis'; 'little thunderers' — No source.
- **unverified:** Proto-Baltic *Perkūnas basic myth: strikes *Velinas who stole cattle or water (Ivanov & Toporov 1974) — Basic myth already on page (VLE); the Ivanov-Toporov attribution and cattle/water detail not checked.
- **unverified:** Symbols thunderbolt fossil, chariot-wheel; animals eagle, bull; functions bringing rain, waking the earth — Generic metadata; the covered parts (thunderstones, first spring thunder) are already on page.
- **disputed:** Saulė is Perkūnas's wife ('Perkūno mote', VLE Latvian section) — VLE wording is ambiguous ('Saule, Perkūno mote'); not added pending clarification.

### deity:perkuno-kulka (merged)

Removed from Section 1 (all three languages) a bullet block that named scholars/dictionaries (Balys, Laurinkienė, LKŽ, Šmits; LV also Balodis/Urtāns) in the narrative, which breaks the Sections 1–5 rule; those works remain cited in Section 6. Existing claims kept. Proposed meta (perkunoKulkaMeta): altNames add 'kaukaspenis, velnio pirštas, laumės papas'; references add Laurinkienė N. 1996, Senovės lietuvių dievas Perkūnas kalboje, tautosakoje, istoriniuose šaltiniuose (ch. 'Perkūno atributai') with URL https://www4260.vu.lt/uploads/images/2013/Tautosakos%20darbai/PerkunoAtributai.pdf.

- **wrong:** VLE has a detailed entry on 'Perkūno kulka' and its mythological significance — VLE 'belemnitai' only gives folk names velnio pirštai/kaukaspeniai; no mythological entry found.
- **unverified:** Archaeology: belemnites and stone axes found in early Baltic burials suggest long-standing ritual usage — No source found for belemnites in Baltic graves.
- **unverified:** Etymology *perkūn- + *kulk- (bullet) — Trivial and not sourced in an opened source; not added.

### deity:perkuno-ozelis (merged)

Added verified storm omens/messenger/goat material in all three languages. Existing unverified page items kept but flagged for fact-check: 'Phenological Sowing Augury' (first bleat = soil thawed, start ploughing/sowing - the verified belief is that it foretells thunder, not sowing), 'unlocking of earth', 'velnio oželis' chthonic counterpart, alt names bekosas / debesāzis / Pērkona kaza. Note the VLE 'Perkūno oželis' article is purely zoological; Section 6 Ctrl+F 'drėgnose pievose' for 'spring agrarian augury' does not support that claim. Meta proposal: add reference Laurinkienė 1996 (PerkunoAtributai PDF) and altName 'Perkūno ožiukas'.

- **unverified:** Etymology *perkūn- + *ož-; Tribe Pan-Baltic; functions 'sacred messenger' etc. as metadata — Generic metadata; the messenger role is now on the page in sourced form, the rest dropped.
- **unverified:** Killing the bird was strictly forbidden for fear of Perkūnas's wrath (dossier LT) — Not found in Laurinkienė or VLE.
- **unverified:** Latvian: bird is part of Pērkons's heavenly herd; dainas honour it as a sacred bird blessing fields — No Latvian source opened confirms this.
- **unverified:** Dundulienė discusses the goat as sacred animal of Perkūnas and its avian counterpart — Book not opened; not used.

### deity:perkuno-rykste (merged)

Edited Section 1 (the folk-names bullet now says 'Dievo rykštė' is both a substitute name for Perkūnas and a rainbow name, and a new bullet covers the lightning whip), Section 2 (cart description) and Section 6 in all three languages. Section 6 now replaces the vague 'LKŽ (lkz.lt) / Valoda.lv' row with Laurinkienė 1996 (vu.lt PDFs) and Buivydienė 2006. Other existing rows were kept, but they have generic homepage links (tautosmenta.lt, valoda.ailab.lv, alkas.lt) that should be replaced with deep links. The rafter-crosses item was re-checked: valoda.ailab.lv/folklora/ticejumi/perkons.htm entry 23473 'spāres augšgalos iecērt trīs krustus' confirms it. Šmits's 'pātaga / dzelzu rīkste' and the 'Perkūno kryžius' rosette are still unverified by this agent (they were already on the page and were left unchanged). Proposed meta changes (perkunoRyksteMeta, part-d.ts): summary should drop the inline '(Laurinkienė 1996, Šmits)' citations and say: 'the thunder god's whip or rod – lightning flashes when Perkūnas cracks his whip; Dievo rykštė is also a folk name for Perkūnas and for the rainbow'. altNames LT: add 'Dievo rykštė'. The location 'romuva-lightning-rod-oak' (Perkūnas Oak Groves of Romuva, 55,22.7) is unsourced. Period 'Proto-Baltic origin' is unsupported; better 'Folk tradition recorded 19th–20th c.' References -> Laurinkienė 1996 (https://www4260.vu.lt/uploads/images/2013/Tautosakos%20darbai/PerkunoAtributai.pdf) and Buivydienė 2006 (https://doi.org/10.15388/Baltistica.41.2.1003).

- **unverified:** 'Perkūno rykštė' and 'Dieva pātaga' are documented as archaic dialect names for the rainbow — Only 'Dievo rykštė' is confirmed as a rainbow name (Buivydienė 2006). This claim was already on the page and has been narrowed to the verified form.
- **unverified:** Perkūnas's chariot is two-wheeled and drawn by fiery steeds or goats — Laurinkienė confirms horses and fiery, stone or iron wheels only. The goats and the two-wheeled detail are not confirmed and were replaced on the page.
- **unverified:** Households opened a window and lit a candle to 'welcome/guide' Perkūno rykštė, asking it to strike only the wicked — Not confirmed. The page keeps its existing graudulinė candle item, which is cited to an earlier alkas.lt lead.
- **unverified:** Perkūnas wields a golden rod; white horse as mount used when wielding the rod — No source found.
- **unverified:** Latvian daina 'Pērkons sēd uz govs raga, Dievam rokas pātaga' — Could not be checked (Dainu skapis blocked); likely invented.
- **unverified:** Dundulienė discusses zig-zag lightning symbols in Baltic pottery and textiles; folklore (Basanavičius) records spells invoking the 'Rod of God' against sickness and bad weather — Not confirmed in any opened source.
- **unverified:** VLE names 'Thunder's Rod' as a folk name for the lightning strike — Not confirmed.
- **unverified:** Etymology *perkūn- + *rykšt-; functions 'purifying the air', 'signaling rains'; tribe 'all Baltic tribes' — Generic, so not added. The page already explains the compound transparently.

### deity:piena-mate (nothing-new)

No dossier lead could be confirmed in a reliable source, and the leads largely duplicate what is already on the page, so the page was not edited. WARNING for the orchestrator: the existing page itself looks unverified/fabricated in places - e.g. the daina 'Piena mate, piena mate, Aizdod man sav' gosninu' (LD 29181-0), 'over 60 pastoral dainas', Einhorn recording milk-mother offerings, Biezais 'Milchmutter' Ctrl+F briefs, and Section 6 links to generic homepages (dainuskapis.lv root, ailab folders). dainuskapis.lv blocked automated access, so the LD numbers could not be checked. A dedicated fact-check pass of this page is recommended.

- **unverified:** Rituals: first milk or a portion of cream poured on the threshold or into the ground as a gift to Piena mate — Dossier agri_animal_mates.md lines 13-15. No LFK/Smits/LNE source found; a near-identical colostrum-on-threshold rite is already on the page, so nothing to add either way.
- **unverified:** Piena mate protects cows from milk-theft by sorcerers; symbols milk-pail, creamed bowl, white cloth — Generic dossier items; milk-witch protection already on the page. Only confirmation found: pantheon.org calls Piena mate a minor mate, probably another name of Mara (not a scholarly source).

### deity:pilvytis (merged)

Two existing errors fixed in the source list (synod form; Sudovian Book quote). Proposed meta change (not edited): add altName 'Piluuytus' (1530 synod form) and 'Pilnytis' (LT form used by VLE) if missing. The page's Bretkunas 'Chronicon Borussiae' title and Lasicki Latin quote were not re-verified (pre-existing).

- **wrong:** Pilvytis is a Samogitian deity (Region: Samogitia, Tribe: Samogitians) — VLE calls him the Prussian god of wealth; Lasicki only repeats him in a list titled after the Samogitians.
- **unverified:** Simon Grunau (1529) is the primary source for the Prussian god of wealth — VLE source list (Sudovian Book, 1530 synod, Malecki, Lasicki, Bretkunas, Guagnini, Stryjkowski) does not include Grunau.
- **unverified:** Lasicki: 'qui opulentos divitesque rexit' — VLE says only that Lasicki called him god of wealth; existing page quote ('reddit') left as is, dossier variant not added.
- **unverified:** Symbols/animals: belly, grain sack, coin, sieve, horn of plenty, overflowing jar, golden horn, wheat bunch, fat ox, fat pig — No source states these.
- **unverified:** Pilvytis opposed to/contrasted with harvest spirit Curcho — Dossier interpretation only.
- **disputed:** Etymology from pilvas 'belly' as primary — Page keeps its existing account (Pilnitis < piln- primary, pilvas folk association); dossier claim not added.

### deity:pirts-mate (nothing-new)

Dossier section (domestic_burial_mates.md lines 17-19) contains nothing beyond what the page already says.

- **unverified:** Pirts mate invoked during labour alongside Laima; thanked with songs and offerings of water or steam — Already on the page in equivalent form (pre-existing); not re-added.
- **unverified:** Symbols: birch whisk, steam, wooden bucket — Already on page as visuals; dossier gives no source.

### deity:pizius (merged)

Most of the old page (granary, spolium, hop vines, songs, PIE etymology, Greimas) was unsourced and partly contradicted by the primary text, so it was removed and the page rewritten. Proposed meta changes: epithet/summary should drop 'bridal chamber'/'kraitines kletis'/'puura klets' and the 1582 date (say late 16th c., printed 1615), e.g. 'Samogitian deity of youth, love and marriage'; symbols 'Spolium, woven sash, hop vines, linen bedspread' should be removed; location 'samogitia-wedding-farmstead' is invented-looking; references: Lasicki (archive.org annotated edition) and Balsys 2007 (lituanistika.lt/content/11812).

- **wrong:** Lasicki: 'Pizius cui sponsus sponsam ducturus offert spolium' (groom offers a spolium) - old page text — Actual Latin: 'Pizio iuuentus, sponsam adductura sponso, sacrum facit'. Removed with the spolium rites built on it.
- **unverified:** Etymology from PIE *pes-/*pis- 'to swell, copulate'; 'spirit of marital defloration' - old page text — Only the pyze derivation was found (annotated Lasicki edition). Replaced.
- **unverified:** Bridal granary (kraitine kletis), threshold, hop vines, linen bedspreads, matchmaker sprinkling grain/salt/hops, ribald songs outside the chamber as Pizius rites - old page text — No source ties any of these to Pizius; removed. Only the general fertility/erotic symbolism of Lithuanian weddings (Balsys) kept.
- **unverified:** Greimas analysed Pizius with 'Gondas, deity of courtship and bridal maidenhood' as complementary male principle - old page text — Not confirmed; removed along with the Greimas, Kregzdys, Smits and Velius Section 6 rows that only supported removed claims.
- **wrong:** Dlugosz (1455) recorded Pizius (Pizium) mapped to Priapus, with Lituanem and Kirki — Pizius is known from Lasicki; the earlier lietuvonis agent also could not find it in Dlugosz. The Priapus comparison is a modern scholarly parallel (Balsys), not a chronicle mapping.
- **unverified:** Narbutt presented him as a 'Lithuanian Cupid' — Not checked in a reliable source.
- **unverified:** VLE lists Pizius as a questionable/vulgar record-based entity — No VLE article on Pizius found (vle.lt/straipsnis/pizius 404).
- **unverified:** Symbols bed-cloth, wheat grain, wreathed bow; function protecting youth's transition — No source.

### deity:pjutis-dievas (nothing-new)

Page already covers the verified harvest material (prapjovos, Jievaro barzda, pabaigtuves) with VLE citations. Concern: the deity itself appears to be a construct; no source found for a personified 'Pjuties dievas'. Consider an editorial review of whether this page should exist. Harvest customs on the page could be shortened with links to /festivals/apjumibas or /festivals/dozinkos in a later pass (not done: no new facts merged).

- **unverified:** Stern silent figure walking the fields at noon / late evening overseeing mowers ('Noon Reaper' legends) — No Lithuanian/Latvian source found; resembles Slavic Poludnica motif.
- **unverified:** Associated with a Latvian 'Septinu dienu dievs' (Seven-Day God) — No source found.
- **unverified:** A named Lithuanian/Latvian harvest god 'Pjuties dievas' / 'Plaujas dievs' blessing mowers — Search found no attestation of a personified deity under these names; Jumis/Jievaras are the attested grain spirits (already on page).
- **unverified:** Symbol wheatstalk; horse pulling harvest cart; function transforming plants into food; etymology *pjauk- — Generic/dossier-only; page already has the correct pjauti/plaut root.
- **unverified:** Beresnevicius analyses 'the divine reaper'; Dunduliene on sickle symbolism — Attributions not confirmable.

### deity:prigirstis (merged)

Page rewritten: the earlier content was largely invented (fake Latin quotes, Ausklauts conflation, invented visuals and rites). Proposed meta changes for prigirstisMeta in src/content/deities/meta/part-d.ts: altNames en 'Prigirstitis, Prigirstytis' / lt 'Prigirstytis, Prigirstitis' / lv 'Prigirstytis, Prigirstitis' (remove 'Ausklauts' and the unverified 'Prigirszczium'); remove 'Ausklauts', 'Justice' and oath-related keywords; epithet e.g. 'Hearer of Murmured Words' / 'Murmančiųjų girdėtojas' / 'Murminātāju dzirdētājs'; summary should drop 'confidential vows'; references: Lasicki De diis Samagitarum (c.1582/1615); Jaskevicius, Liaudies kultura 2010 no. 5; Alisauskas, Naujasis Zidinys-Aidai 2006 no. 9-10. Region Samogitia, period 16th c. The 'sambia-oath-spring' location also relies on the invented Ausklauts (see new-deity--ausklauts report).

- **wrong:** Lasicki quote 'Prigirstis auditu praeest: hic audire dicitur susurros' and 'Prigirsztius, qui audire facit' (old page text) — Neither phrase is in Lasicki; the real sentence is 'Prigirstitis hic est, qui murmurantes exaudire putatur'. Removed.
- **wrong:** Ausklauts/Ausklautas as a hearing deity recorded by Malecki/Lasicki, complementary to Prigirstis; 'Regional Variants: Ausklauts' section; etymology from ausis/isklausyti — Per VLE 'Ausautas' (see report new-deity--ausklauts) the name is a garbling of Ausautas/Auschauts, a Prussian healing god (already on site as auschauts). Section removed.
- **unverified:** Srutis (river current), Algis as 'angelus', Slaitis (hillside spirit) grouped with Prigirstis as 'Minor Voices' — Outside this page except Algis as messenger of the highest gods (confirmed by Alisauskas and used only for that relation).
- **wrong:** Prigirstis transmits whispered prayers to the celestial gods (old page text) — Alisauskas assigns the celestial direction to Algis; Prigirstis mediates towards the chthonic gods. Corrected.
- **unverified:** Grey-robed spirit with shell-like ears; aspen/reed rustle; echo, owl; hearth corners, aspen groves, boundary-stone oath sites; whispered oaths with salt; threshold spells; reverence for aspen tremble (old page Sections 3-5) — No source; contradicts the sole attestation, which is a rule to speak quietly. Removed.
- **unverified:** Kregzdys 2012 and Greimas 1990 page ranges confirming -tis agent noun; Latvian dainas LD 33626-0 and LD 2437-0 on Dievins hearing — Not opened/confirmed; Section 6 entries with invented Ctrl+F briefs removed. The -ytis diminutive analysis is cited from Jaskevicius instead.
- **unverified:** Symbols whispering wind, scroll, whispering lips; function divine witness to words and actions — Generic dossier metadata, no source.

### deity:prutenis (merged)

Restructured 3-section page into 6 sections. Old VLE link /straipsnis/brutenis/ is 404; replaced with VLE Videvutis ir Brutenis. Proposed meta changes (part-e.ts prutenisMeta): references replace VLE Brutenis URL with https://www.vle.lt/straipsnis/videvutis-ir-brutenis/; summary should say he founded Rikojotas (not Romove) and date Grunau c. 1529; symbols 'White turban' and materialLegacy 'sacred oak fire tongs' are unsourced; location 'Krivis Fire Altar, Romove' coordinates are invented precision. Similar Romove wording and broken VLE link may affect the videvutis page/meta.

- **unverified:** Videvutis established 'Eleven Laws' — Sources describe laws but not their number.
- **wrong:** Prutenis founded Romuva in Nadrovia (old page and dossier) — Grunau/VLE: he founded Rikojotas; page now says so and notes the close link with Romuva.
- **unverified:** High Priest's Staff as Prutenis's symbol — The staff is attested for the krivis office generally, not for Brutenis.

### deity:puskaitis (merged)

Page heavily corrected: removed invented visuals and functions, fixed etymology to two alternatives, removed kaukai lordship. Proposed meta changes (not applied): references URL should be https://www.vle.lt/straipsnis/puskaitis-1/ (puskaitis/ is a Latvian musical instrument); period should read 'c. 1520-1530 (Sudovian Book) to late 17th c. (Praetorius)' rather than 1561; add Malecki Epistola (Mannhardt 1868 ed.) to references; altNames could add Putscetus, Puszkaitis; drop 'Svirno dievas' and 'Zemes gars' unless sourced; the meta location 'sacred elder grove on the Sambia Peninsula' and its 'porridge'/'Kaukai' significance text is unverified and should be reworded/removed.

- **unverified:** Puskaitis is lord/commander of the kaukai — VLE names markopoliai and barzdukai/bezdukai as his servants, not kaukai. Removed kaukai from page.
- **unverified:** Symbol: small shovel; animals mole and cricket; Section 3 visuals (moss-grey beard, linen robes, stone bowl, beer flagon) — Invented iconography; no source. Removed Section 3 visual traits from page.
- **unverified:** Function: guarding orchards; overseeing underground fertility; bridging human-spirit worlds; 'master of the earth axis' channelling moisture into crops — Not in VLE or primary texts. Removed.
- **unverified:** Allied with Curcho and Zemepatis — No source. Removed.
- **disputed:** Etymology *puschk- 'to blossom' as settled fact, plus link to Old Prussian bezds/sambucus — VLE gives two competing etymologies (puskuoti vs 'to cover with blossoms'); bezds is not a cognate. Page now gives both as alternatives.
- **unverified:** Spirits move grain from greedy households to generous ones — VLE: they carry grain into barns and guard it. Reworded.
- **unverified:** Offerings include hot porridge; breaking elder boughs a grave sacrilege; priests invoked him at boundary stones; Sambia/Natangia/Nadruvia elder groves — No source. Removed; boundary claim replaced with the verified thief/border invocation.
- **unverified:** Stryjkowski: veneration in Prussia, Samogitia, Livonia and Curonia — VLE: god of Prussians, Lithuanians and Latvians worshipped in several lands. Reworded.
- **unverified:** Sudovian Book lists Puschkaitis as lord of underground spirits (16th c.) / Vėlius 1996 central chthonic figure — Sudovian Book content confirmed via VLE (date c.1520-30, not 1561). Vėlius 1996 attribution not checked; not cited.

### deity:ragana (nothing-new)

No MDX change. Existing page needs a separate fact-check (not re-verified here): Section 6 links point to site roots (lituanistika.lt, alkas.lt) or unrelated targets (vle.lt Velius biography for a Velius book, a Jaunagaita review for Karulis' dictionary, enciklopedija.lv/skirklis/107775 returned only the site shell, no Ragana article); Sections 1-5 name scholars and sources, contrary to the house rule; 'primordial goddess of fate, death and regeneration' is Gimbutas-style interpretation stated as fact; the etymology of ragana is disputed among linguists.

- **unverified:** Symbol: cauldron — Not confirmed as an attribute of the Baltic ragana in any opened source.
- **unverified:** Symbols: broom, cat, Satrija Hill; shape-shifting into cats, birds, sows; etymology from regeti; healer and milk-thief — Not rejected as false: all already on the page, so nothing to add (VLE Satrija confirms the hill as a witches' gathering place).

### deity:ragutis (merged)

Removed the non-standard 'Regional Variants & Alternate Names / Ruguczys' section (all three languages) and the unverifiable asterisk citation bullets in Section 6 (archive.org 'lasicki-de-diis', generic polona.pl, VLE 'vytautas-alisauskas', non-existent VLE 'raugupatis', llbm.lt) - their claims were not confirmed. Sections 1-5 (sourced from MLE, VLE, LT/LV Wikipedia, Tezaurs) kept. Note: Sections 1-6 still lean on LT/LV Wikipedia for some items (Lasicki form Rauguzemapati) - a future pass could replace them with Lasicki/BRMS directly. Proposed meta: drop 'ragas (horn)' as etymology if present in meta; add MLE Raugpatis and VLE Ragutis to references; altNames Raugupatis, Raugpatis, Rugutis, Raugu Zemepatis.

- **disputed:** Ragutis derives from ragas (horn), referring to communal drinking from horns — VLE 'Ragutis' mentions ragas or ragauti as possible origins but says there is no reliable evidence; kept off the page.
- **unverified:** Lasicki records 'Ragucium' and 'Ragutia' as beer deities — Not confirmed; VLE Ragutis ties the name to Narbutt, not Lasicki.
- **unverified:** Lasicki: 'Raugozemepatis fermenti praeses', 'Rugucium pro aceto' (former 'Regional Variants' section) — Latin quotes not found in any opened source; cited archive.org link appears fabricated. Section removed.
- **unverified:** Narbutt created a consort Ragutiene; 'T. Narbutas sukure Ragucio panteona' quoted from VLE — VLE Ragutis does not mention Ragutiene or that phrase; VLE 'Raugupatis' article cited does not exist (404). Removed.
- **unverified:** Stryjkowski lists Ruguczis among household deities honoured at harvest brewing and baking feasts — MLE says only: god of sour/fermented foods, speckled hens offered. Removed.
- **unverified:** PIE root *reug- / *h1reug- etymology — No opened source; removed.
- **unverified:** Guardian of sourdough in duonkubilis, protector of sauerkraut, beet kvass, soured milk; works alongside Zemepatis to complete the agrarian cycle — Generic elaborations without source; removed (former 'Regional Variants' section).
- **unverified:** Raugupatis as 'Lord of Yeast' guarding sourdough starter; symbols sourdough bread, yeast bubbles, dough bowl (kubilas), vinegar, beer mug, table, barrel — Only the 'raugo pats' explanation is sourced; generic symbols dropped.
- **unverified:** Velius 1996 analysed fermentation deities in the agricultural/social cycle — Attribution not checked/confirmed.

### deity:rasa (merged)

Shortened Section 5 to two sentences with links to /festivals/rasos and /festivals/jani; removed from the page in the process the unverified customs 'rolling in the dew' and 'cattle dawn blessing with songs' (not in VLE Joninės). The rasos festival page lacks two verified details present here: dew gathered by dragging a linen sheet over the meadows, and dew from rye being preferred for face-washing (VLE: Joninės). Page still presents Rasa as a personified daughter of Saulė with detailed visuals (golden hair, silver bowl, wreath, linen sheet) - none of this could be confirmed; recommend a dedicated fact-check of whether Rasa is an attested deity at all. Section 6 links for Dundulienė/Vėlius point to biography pages, not the cited works. The jani festival page does not mention dew at all.

- **unverified:** Rasa washes the face of the Sun each morning; daughter of Saulė (dossier) — No reliable source opened attests a personified goddess Rasa or this motif; VLE 'Saulės dukterys' says nothing about dew. Not added.
- **unverified:** Vėlius analysed dew as bridge between celestial and terrestrial worlds; Barons dainas personify Rasa — Not confirmed in an opened source.
- **unverified:** Symbols flower petal, linen towel; function protection of vegetation; Tribe: all Baltic tribes — Generic dossier metadata, no source.
- **wrong:** VLE: Rasos as encyclopedia support for the festival — https://www.vle.lt/straipsnis/rasos/ is the Vilnius district Rasos, not the festival; replaced with VLE: Joninės.

### deity:ratainica (merged)

Rewrote all three files. Removed from the page as unsourced inventions: Section 3 'iconography' (timber beams, wheel hubs, harness as iconography), Section 5 rites (greasing axles, stable consecration chants, homestead blessings) and 'operates alongside Ūsinis and Dimstipatis' - no source ties these to Ratainyčia. Removed modern scholar names from Sections 1-5. Fixed author name: the 2010 Liaudies kultūra study is by Valteris (William) Jaskevičius (transl. D. Razauskas), not 'Vytautas'. Dropped unopened references Būga Rinktiniai raštai and Kregždys 2012 from Section 6 (could not verify they discuss Ratainyčia); BRMŠ vol. 2 date corrected to 2001 (vol. 1 is 1996). Proposed meta changes: references -> replace 'Vytautas Jaskevičius: J. Lasickio Žemaitijos dievų sąrašas (2010)' with 'Valteris Jaskevičius: Jono Lasickio žemaičių dievai, Liaudies kultūra 2010 no. 5 (transl. D. Razauskas)'; add 'Łasicki, De diis Samagitarum libellus, ed. W. Mannhardt (Riga 1868)' and 'VLE: ratinė'; consider dropping Būga/Kregždys unless verified; BRMŠ vol. 2 year 2001. Summary (meta) still correct ('guardian of horses ... linked to the wagon shed').

- **wrong:** Łasicki records Ratainyčia as a goddess of wheels and carts (pro rotis), invoked for safe travel — Łasicki's actual text: 'Ratainicza equorum habetur deus, ut Walgina aliorum pecorum' - a (male) god of horses; no 'pro rotis', no travel function.
- **wrong:** Mjurė is a Łasicki deity of oxen (pro bobus) — No such name in Łasicki's text (Mannhardt ed. full text searched); appears invented.
- **wrong:** Meilus is a Łasicki deity of goats (pro capris); etymology meilus 'dear/gentle' — No such name in Łasicki; invented. Not added as variants.
- **unverified:** Kremata is protector of pigs guarding against disease — Łasicki confirms Kremata 'porcorum ac suum deus' with fires and beer, but this belongs to the existing kremata page, not ratainica; disease-guarding not in source.
- **wrong:** VLE confirms these figures as specialized minor deities — VLE has no Ratainyčia article (404); no VLE confirmation found.
- **unverified:** Symbols piglet, oxen head, goat horn; category Household/Agricultural — Generic dossier metadata, no source.

### deity:rita-mate (nothing-new)

writesFirstBody=true but no verified fact exists, so no MDX was created (same as nakts-mate). The meta-only entry in part-d.ts (summary citing 'Barons Dainas, Biezais 1972', symbols, invented location) looks unsupported; recommend removing rita-mate. Side finding for nakts-mate (previously nothing-new): Smits does list Nakts mate (and Miega mate) as occurring in folk songs and charms (tautosmenta.lt Smitas_2004 PDF, Ctrl+F 'Nakties mot'), so that page could receive a minimal verified body in a later pass.

- **unverified:** Rīta māte brings the first light and dew, awakens the land and the start of labour — No reliable source found naming this Mother. Checked Smits, Latviesu mitologija (LT translation, full-text search of the mothers), enciklopedija.lv 'latviesu mitologija', lv.wikipedia, several web searches; dainuskapis.lv returned 403.
- **unverified:** The four time-of-day Mothers are 'Four Thresholds of the day' — Appears to be dossier construction.

### deity:rungis (nothing-new)

Could not find Rungis in any reliable source: not in Łasicki's Latin text, not in Mierzyński's edition, no VLE entry, not in the Lithuanian god lists, not in Jaskevičius' Łasicki study. The existing page already avoids the Łasicki claim and instead rests on Narbutt 1835 plus the Latvian Mēslu māte; I did not verify Narbutt and did not edit the page. Reviewer attention recommended: (1) the page's Narbutt attribution is unverified; (2) Section 3 visuals (muscular elder, ash manure fork, leather smock, brown eyes, mossy beard) and Section 5 rites (manure-hauling feast, ploughshare consecration) carry no source and look invented; (3) Section 6 has no '✅ Confirmed (on page)' heading and uses generic homepage links. Consider whether the deity should exist on the site at all. No meta changes proposed beyond flagging the Narbutt reference as unverified. Verified lead for the page's Latvian Mēslu māte material (usable by a reviewer, not added since it does not concern Rungis): Janīna Kursīte, 'Mātes latviešu mītiskajā pasaulē', Darbai ir dienos 11(20), 1999, 71–80 (https://doi.org/10.7220/2335-8769.20.6) records that at the start of sheep-shearing three tufts were cut from the first sheep's forehead and thrown on the ground with 'Še, Mēslu māte, tava daļa, neņem pate ar savu roku' (LBV 1, 406), and that Mēslu māte was linked with human and livestock fertility. The page's version ('first tuft of wool offered into the compost heap', LD 29089-0) differs in detail (thrown on the ground, three tufts, source LBV).

- **wrong:** Rungis is recorded in Jan Łasicki's 16th-century list of Samogitian gods — Searched the full Latin text of Łasicki's De diis Samagitarum (archive.org djvu text of the 1868 Mannhardt edition) and Mierzyński's 1870 Łasicki edition: no Rungis, and no 'fimus' passage. The gods listed there are Kremata, Kirnis, Krukis, Gardunithis etc.
- **wrong:** Łasicki calls Rungis the one who 'lives in the dung' (qui in fimo habitat) and prayers made so that 'dung would be dung' — The Latin phrase is not in Łasicki's text; appears invented by the dossier.
- **unverified:** VLE has an entry on Rungis as a manure deity — vle.lt/straipsnis/rungis/ returns 404; no VLE hit found.
- **unverified:** Vėlius BRMŠ vol. 2 analyses Rungis — No accessible text confirms it.
- **unverified:** Symbols pitchfork / fertile soil; functions protection of manure, fertilization of fields; etymology from rungai — Generic dossier metadata with no source.
- **unverified:** Rungis is a Samogitian/Lithuanian 16th-century deity (region/tribe/period) — No reliable source found for the theonym at all (searched VLE, Wikipedia god lists, Jaskevičius' study of Łasicki's gods, web).

### deity:salaus (merged)

The whole existing page (sweetness/mead god) rested on a fabricated Łasicki quote; rewrote all three files from the verified Łasicki passage and Jaskevičius. Proposed meta changes: epithet -> 'Samogitian helper of men named by Łasicki' (LT 'Lasickio minimas žemaičių žmonių pagalbininkas', LV 'Lasicka minēts žemaišu cilvēku palīgs'); summary -> 'Minor Samogitian deity listed by Jan Łasicki (c. 1582) among beings held to be helpers of men, whose functions were kept from Christians; name possibly from sala "island, clearing"'; altNames: drop Szalawis/Salavijas (unattested); keywords 'Sweetness, Honey-mead, Sacred drinks, Feasts' and symbols and the meadow-location link ('mead brewed from the meadow's honey was dedicated to Salaus') are unsupported - remove; references: replace Praetorius/Fraenkel/Greimas/Barons with Łasicki ed. Mannhardt 1868 (archive.org) and Jaskevičius, Liaudies kultūra 2010 no. 5.

- **wrong:** Łasicki writes 'Salaus pro dulcamine' (Salaus for sweetness), BRMŠ II pp. 576, 592, 604 (existing page + meta) — Łasicki's text gives no function for Salaus; it says the Samogitians do not willingly reveal what these beings do. 'pro dulcamine' does not occur. Removed.
- **wrong:** Etymology from saldus 'sweet' / salyklas 'malt' / salauti / salduvė; Salaus as god of sweetness, honey, mead, malt saccharification (page, meta, dossier) — No source opened supports this; the scholarly etymology found (Jaskevičius) derives the name from sala 'island; village; clearing'. Removed.
- **wrong:** Praetorius (Deliciae Prussicae) described Salaus / mead brewing and malt rites — Praetorius lists a 'Zallus, god of pasture', only tentatively equated with Salaus by Mannhardt; nothing about mead. Removed.
- **unverified:** Alt name 'Szalawis' / 'Salavijas' — Form not found in Łasicki or the commentary; not used.
- **unverified:** Relations with Austėja, Bubilas, Rugutis; golden amber-haired visuals, brewer's attire, kaušas; brewhouse, linden apiaries; first-wort libation (salduvės auka), medukopis, wedding mead blessings; Latvian Bišu māte/Medus māte with LD 30274-0, 30140-0; Greimas pp. 165-178; Fraenkel pp. 757-758 — Invented or unconnected to Salaus in any opened source. Removed.
- **wrong:** Dossier: Skalsa (longevity of food), Vetušis (storm), Šaukstis/Szuksztim (flies) recorded by Łasicki with Salaus 'sweetness' — Łasicki has no Skalsam or Szuksztim; 'Vetustis' is a god of the fields of the Retowo estate (Mannhardt: 'Vetuszis, der Alte'), not a storm spirit. Not used.
- **unverified:** Category Household / Domestic; symbols grain bowl, windstorm, fly, honey cup, infinite jar, sieve — Generic dossier metadata; dropped.

### deity:salna-mate (nothing-new)

Existing en/lt/lv body not edited. WARNING: it asserts 'Šmits documented the folk attitude... with precision' and detailed prayers that could not be verified and look invented; it also has a scholar name in narrative, no 6-section structure, no references, and broken LT/LV. Needs a human decision: remove the page or strip it.

- **unverified:** Salna māte the 'biter' of plants, appearing early spring and late autumn — No reliable source naming Salna māte found (LNE, Kursīte 2013, Kokare, searches).
- **unverified:** Miglas māte / Bangu māte descriptions — Routed to other pages (lietus-mate variants, bangu-mate), not this one.

### deity:samanis (nothing-new)

The deity name 'Samanis' itself could not be found in any primary or encyclopedic source; the only attested moss deities are Łasicki's Kierpiczus and Siliniczus, which the page already presents. Recommend the orchestrator consider whether this page should be reframed under Kerpyčius. Still unverified on the page (left in place): Samanis as legendary giant tied to 'Lake Samanis', all Section 3 visuals (moss mantle, birch-bark staff, green eyes), Section 5 offerings, Purva māte link. Added '✅ Confirmed (on page)' heading in Section 6.

- **wrong:** Łasicki records Samanis as the deity 'who resides in the moss' (qui in musco habitant) — The name Samanis and that phrase do not occur in Łasicki's text (checked archive.org scan); Łasicki's moss gods are Kierpiczus and Siliniczus ('musci in syluis nascentis').
- **unverified:** VLE mentions Samanis as a minor moss deity — No VLE article 'Samanis' exists (404).
- **unverified:** Vėlius analysed specialised nature spirits incl. Samanis — Not confirmed.
- **unverified:** Symbols greenery, damp soil; function protection of forest floor; Tribe Lithuanians — Generic metadata without source.
- **wrong:** Page etymology: Proto-Baltic *sam-ana- related to Slavic *mъxъ and Sanskrit roots — Slavic *mъxъ is not related to Lith. samanos; removed the false cognate in EN (LT/LV versions never had it).

### deity:saukstis (nothing-new)

IMPORTANT: The Šaukstis entry appears to be fabricated. Its sole cited basis ('Szuksztim pro muscis', Łasicki 1582) does not exist in Łasicki's text, and no reliable source for a Baltic deity Šaukstis was found. The existing page (all sections: fly governor, herbal smudging, dairy libations, barnyard sites, 'sambian-pest-altar-field') is therefore unsupported. I did not rewrite or delete the page because no verified content exists to replace it with and removing a page is a decision for the maintainer. RECOMMENDATION: remove the deity (saukstisMeta in src/content/deities/meta/part-d.ts, its index entry, the three MDX files src/content/deities/gods/{en,lt,lv}/saukstis.mdx and the invented location 'sambian-pest-altar-field'), or at minimum strip the false Łasicki attribution from the page and meta summary.

- **wrong:** Łasicki records 'Szuksztim pro muscis' (Šaukstis, god of flies) among Samogitian gods (also the core claim of the existing page and meta summary) — Full Latin text of Łasicki's De diis Samagitarum (Mannhardt–Bielenstein ed., archive.org djvu text, grepped for Szuk-/Sauk-/musc-) contains no such entry; the only 'musci' is SZiniczus, god of moss ('musci in syluis nascentis'). Web searches for Šaukstis/Szuksztis/Szukstis found no scholarly source.
- **unverified:** Etymology from *šukšt- 'to rustle, buzz' (Būga, Kregždys) — No source found; depends on the non-existent attestation.
- **unverified:** Dossier: Skalsa (abundance), Vetušis (storm), Salaus (sweetness/honey) grouped with Šaukstis — Not for this page. Łasicki has 'Vetustis' (a field god of the Retowo estate, Mannhardt: 'der Alte') and 'Salaus' (gloss unclear), not storm/sweetness gods; Skalsa not found in Łasicki.
- **unverified:** Symbols grain bowl, windstorm, honey cup, infinite jar, sieve; functions protection of supplies, pest mitigation — Generic dossier metadata; dropped.

### deity:saule (merged)

Section 5 midsummer customs shortened to one paragraph linking /festivals/rasos and /festivals/jani (fire-wheel kept in the sentence). Festival pages lack a verified detail present on the Saule page: rolling burning fire-wheels downhill at midsummer (enciklopedija.lv Jāņi, Ctrl+F 'ugunsratu') is on neither the jani nor the rasos page. No pavasario-lygiadienis festival page exists, so equinox rites are mentioned without a link. Proposed meta (not edited): add reference 'Elza Kokare: A Survey of the Basic Structures in Latvian Mythology (folklore.ee, https://www.folklore.ee/rl/pubte/ee/bif/bif1/kokare.html)'; altNames could include 'Saulīte'.

- **unverified:** Łasicki records the sun as a primary object of veneration among the Samogitians — VLE 'Saulės kultas' cites only Malalas (1261) and Jerome of Prague; no source found for a Łasicki statement of this kind.
- **unverified:** Saulė rides a chariot drawn by white horses or a silver boat — Sources give golden/yellow horses and a golden boat; white horses and silver boat not confirmed.
- **unverified:** Saulė weaves the fate of men / spins the years of life — Weaving is attested for the Saules meitas (already on page), not fate-weaving by Saule.
- **unverified:** Saulė weeps golden amber when aggrieved — Romantic motif; no folklore source found. (Amber as sun-stone already on page, pre-existing.)
- **wrong:** The western sea is called the 'Apple Garden' — The apple garden is a separate destination on the Sun's path (already on page); Kokare treats it as a star group interpretation, not the sea.
- **unverified:** Austras koks is the resting place of the sun at night and the source of the dawn's light — Kokare confirms the tree name and the Sun resting/rising at trees, but not this specific function; added only the confirmed parts.
- **unverified:** World Tree with roots in the underworld (Vėlių šalis), trunk in the middle world, branches in the heavens — Generic three-tier model not stated in the sources opened for Saule; not added.
- **unverified:** Animals: cuckoo (messenger), goat, lark, rooster (sun-herald); symbols spindle/distaff, golden apple — Dossier metadata without source.
- **unverified:** Epithet 'Saulė Motulė' / 'Mother of the Universe' — Not found; maternal epithets already on page.
- **unverified:** Reconstructed by Ivanov & Toporov as central figure of the Heavenly Family; Bronze/Iron Age layer; etymology *seh2-ol- — Scholar attribution not checked against the original; etymology already on page in the standard form *sóh₂wl̥.
- **disputed:** Some scholars doubt the Sun's major role in official 13th-14th c. Lithuanian religion (VLE) — Confirmed as a scholarly doubt in VLE 'Saulės kultas'; it is a disputed-status point, so reported here rather than on the page.

### deity:saules-mate (created)

index.ts still has Content: () => null for saules-mate; the new MDX must be wired (meta export saulesMate2Meta imported from ../../meta) by the generator/orchestrator. Page is short because verified material is thin. Proposed meta changes (not edited): remove invented symbols and the Jūrmala amber solstice location; summary 'sends the Sun on her journey' wording unsupported; add Kursīte 2013; the enciklopedija.lv/skirklis/Saules māte URL appears not to exist.

- **unverified:** Cosmic parent who sends Saule on her daily journey and welcomes her home; elder guardian — No source.
- **unverified:** Symbol: golden bowl, dawn gate etc. — No source.

### deity:saules-meitas (merged)

Added a short paragraph to Section 1, a new 'Sun's Daughters in Folk Songs' block in Section 2, a jewellery bullet in Section 3 and a Confirmed heading with a VLE row in Section 6 (all three languages). Removed the Section 1 sentence listing modern scholars (Biezais, Smits, Vike-Freiberga, Greimas, Velius) because house rules forbid scholar names in Sections 1-5; their works are still cited in Section 6. Existing older content was kept; some of it is unverified and deserves a later check: the planet list (Indraja, Selija, Ziezdre, Vaivora as Sun's daughters), amber shores (Liepaja, Palanga...), dew-bathing and wreath-casting rites tied to the Sun's daughters, swan/golden-bird forms, Old Prussian 'Saule / meilute'. Jani customs on this page could later be shortened with a link to /festivals/jani; the festival page was not edited.

- **unverified:** Hero must find the 'Apple of the Sun' guarded by the solar daughters (pasakas) — Not found in any opened source; dropped.
- **unverified:** Symbols golden scarf, sunray weaving; functions decorating the sky, patroness of weaving and dowries, symbolizing dawn/dusk — Generic dossier metadata with no source; not added (the page already had weaving/dowry items, left untouched).
- **unverified:** Etymology *saul- + *meit- — Trivial compound; no etymological source opened; nothing added.
- **wrong:** VLE describes the Daughters of the Sun as an archaic Baltic and Indo-European group — VLE article treats them as beings of Latvian mythology; only Puhvel's view that they may be part of the oldest divine-twin mythologeme is given. Not added as stated.
- **unverified:** Dossier LT: Biezais analyses them as part of the heavenly family; they patronise spinning and weaving — Biezais text not opened; no addition.

### deity:sietynas (merged)

Kept all existing content. Concerns for a later cleanup (not changed, not proven wrong but unsourced): Section 1 names scholars/sources in prose (house rule says Sections 1-5 source-free); Section 3 visuals (silver sieve, starry azure cloak, crystalline gaze, blond riders) look invented; 'sieve divination at winter solstice', 'Perkunas sifts rain through Sietynas' and the Kulionys site claim lacked confirmation in sources opened. Existing Section 6 links to tautosmenta.lt and lituanistika.lt root pages are not real citations. The VLE URL vle.lt/straipsnis/sietynas/ is a chandelier article; vle.lt/straipsnis/plejades/ (cited) is the right one. Proposed meta reference: Klimka, L. 'Sietyno teka ir 7 broliai miegantys', LRT.lt 2020-07-12.

- **unverified:** Lasicki mentions celestial bodies under the name 'Sietin' as objects of veneration — No such name found in Lasicki; dossier attribution looks invented. The existing page's general Lasicki bullet was left as is but is itself weakly supported.
- **unverified:** Velius analysed Pleiades labels and their link to the thunder-god complex (1996) — Not found.
- **unverified:** Sietins as 'heavenly gardener' guarding crops; its autumn appearance announces Velu laiks (LV dossier) — Not found in any opened source.
- **unverified:** Metadata: Tribe 'All Baltic tribes', Period 'Ancient origins to present', Function 'agricultural timekeeping' — Generic dossier metadata; timekeeping function already on page.
- **unverified:** Perkunas forged the sieve / uses it to filter rain into fine drops — Not found. The related legend of the devil stealing the sieve (from Norkus/Perkunas or from Mary, retrieved by Perkunas) IS confirmed and was added.

### deity:silinytis (nothing-new)

Łasicki attestation (with Kierpiczus, moss) is already on the page, confirmed against the archive.org Latin text. Existing embellishments on the page (garb of pine needles, first-berry offerings, sacred pine taboos) have no source and merit a later fact-check.

- **unverified:** VLE confirms Šilinytis as a forest deity of the šilas — No VLE entry found.
- **unverified:** Vėlius assigns specialised guardians to oak, pine, cherry; pine branch/cone symbols; aromatic-sand sovereignty — Generic; no source.

### deity:skalsa (merged)

Corrections: the existing statement that Praetorius saw 'Prussian and Lithuanian households' revere Skalsa was made precise (Lithuanians, also Nadruvians, Skalvians, Samogitians); the existing rite 'three loaves into the corners of the main grain bin' was corrected to three loaves in each bin, baked fresh yearly, with the recorded wish. Added the localised 'Confirmed (on page)' heading to Section 6 with VLE citations. Existing page material that I could not verify and that should be fact-checked later (kept per house rule): Gausa mate / Sata mate parallels with LD numbers, relations to Dimstipatis/Pagirnis/Gabjauja, twin hazelnut and other symbols, table libations and taboos, the LKZ and BRMS page citations and their Ctrl+F phrases. Proposed meta change (part-d skalsaMeta, not edited): summary should say she is a Lithuanian goddess reported by Praetorius (also Brodowski, Ruhig) rather than generic 'Baltic numen'; add reference 'VLE: Skalsa (https://www.vle.lt/straipsnis/skalsa/)'; tribe could list Lithuanians, Nadruvians, Skalvians, Samogitians. The dozinkos festival page already has the skalsa cry; nothing missing there.

- **wrong:** Lasicki records Skalsam (longevity of food), Vetuszim (storm), Szuksztim (flies) and Salaum (sweetness) among Samogitian minor gods — Lasicki's text (Mannhardt ed., archive.org) contains no Skalsam, Szuksztim or Vetuszim; Salaus appears only as a bare name in a list without any gloss. Skalsa's sources are Praetorius, Brodowski and Ruhig (VLE).
- **unverified:** Vetusis as a storm/shaking-wind spirit; Sauksis as deity of flies; Salaus as deity of sweetness/honey and mead — No source found; Jaskevicius treats Salaus as an unknown deity with only speculative etymology (possibly from sald- or 'village, islet'). Not added to any page.
- **unverified:** Velius (1996) and VLE treat these as a household 'micro-pantheon' of specialised minor spirits — VLE Skalsa article says nothing of the kind; attribution appears fabricated.
- **unverified:** Symbols grain bowl, windstorm, fly, honey cup, infinite jar, sieve — No source.

### deity:slaitis (nothing-new)

No dossier claim could be confirmed. IMPORTANT for the orchestrator/human review: the existing Šlaitis page rests on a Łasicki attestation ('Szlaitym pro declivitate') that I could not find in two full-text editions of Łasicki (Mannhardt 1868 with alphabetical index; Mierzyński 1870), and no reliable source (VLE, Wikipedia list) knows a deity Šlaitis. The figure appears to be fabricated or a confusion with Łasicki's Szlotrazis. Its Sections 2–5 (plowing libations, slope stones, harvest offerings, river-bluff sites) are equally unsourced, and the relation 'Upinis / Srutis (river and stream current spirits)' is wrong for Srutis (a god of colours/dyes in Łasicki). I did not edit the page because correcting it would empty every section; recommend removing the page (and slaitisMeta / index entry) or rewriting it as a Szlotrazis entry after verification.

- **wrong:** Łasicki records 'Szlaitym' (hillside) among the Samogitian gods (dossier); existing page: 'Szlaitym pro declivitate' — Neither Łasicki's Latin text with Mannhardt's commentary and alphabetical index (De diis Samagitarum libellus, 1868, archive.org full text) nor Mierzyński's 1870 edition contains Szlaitis / Szlaitym / 'declivitate'. The nearest Łasicki name is Szlotrazis (Šluotražis, linked with šluota 'broom', no function given). No encyclopedia or academic source found for a deity Šlaitis (VLE, en Wikipedia list of Lithuanian gods: no entry).
- **wrong:** Srutis is the deity of the flowing river current — Łasicki: 'Srutis, et Miechutele, colorum dij sunt' (gods of colours/dyes); Mannhardt glosses Srutis as goddess of green dye plants. Relevant to the Šlaitis page's 'Upinis / Srutis (river current spirits)' relation.
- **unverified:** Algis an angelic messenger; Prigirstis 'the Listener' who hears whispered prayers — Łasicki does say 'Prigirstitis hic est, qui murmurantes exaudire putatur'; not relevant to the Šlaitis page (other beings, other targets).
- **unverified:** Symbols (hillside slope, river ripple, message scroll, whispering lips); category household/nature spirit; Vėlius 1996 and VLE analyses — Generic dossier filler; no source.

### deity:slogute (merged)

Old page lacked the 6-section structure entirely (free prose + Lietuvēns variant) and contained several unverified/incorrect claims; rewrote all three files in the 6-section creature structure (with the 'Regional Variants' Lietuvēns subsection used by sibling creature pages, e.g. kaukas). PROPOSED META (part-b.ts sloguteMeta): altNames add 'Slogutis, Sloga, Slėga' (lt 'Slogutis, Sloga, Slėga, Lietuvēns'); remove any 'Marė' if present; references: add Skujytė-Razmienė 2017 (Tautosakos darbai 54: 70-90) and Šmits, Latviešu tautas ticējumi (1940-41; lietuvēns 17505, 17508, 17521); tribe: Lithuanians / Latvians. Festival page usindiena already has the lietuvēns crosses; nothing to report missing.

- **unverified:** Alternative name Marė — Source links Lithuanian morė to laumė (Kerbelytė), not to slogutė. Removed.
- **unverified:** Iron objects (knife, scissors, iron ring) near the bed repel her because iron breaks spirits' paralysis — Only a narrative with a knife stuck in a board is attested; the general iron-repels rule removed.
- **unverified:** Blessed herbs under pillow, cross on bedpost/doorframe/window at night, prayer before sleep (Lithuanian and Latvian) — Not found in the sources opened; only rooster-blood lietuvēns crosses on doors at Ūsiņi are confirmed. Removed.
- **unverified:** Lietuvēns enters through keyhole or crack in the wall — Not found; removed.
- **unverified:** Lietuvēns is the soul of an unbaptized infant, a suicide, or someone murdered and left unburied — Šmits entries quoted give murdered children, evil women, witches; suicide/unburied not confirmed. Unbaptised infant is attested for Lithuanian slogutis only.
- **wrong:** Šmits documented Lietuvēns in a 1918 survey with dozens of testimonies (ruined horses, cold presence) — Šmits' Latviešu tautas ticējumi appeared 1940-41; the 1918 survey and testimonies appear invented. Removed.
- **unverified:** Dossier: Slogutis male 'Oppressive Spirit', symbols (heavy stone, iron needle, crossed shoes, mirror), 'testing the sleeper's spirit', 'All Baltic tribes' — No source; not added.
- **unverified:** Dossier: Vėlius 1996 analysis of 'nightmare spirit complex'; VLE entry on Slogutis — VLE URL returned 404; not cited.

### deity:smok (merged)

Old page content replaced (Praetorius/Prussian claims unsupported). Meta (deities/meta/part-e.ts) still asserts them: epithet, summary, references, period, keywords, locations should be rewritten as Lithuanian folklore smakas (VLE drakonas; Witczak 2016 https://czasopisma.pan.pl/Content/82632), or the entry removed.

- **unverified:** Old Prussian lake dragon recorded by Praetorius (1690) in Pomesania/Pogesania guarding underground gold, demanding tribute (old page and meta) — No source found; dossier itself says Smok is not in any Prussian source. Removed from page.
- **unverified:** Smok guards amber / personifies the Baltic Sea; symbols amber, waves, serpent coil — Dossier only; no source.

### deity:sovijus (merged)

Old en/lt/lv pages were largely wrong (LT lacked diacritics, LV was garbled); all three rewritten in 6 sections. Proposed meta changes (part-b.ts sovijusMeta): summary en/lt/lv is wrong ('descending nine times through the gates until his sons finally burned his body') - suggest 'hunter whose son tries burial in earth and in a tree before burning him, founding cremation'; description of Kernave location and gallery are unsourced; add references VLE Sovijus, VLE Sovijaus mitas.

- **wrong:** Existing page: recorded in the Hypatian Chronicle — It is an insertion in the Russian redaction of the Malalas chronicle (1261). Fixed.
- **wrong:** Existing page: killed nine boars, ate them and could not sleep — One boar, nine spleens eaten by his children. Fixed.
- **wrong:** Existing page: a gate guardian asks at each gate what he brought; nine gates = nine afterlife layers — Not in the text. Removed.
- **unverified:** Existing page: cremation confirmed by archaeology — Not sourced; removed.
- **wrong:** Dossier: First Mortal to return; chose fire because burial was cold or claustrophobic — The text has worms, reptiles, bees and mosquitoes; no return as first mortal.
- **disputed:** Name etymology (PIE sun root, etc.) — VLE and Lemeskin give competing explanations; left off page.

### deity:spidola (merged)

IMPORTANT meta fix (deities/meta/part-e.ts spidolaMeta): epithet and all three summaries say daughter of Burtnieks and 'flies on a dragon' - wrong: daughter of Aizkrauklis, flies on a log. symbols 'Flying dragon, Amber crystal, Rune scroll' and materialLegacy 'Amber crystal amulets, Rune-engraved silver rings' are invented; location 'Burtnieks Sunken Castle ... Spīdola's father' wrong (use Aizkraukle). keywords 'Burtnieks' -> 'Aizkraukle'. references: replace enciklopedija.lv entry (unverified) with Wikisource, Gutenberg #17445, kulturaskanons.lv.

- **wrong:** Daughter of Burtnieks (was on page) — Epic: daughter of Aizkrauklis; Laimdota is Burtnieks' daughter.
- **wrong:** Flies on a dragon (was on page) — She flies on a hollowed oak log; a dragon is only said to be fed by the old witch.
- **unverified:** Represents secrets of the underworld Velns/Pikuls — Pikuls not in the epic.
- **wrong:** Symbols magic serpent, mirror of truth — The mirror is Staburadze's, used against her.
- **unverified:** Role Sovereign Sorceress / Guardian of the hero — Dossier gloss.

### deity:spindulys (nothing-new)

The page was not edited because no dossier claim could be confirmed. Warnings: (1) The existing en/lt/lv spindulys.mdx files do not follow the mandatory 6-section structure. Each is a three-paragraph essay that names Beresnevičius and Dundulienė in the prose, contains a garbled phrase ('eight-pointed star (sold to the sun)'), and has no Section 6. (2) No reliable source attests Spindulys as a mythological being, so it may not deserve a deity page. The meta summary's claim that it is 'identified with the Daughters of the Sun' rests only on Šmits's reading of the Saules meitas as rays (VLE 'Saulės dukterys'). That fact could go on a Saules meitas page if one exists. Recommend a human decision: either restructure the page around that one verified point or retire it.

- **unverified:** Spindulys / Saules stars is a personified ray of the Sun, a messenger of Saulė (overview) — No reliable source treats the sun's ray as a named mythological figure. The only related verified point is that P. Šmits interpreted the Latvian Saules meitas (Daughters of the Sun) as sunlight or rays falling into the sea at sunset (VLE 'Saulės dukterys', https://www.vle.lt/straipsnis/saules-dukterys/). That is a point about Saules meitas, not about a deity Spindulys.
- **unverified:** Beresnevičius (2004) explores minor solar manifestations / personified light rays — Attribution not located.
- **unverified:** VLE mentions personified names of the Sun's rays in folk poetry — No such VLE text found.
- **unverified:** Folk tales of how the sun got its rays and used them to pull water from the sea (like Vaiva) — No source.
- **unverified:** Dundulienė discusses solar symbols in folk art (swastikas, rosettes) as representations of the sun's rays — Not checked in Dundulienė itself; no online confirmation found.
- **unverified:** Animals lark, butterfly; functions delivering solar blessing, waking nature, messenger of the Sun; etymology *spind- 'shine' — No source. The etymology is only the common noun spindulys 'ray'.

### deity:srutis (merged)

Old page was built on a false attribution ('Srutim pro flumine'). Rewrote all three files with the correct Łasicki gloss (deity of colours / wool dyeing, paired with Miechutelė). PROPOSED META CHANGES (part-d.ts srutisMeta): epithet en 'Deity of Colours and Wool Dyeing' / lt 'Dažų ir vilnų dažymo dievybė' / lv 'Krāsu un vilnas krāsošanas dievība'; summary to match (Łasicki c.1582/1615: Srutis and Miechutelė, gods of colours worshipped by those seeking wool dyes in forests); altNames en 'Szrutis' -> 'Srutis'; keywords/symbols: replace river/mill items with 'Dyeing', 'Wool', 'Dye plants', 'Yarrow'; remove location 'samogitia-stream-crossing' (invented ford site) or replace with none; references: replace Praetorius/Kregždys/Vėlius 1983/Barons LD entries with Łasicki (Mannhardt–Bielenstein ed.) and Jaskevičius 2010 (Liaudies kultūra 5). Gender: Łasicki uses masculine 'dii', Jaskevičius and the 19th-c. commentary treat Srutis as a goddess; pages use neutral 'deity'. A Miechutelė page does not exist.

- **wrong:** Łasicki records 'Srutim pro flumine' / Srutis as numen of the river current — Łasicki's actual text calls Srutis (with Miechutelė) a god of colours/dyes. The whole river-current identity on the old page and in the dossier was false; page rewritten.
- **wrong:** Visuals: fluid male figure with foam-white hair, greenish-blue eyes, reed garments, mill paddle, river stone — Invented; removed.
- **wrong:** Rites: wreath/bread/coin offerings into rapids, miller's first-flour libation, prohibitions against shouting at rapids; protector of fords and millers — Invented on the basis of the false river identity; removed.
- **wrong:** Relations with Upinis, Ežerinis, Bangpūtys, Jūras māte, Ūdens/Upes māte; LD 30842, 30855 — Depend on the false river identity; removed.
- **unverified:** Ališauskas 2012 pp.112-128 and Fraenkel pp. 886-887 page references; BRMŠ II pp. 576, 592, 604 — Not opened; removed from Section 6.
- **unverified:** Dossier: Algis messenger, Prigirstis listener, Šlaitis hillside spirit — Belong to other pages (Algis and Prigirstis are in Łasicki but not relevant to Srutis); not added here.

### deity:sumpurnis (nothing-new)

No MDX change. Existing en/lt/lv pages have 5 sections with non-standard headings and name sources in the narrative; they should be restructured into the 6-section format in a separate fact-check pass. Verified leads for that pass: Smits, Latviu mitologija (tautosmenta.lt PDF, Ctrl+F 'sunburniai'): dog-headed people who track by scent, are escaped by putting bast shoes on backwards and strewing ash, cannot look up so people climb trees; valoda.ailab.lv/folklora/ticejumi/sumpurni.htm (28985-28993).

- **unverified:** Symbols: dog's head, leafy forest cloak, single eye; lives in deep forests and attacks travellers — Not rejected as false: already on the page (dog head, leaf clothing, one eye, man-eating), so nothing to add.

### deity:sutartiniu-dievaiciai (merged)

Correction worth flagging: existing Section 3/5 bullets say sutartinės were performed 'exclusively' by female ensembles with instruments accompanying them; VLE states women sang/danced and men played instruments - I added the verified bullet but left the existing wording; a later pass should soften 'exclusively' for the instrumental side. Many existing page items remain unverified (darna concept, seasonal taboos, white nuometai, Latvian Totari/Kaladū parallels, 'Lado' etc. listed as sacred vocables). Meta proposal: add VLE Sutartinės as reference with the facts above.

- **unverified:** Lado/Ladina is a goddess of fertility, harmony or the Sun — No reliable source opened; VLE treats refrains as sound-words, some asemantic.
- **unverified:** Tatato linked to the rhythmic striking of the heavens / Perkūnas — No source; looks invented.
- **unverified:** Greimas analyses refrains as divine monikers (Tautos atminties beieškant, 1991) — Not checked in the book; not used.
- **unverified:** Etymology *lad- 'order/harmony', *tat- 'rhythmic striking' — No etymological source.
- **unverified:** Functions: summoning divine presence, aligning with cosmic rhythm; Period: Proto-Baltic origin — Interpretive/generic metadata without source.

### deity:sutvaras (merged)

Fixed a wrong attribution: removed 'Lasicki likewise includes Sotwaros' (Section 1) and the Lasicki citation bullet (Section 6) in all three languages. Proposed meta changes: meta.summary (en/lt/lv) and epithet claim Lasicki recorded Sutvaras as 'creatorem' — wrong, should say Stryjkowski (1582) records Sotwaros as god of all cattle, offered mottled capons; references should drop Lasicki and add Beresnevicius, Mitologijos enciklopedija t. 2 (1999). Meta location 'samogitia-creator-mound' and Section 4 'Sacred Creation Mounds', Section 3 'potter's hand' and Section 5 'enclosure blessings with embers' / 'first milk at Jurgines' are unsourced and worth review.

- **wrong:** Lasicki records Sutvaris/Sotwaros as the 'Creator' (creatorem) invoked by the Samogitians — Sotwaros is a Stryjkowski name (Beresnevicius 1999: 'M. Strijkovskio minimas'); not found in the full text of Lasicki's De diis Samagitarum (archive.org 1866 edition). Removed the page's sentence and Section 6 bullet claiming Lasicki lists Sotwaros.
- **disputed:** Sutvaras is a major cosmogonic creator deity / 'Divine Shaper' of the physical world — Only a possible etymological reading (euphemism for supreme God); the only attestation is as a livestock god. Not added; existing 'Demiurgic Shaper' bullet left but should be toned down.
- **unverified:** Velius analysed creator-agents like Sutvaras; VLE confirms Sutvaras as cosmogonic deity — VLE /straipsnis/sutvaras/ returns 404; nothing found.
- **unverified:** Symbols: sprout, orderly lines, potter's wheel; function ordering and creating the world — Generic dossier inventions; dropped.
- **disputed:** Etymology *sutverti (to create/shape/form) — One of two possible etymologies; page now presents both as unresolved.

### deity:sventaragis (merged)

Rewritten into 6 sections in three languages. Proposed meta changes (part-e.ts sventaragisMeta): location significance calls it 'the central cremation sanctuary ... established by Duke Sventaragis' as fact - soften to 'according to legend'; symbols (Horn) and materialLegacy (urns, belt fittings) are unsourced.

- **unverified:** Dossier: Guardian of the royal flame — No source for Sventaragis as flame guardian.
- **wrong:** Existing page: burned with horses and weapons — VLE lists horse, servant, greyhound, falcon, claws; weapons not mentioned.
- **disputed:** Existing page: Vaitkevicius confirms the Cathedral Square site was an archaic pagan fire and burial landscape — Historians generally treat the legend as fiction and the pagan-temple question is debated; removed with the reference.

### deity:swayxtix (merged)

Moved the modern-scholar list out of Section 1 (house rule: no scholar names in Sections 1-5) into Section 6 as 'Further scholarship'; added the localised Confirmed heading. Existing unverified items kept but suspicious and worth a later audit: Sections 3-5 'dawn/sunrise invocations', 'seasonal bread offerings', 'sunrise sanctuary ridges', and the Lasicki bullet in Section 1 (VLE does not list Lasicki). Proposed meta: add Bretkunas 1588 / Praetorius to references if not present; VLE Svaikstikas as a reference.

- **unverified:** Simon Grunau (1529) mentions Swayxtix as god of light and clarity — VLE lists 1530 synod, Sudovian Book, Stryjkowski, Bretkunas, Praetorius; Grunau not named. Grunau's triad is Patollo/Potrimpo/Perkuno.
- **disputed:** Associated with the morning star; star god — VLE: Brodowski/Ruigys star-god hypothesis is unconfirmed (Prussian 'star' is lauksnos). Only Praetorius' 'fixed stars' wording added as an attestation.
- **unverified:** Symbols glowing flame, star-burst, golden spear; animals white horse, eagle — No source.
- **unverified:** Function 'spiritual clarity'; ritual fire as reflection of his light; likeness to Auseklis — Dossier only.

### deity:tavalas (merged)

Page rewritten: the existing page rested on a misquotation and the dossier's fabricated 'fortitudinis' gloss, so the strength/forge/boundary narrative was removed as wrong. Also replaced dokumen.pub links (pirated copy) with the archive.org Mannhardt edition. Proposed tavalasMeta changes (not edited): epithet/summary should say 'author (giver) of faculties - abilities and means' instead of strength; drop strength/forge/boundary symbols and the 'samogitia-strength-mound' location if it is based on the same reading; references: Lasicki 1615 / Mannhardt ed. 1868 (archive.org), Jaskevicius Liaudies kultura 2010 no. 5, BRMS vol. 2 (2001 - existing page said 1996, which is the year of vol. 1); remove Beresnevicius/Greimas/Kregzdys unless verified.

- **wrong:** Lasicki: Tavalus 'qui fortitudinis praeest' (god of strength) - dossier and brief — Lasicki's Latin text reads 'Tawals Deus, auctor facultatum'; nothing about fortitudo.
- **wrong:** Existing page quote 'Tawals deus, qui facultatum auctor existimatur' — Not the wording of the text; corrected to 'Tawals Deus, auctor facultatum'.
- **wrong:** Existing page: deity of physical strength, endurance, forge/craft prowess and land boundaries (ezios); hammer/anvil, boundary boulders, tabalai as symbols; habitats smithies, boundary stones, hillforts; rites: solstice tabalavimas, boundary-stone offerings, pre-labour invocations — All built on the false 'strength' reading; no source ties any of these to Tavalas. Removed.
- **unverified:** Existing 'Tavalis' variants section: link to tevas 'father', patrimony, communal mutual aid, winter talkos — No source; removed (the non-standard extra section is also gone).
- **unverified:** Beresnevicius: Tavalas = hypocoristic of the smith Teliavelis (dossier + existing page) — Only English Wikipedia repeats it; Beresnevicius text not opened. Removed with the Hypatian Chronicle / Latvian Debesu kalejs (LD 33729) parallels that depended on it.
- **unverified:** PIE *teu-/*tewe- 'to swell, be strong', Skt tavas- (dossier/existing page) — No source opened.
- **unverified:** Greimas linked the name to tabalai — The tabalas reading is confirmed from Jaskevicius, not Greimas; Greimas/Kregzdys citations removed.
- **wrong:** VLE mentions Tavalas as god of strength linked to the smith god — vle.lt/straipsnis/tavalas does not exist (404); VLE Lasicki article does not discuss him.
- **unverified:** Velius discussed Tavalas in a secondary tier of functional deities — Not checked; BRMS vol. 2 kept only as edition reference.
- **wrong:** Symbols clenched fist / iron bar / shield; function protection of boundaries — Invented; dropped.

### deity:teliavelis (merged)

Removed the non-standard 'Regional Variants & Alternate Names / Kalvelis' block (en/lt/lv) that sat between Sections 5 and 6: it repeated Section 1 data and added unverified claims (Perkūnas's weapons, stars, Aušrinė, metallurgy) and stated a contested etymology as fact, contradicting Section 1. Its one verified element (Malalas quote) was moved into Section 1. Also depersonalised the etymology sentence in Section 1 (removed scholar names from Sections 1-5 per house rules; names remain in Section 6). Kalvelis and Debesu kalējs remain covered in Section 2. A full re-check of LD 33728-33731 numbers in Section 6 was not possible (dainuskapis.lv fetch blocked).

- **unverified:** Teliavelis/Kalvelis forged the axe and hammer (weapons) of Perkūnas — Not in VLE or lt.wikipedia Teliavelis; no scholarly source found. Removed from the old 'Regional Variants' block.
- **unverified:** Sparks from his anvil became the stars / he forged the stars and the Morning Star (Aušrinė) — No source found; removed from page.
- **disputed:** Etymology tel- (earth) + vel- (spirit) stated as fact; kal- 'to hammer' — VLE lists competing readings (Brückner road god, Vėlius earth god, Toporov Scandinavian loan); page keeps the etymology as unsettled.
- **unverified:** Cultural hero comparable to Ilmarinen / Hephaestus; Region Prussia; Tribe all Baltic; Proto-Baltic origin; horse as steed of the smith — Dossier metadata with no source; not added.
- **unverified:** 'Master of metallurgy and transformation', 'armorer of the thunder god' functions — Removed with the 'Regional Variants' block.
- **unverified:** Folk legends of a giant smith hammering mountains and creating stars (Basanavičius) — Only Būga's 'kalvis milžinas galiūnas' (sun-forging) is confirmed and already on page.

### deity:tiruma-mate (nothing-new)

Page not edited: no new confirmable fact. WARNING: the existing page contains likely fabricated material - the daina 'Tiruma matite, zelta kurpitem...' (LD 7729-0), golden shoes/amber apron iconography, Einhorn documenting Lauku mate with libations, Biezais 1972 Ctrl+F briefs - with Section 6 links to generic pages. Recommend a full fact-check pass; candidate verified line for a future edit: Lauka mate 'Mother of the plough-land', worshipped at ploughing time (Jordan, Dictionary of Gods and Goddesses, 2nd ed. 2004, p. 172).

- **unverified:** Tiruma mate (or Lauka mate) is the goddess of the plowed field, invoked at the start of the agricultural year to bless the seeds and at harvest to receive the last sheaf — Dossier agri_animal_mates.md lines 21-23. Only secondary English dictionaries (Lurker 2004; Jordan 2004, via en.wikipedia Mahte) say Lauka mate was worshipped at ploughing time; they do not equate her with Tiruma mate. The page already carries Lauka mate as alt name and the last-sheaf motif.
- **unverified:** Symbols: plow, seed-bag, last sheaf of grain — Generic dossier metadata, dropped.

### deity:udens-mate (nothing-new)

All dossier leads either already on the page or unverifiable. The existing page carries many unverified details and scholar names in Sections 1-5 (pre-existing, not part of this merge); a full fact-check pass is recommended.

- **unverified:** Purva mate (Mother of Bogs), a dangerous owner of the swamp where people are led astray — No reliable source found (searches of LNE/folklore material and 'purva mate' ticejumi returned nothing); not added to the Variants list.
- **unverified:** Avotu mate / Ezeru mate as springs/lakes mothers — Page already lists Avota mate and Ezera mate (pre-existing); no new verified detail found, nothing added.
- **unverified:** Putnu mate governs bird migration and nesting — Not a water mother and no source found.
- **unverified:** Upes mate associated with life transitions and the soul's journey — Dossier interpretation; no source.
- **unverified:** Women brought beads, coins, woven ribbons to riverbanks to keep water pure — Similar offerings already on page (pre-existing); dossier adds nothing new.

### deity:ugniazaltis (merged)

Edited Section 1 (16th-century bullet corrected to what Lasicki actually says), Section 2 (new bullet with Praetorius' fiery-headed serpent-dragon aitvaras pursued by perkunas, and the snake-like flight), and Section 6 (Confirmed heading, Lasicki row, corrected Velius 1977 row) in en/lt/lv. Important: I could not find any scholarly attestation of a being called 'Ugniazaltis' or 'ugninis zaltys' (not in Velius 1977, not in VLE). The page appears to merge the household zaltys cult with the fiery aitvaras; the orchestrator/owner should consider whether the page should exist or be folded into aitvaras/zaltys pages. Other unverified items kept per 'keep unless wrong' but likely invented: golden scales and flame crown, yellow ear crescents, kernave-fire-snake-hearth location, barrows with perpetual fire, Gabija hearth formula, remaining Section 6 rows for Velius 1983 ('ugniazaltis'), Dunduliene 1985 and Basanavicius 1903 with Ctrl+F 'ugninis zaltys' (probably false briefs, not checked). Proposed meta: references add Lasicki (archive.org Mannhardt ed.) and Velius 1977 (tautosmenta PDF).

- **wrong:** Ugniazaltis / 'ugninis zaltys' is a recognised being; Velius 1977 Ctrl+F 'ugninis zaltys' — Full text of Velius 1977 has no 'ugninis zaltys' or 'ugniazaltis'; web searches found the term only in non-scholarly sites. The old Section 6 brief was replaced with real evidence phrases. The being itself looks like a modern construct (see notes).
- **wrong:** Lasicki and Jesuit reports: sacred snakes (szalti) kept near the hearth and fed bowls of sweet milk — Lasicki says snakes kept under the stove / in the table corner and fed the household's dishes once a year; no milk there. Section 1 bullet corrected. (Section 5 milk-libation item was left; VLE 'zalcio kultas' also does not mention milk - it names roosters and chicks.)
- **wrong:** Ugniazaltis is a herald or manifestation of Perkunas carrying lightning into the house — The only verified link is the opposite: Praetorius says perkunas persecutes the fiery-headed aitvaras. Not added.
- **unverified:** More aggressive than the household Pagirinis; companion/guardian of Gabija; omen of destruction or blessing — No source; not added.
- **unverified:** Velius 1983: mediator between celestial fire and subaquatic snake realms; Dunduliene 1982: serpent as fire-guardian; VLE: fiery snake linked to hearth and lightning — Not found; VLE 'zalcio kultas' mentions neither fire nor Perkunas. Not added.
- **unverified:** Basanavicius: flying snakes glowing at night bring grain or gold — Basanavicius not opened; the flying-wealth-bringer is the aitvaras, already on the page.
- **unverified:** LV dossier: Ugunskrusts / fiery zalktis as prototype of the Puķis — No source; dropped.

### deity:upes-mate (nothing-new)

The dossier section (nature_mates.md lines 18-20) contains nothing that is not already on the page, and none of it could be confirmed. The existing upes-mate page (en/lt/lv) is a single essay without the mandatory 6-section structure, names Šmits in the prose, and carries unverified claims (ribbon/bead offerings at riverbends, women as primary worshippers, life-transition symbolism). It was left untouched because restructuring it would require a full fact-check pass beyond this merge; recommended follow-up: rebuild into 6 sections and drop anything unconfirmed. Meta summary also cites sources inline ('Barons Dainas, Šmits 1918').

- **unverified:** Ūdens māte governs freshwater in general while Upes māte is specifically the mother of flowing river water — Already the premise of the existing page; searches (LNE, dainuskapis.lv, Šmits) returned no source text describing Upes māte's specific domain; dainuskapis.lv returned 403. Nothing new to add.
- **unverified:** Latvian women brought beads, coins or woven ribbons to riverbanks to ensure the purity of the water — No source found; the page already carries a similar (also unsourced) ribbon/bead offering passage.
- **unverified:** Upes māte is associated with life transitions, flowing water representing the passage of time and the soul's journey — Dossier interpretation; no source found. Same verdict as in the deity--udens-mate report.
- **unverified:** Symbols: spring-well, riverbend, silver water-droplets — Generic dossier metadata with no source.

### deity:upinis (merged)

Fixed wrong attribution on page (Łasicki -> Stryjkowski) in all three languages and removed the fabricated Latin quotes; Section 6 restructured with '✅ Confirmed (on page)' heading. Existing unverified page items (fishermen's libations, ford invocations, Latvian Upes/Ezera/Avota māte parallels, sacred fords) were left in place but not verified — candidates for a later fact-check. Meta proposal: add altName 'Upnis'; period should cite Stryjkowski 1582 (not Łasicki); references: VLE Upinis + Mannhardt-ed. Łasicki. VLE also notes Narbutas's goddess Upinė, considered unfounded by most scholars — not put on page.

- **wrong:** Łasicki records Upinis ('Upitrum', 'pro fluminibus') / page's Latin quote 'Upinis fluuiorum, huic porcellum candidum immolant, vt fluat aqua pura' — Upinis is not in Łasicki's Latin text (checked archive.org scan); the god and the white-piglet offering come from Stryjkowski per VLE and Mannhardt. Fabricated quote removed from page.
- **wrong:** Ežerinis historically 'Aszarinis'; Łasicki 'pro lacubus' — Łasicki's form is 'Ezernim lacuum Deum'.
- **unverified:** Šulninis recorded alongside as 'Szullinnys fontium' — Latin quote not found; Mannhardt mentions a well-god 'Szullenys' from another author. Removed the quote from Section 1; existing Section 2 mention of Šulninis kept.
- **unverified:** Upinis protects travelers, controls fish and water levels; symbols lake ripples, water lily — No source states these.
- **unverified:** Latvian equivalents Ūdens māte / Jūras māte (dossier) — Not checked/confirmed for Upinis specifically.

### deity:usins (merged)

Section 5 detailed Ūsiņdiena customs shortened to a summary with a link to /festivals/usindiena (festival page already covers rooster, blood in oats, crosses, first pieguļa, pantāgs, egg customs). Detail dropped from the deity page and not explicitly on the festival page: pantāgs' first spoonful poured into a stake or axe-helve hole (festival page has 'bored hole under a stone' — similar). Festival page lacks: Stender 1783 bee-god record. Proposed meta: add altNames variants 'Ūsenis'; add reference 'Blažek, V. 2012, Latvian Ūsiņš “bee-god and patron of horses”, Baltistica XLVII(2): 359-366' if not present.

- **unverified:** Fabricius (1610) first mentions 'Usching' as horse god; 'one of the oldest recorded deities (Fabricius 1610)' — Blažek gives Stribingius 1606 as the first information; no Fabricius attestation found.
- **unverified:** Depicted as a youth riding a gray or golden horse — Gray horse already on page from dainas; 'youth' and 'golden horse' not confirmed (dainas address him as 'old father').
- **wrong:** Šmits 1926 analyses Ūsiņš as a sky deity of light and fertility — Per Blažek, Šmits 1926 favoured a German loan origin; the light-god reading goes back to Auniņš/Biezais.
- **unverified:** Symbols: cross of horseshoes, yellow flowers, golden horse; 'Guarding bees' as a function — Horseshoe cross and yellow flowers not found. Bee link added only as the documented 1783 record; the bee-god role is contested (Ūziņš vs Ūsiņš in 19th-c. materials).
- **disputed:** Etymology from 'dawn' stated as fact — Presented on page only as one of several competing proposals.

### deity:vadatajs (nothing-new)

Page already carries the verified content (unseen being, restless dead, turning clothes); no MDX change.

- **unverified:** Symbol: circle-path; victims walk in circles until exhausted — Neither Smits belief collection (Vadatajs 31470-31478, Maldisanas 18882-18898) mentions walking in circles or exhaustion; only 31474 has a dark cloud circling a person, already on the page.
- **unverified:** Turning one's hat inside out breaks the spell — The beliefs give shirt, clothes and headscarf, not a hat; those are already on the page.

### deity:vaiva (merged)

Restructured the page into the 6-section format: the extra 'Regional Variants & Alternate Names / Vaiva' narrative section was folded into Sections 2, 3 and 5 (Laima's sash, water-drinking, weaving maiden, protective sashes kept). Fixed the wrong etymology in en/lt/lv. Removed the 'seven bands = blessings known to žyniai' claim (contradicted by the folklore survey). Section 6 now has the '✅ Confirmed (on page)' heading with the Laurinkienė article (link) first; older references kept, though they still have no URLs and I did not verify their Ctrl+F briefs. Other existing items not verified and left in place: head-baring prayers against hail, pointing taboo, visuals (fair-haired maiden, distaff, sky jug), names Perkūno lankas / Dardedze / Dzeramais laiks, protective sash amulets. Proposed meta change: add reference 'Nijolė Laurinkienė: Vaivorykštė lietuvių žodinėje tradicijoje (Tautosakos darbai XX (XXVII), 2004, p. 184–203; https://www.llti.lt/failai/e-zurnalai/TD27/II_01_2%20Laurinkiene.pdf)'. Also note: the name 'Vaiva' for the rainbow laumė is a literary coinage known from V. Krėvė's 1922 tale (per Wikipedia search summary; not verified in a scholarly source), so the meta could mention it as literary.

- **wrong:** Łasicki mentions Vaivora as a celestial figure invoked for weather and fate — Not in Łasicki's Latin text (archive.org 1868 ed.); no Vaivora there.
- **unverified:** Rainbow as the 'Path of the Goddess', a portal for divine blessings — No source; Laurinkienė mentions only a bridge image in general terms.
- **unverified:** Stork associated with the rainbow — No source found.
- **wrong:** Etymology *vaiv- 'colourful/twisting' and old page etymology *vai-/*vaiv- + rykštė, Latvian *uer- + *vīksna — Laurinkienė (citing Būga, Fraenkel, Karulis): vaivor-ykštė with reduplicated root *uer-; rykštė reading is folk etymology; varavīksne < *vavarīksne. Fixed on the page in all three languages.
- **wrong:** (existing page) Seven colour bands each corresponded to a blessing (red health, yellow harvest, blue water, green forest) known to the village žyniai — Laurinkienė's survey of Lithuanian rainbow lore records colour readings only as weather/harvest omens (green-yellow rain, red fair; blue vs red bread); the seven-blessings key and žyniai are unsupported. Removed from page.
- **disputed:** Malonės juosta sent by the god Prakorimas to calm Wind and Water after the flood, advised the old couple how to beget children, later returned as old women sending diseases (Davainis-Silvestraitis / Narbutt) — Laurinkienė notes Būgienė judges these four records a mix of authentic folklore and Romantic mythographers' fantasy; kept off the page (only the name malonės juosta is used).
- **unverified:** Folk names straublys and orarykštė described in VLE — VLE 'vaivorykštė' entries are the physics article and the 1913 journal; no mythology entry. Names confirmed via Laurinkienė instead.

### deity:vaizgantas (nothing-new)

All verifiable dossier content (flax and hemp god, Łasicki, Samogitia, 16th-century record) was already on the page. Only edit: removed absence/negative sentences required by house rules (Section 3 'No independent portrait ... survives' and Section 4 'not at a named temple precinct') in en/lt/lv. Meta tribe 'Lithuanians'/period '16th century' from the dossier match what VLE supports (Samogitians, Łasicki c. 1582, printed 1615); no meta change proposed.

- **wrong:** Łasicki records 'Vaizganthum' as the deity of flax 'qui lina tuebatur' — Łasicki's Latin text (archive.org, 1868 ed., p. 50) reads 'Tertio post Ilgas die, deum Vvaizganthos ... colunt' with the prayer 'Waizganthos deuaite auging mani linus'; the phrase 'qui lina tuebatur' does not occur. The god-of-flax-and-hemp fact itself is already on the page with VLE.
- **unverified:** Vėlius BRMŠ vol. 2 highlighted 'the unique status of flax' — Vague paraphrase; no text checked.
- **unverified:** Symbols: blue flax flower, linen cloth, spindle, distaff, fibrous stalks; function textile production — Generic metadata; only flax/hemp as plants and the rite props are sourced, and those are already on the page.
- **wrong:** Prayer that flax be 'tall as men and white as snow' — Łasicki's prayer asks for flax as tall as the maiden herself and that people not go naked; the 'white as snow' wording is not in the source.
- **unverified:** Etymology from *vaiš- (host/feast) + ganyti — Not supported; the page keeps Praetorius' 'vaisius gauti' reading, which VLE/LT wiki give.

### deity:vakara-mate (nothing-new)

writesFirstBody=true but no verified fact exists, so no MDX was created (same as nakts-mate). The meta-only entry in part-d.ts (summary citing 'Barons Dainas, Biezais 1972', symbols, invented location) looks unsupported; recommend removing vakara-mate. Side finding for nakts-mate (previously nothing-new): Smits does list Nakts mate (and Miega mate) as occurring in folk songs and charms (tautosmenta.lt Smitas_2004 PDF, Ctrl+F 'Nakties mot'), so that page could receive a minimal verified body in a later pass.

- **unverified:** Vakara māte is the gentle mistress of sunset who oversees cattle return and hearth-fire — No reliable source found naming this Mother. Checked Smits, Latviesu mitologija (LT translation, full-text search of the mothers), enciklopedija.lv 'latviesu mitologija', lv.wikipedia, several web searches; dainuskapis.lv returned 403.
- **unverified:** The four time-of-day Mothers are 'Four Thresholds of the day' — Appears to be dossier construction.

### deity:vakarine (merged)

The old page had the wrong section layout (rites as 3, folklore as 4, geography as 5, no Section 6) and mostly unsourced content, so all three files were rewritten in the 6-section layout from verified material only. Proposed meta changes (vakarineMeta in part-a.ts): summary should drop 'prepares Saule's bed as the sun descends into the western sea' in favour of 'accompanies Saule to bed' (VLE); the 'silver tray' and 'linen evening cloth offering at hilltops at dusk' artefacts are unsourced and should be removed; any Lasicki 1582 reference/period should be replaced by Praetorius, Deliciae Prussicae (late 17th c.) and VLE 'Vakarine'. Tribe should be Lithuanians (Prussian Lithuanians) rather than all Baltic tribes.

- **wrong:** Vakarine is documented in Lasicki's De diis Samagitarum (1582) alongside Ausrine; Lasicki lists the evening star among Samogitian planetary figures — Lasicki's Latin text (archive.org, Mannhardt 1866 ed.) has only Ausca, Bezlea 'dea vespertina' and Breksta; no Vakarine. Jaskevicius (Liaudies kultura 2010) says an evening goddess is not attested there and would rather be called Vakarine. VLE ties Vakarine to Praetorius, not Lasicki. Removed from page.
- **unverified:** Gimbutas/Greimas: Vakarine and Ausrine as twin sisters opening and closing the solar gates — Not found in any opened source; removed (also scholar names are not allowed in Sections 1-5).
- **unverified:** Vakarine bathes Saule's golden steeds; spreads a dark velvet cloak; dusk-silence rite; night-pasture invocations — No source. Note that Lasicki gives the bathing of the tired dusty Sun to Perkuno tete, not to an evening star. Removed.
- **unverified:** Folk-song quotations (EN/LT/LV verses about the evening star making Saule's bed) — Verses could not be found in any archive or daina database; they appear invented. Removed. Only the VLE motif 'palydi ja miegoti' kept.
- **unverified:** Vakarine survives in lullabies and stellar embroidery; LV: field work ended at first evening star — No source; removed.
- **unverified:** PIE root *wekweros; cf. Latin Vesper, Greek Hesperos — No etymological source opened; dropped.
- **unverified:** Vakara zvaigzne washes the Sun's silver dishes in Latvian dainas; Biezais counts her among Saules meitas; Barons catalogue of evening rituals — No daina or Biezais text found; only VLE's general note (Gimbutiene) that Saules meitas may be linked to morning/evening star was used.

### deity:veja-mate (merged)

Page still carries much older unverified material that needs a separate cleanup (not disproven, so kept): four cardinal wind sons and wind daughters; Einhorn 'Weja mahte'; PIE genitive-compound wording; ATU 400/461; sea-foam weaver and daina numbers LD 30910, 31003, 2867, 30825-1 (dainuskapis.lv blocked by Cloudflare, quotes not checked); hair/shawl/puffed cheeks visuals; Kolka, Gaizinkalns, Satrija, Rambynas, dunes as sacred sites; buying the wind with coins/tobacco; storm pacification rites; Biezais/Razauskas attributions. Proposed meta changes (part-b.ts vejaMateMeta): summary, symbols, keywords, locations (Kolkasrags, Gaizinkalns with invented rites), materialLegacy (flour offering, wind buying) are unsourced and should be trimmed.

- **unverified:** Dossier: elderly brisk woman; wind-vane and cloud-streak symbols; category Atmospheric Spirit; turns destructive if angered — No source / generic.
- **unverified:** Dossier: invoked by farmers and sailors, mother of four wind-sons — Sailors/winnowing already on page; 'four' is not supported by anything opened.
- **wrong:** Existing page: Old Prussian names Wetis / Weja Maat — No such Old Prussian theonym; removed.
- **wrong:** Existing page: Vejopatis as a Lithuanian name of Veja mate, attributed to Lasicki — Vejopatis is a male god described by Praetorius (VLE). Fixed.
- **wrong:** Existing page: flour offering with a Lithuanian quote 'sauja miltu vejui' — Unsourced, Lithuanian phrase in a Latvian rite; bullet replaced with the attested whistling custom.
- **wrong:** Existing page: whistling forbidden aboard boats — Smits: boatmen whistle for wind. Fixed.
- **wrong:** Existing citations: archive.org Einhorn (404), ailab svilp.htm and mitologija (404), lituanistika 7375 (an article on Ciurlionis), enciklopedija.lv article with no visible mention — Removed or replaced.

### deity:vejopatis (merged)

Page was already well sourced (VLE, MLE, Balsys). Added a source-free paragraph on wider Lithuanian wind legends in Section 2 (all 3 langs) and rewrote the existing Razauskas sentence there without the scholar's name; Section 6 row + references 8-9 added. Other existing Sections 1-5 still name VLE/Balsys/Beresnevicius inline (pre-existing; left as is). No meta change proposed.

- **wrong:** Lasicki (1615) records the name Vejopatis — VLE and MLE give Praetorius (~1690) as the first attestation; VLE article cites only Praetorius and Beresnevicius.
- **wrong:** Vejopatis is four-faced / steers a boat through the clouds — Praetorius' image is two-faced (VLE 'dviveidis'); four faces is a Romantic (Narbutt-type) embellishment, not confirmed.
- **unverified:** Vejopatis guides souls to Dausos along the Milky Way (Birds' Path); psychopomp — No source ties Vejopatis by name to Dausos or the Milky Way. Only the general Wind-at-paradise-gate legend was confirmed and added (without naming Vejopatis).
- **unverified:** Praetorius: Curonians and Samogitians sacrificed fish to the wind deity for favourable wind — Only the Bardaitis boiled-fish rite (already on page, MLE) is attested; no Curonian/Samogitian fish sacrifice to Vejopatis found.
- **unverified:** Viesulas (whirlwind) as witch or tormented soul; stopped by throwing a sanctified knife into it — Searches of LT folklore journals found no reliable source in the time available; not added.
- **unverified:** Ischneputtins, Sudovian 'god of air and breath', as a variant of Vejopatis — Name not found in reliable sources on the Sudovian Book; brief itself flagged it as disputed. Not added.
- **unverified:** Symbols windmill, bellows, white horse; migratory birds; Barons dainas on Veja mate's harvest role; tribe 'all Baltic tribes' — Generic dossier metadata with no source; dropped.

### deity:veliuona (merged)

Rewrote all three files into the 6-section structure, folding the separate non-standard 'Regional Variants: Velu mate' block into sections 1-5. Removed fabricated visuals and several mis-cited claims (see rejected). Kept the existing Velu mate claims that carry specific citations I could not open (LNE skirklis 103988 - JS-rendered; dainuskapis LD 27522/27523-1/27535 - 403) - these were not shown wrong but remain only as reliable as the earlier agent's check; orchestrator may want to re-verify. Proposed meta changes (veliuonaMeta, not edited): period '16th century (Lasicki, c. 1582, printed 1615)'; region Samogitia (Lasicki) / Latvia for Velu mate; references add Laurinkiene 2010 (Metai) and 2013 (Alkas), VLE Ilges, Kencis LNE; remove reference 'VLE: Veliuona' if it points to the town article; relatedFestivals: velines, velu-laiks. The velu-laiks festival page does not mention Velu mate (consistent with its agent's finding); the velines page was not checked for the Lasicki sikes rite - if absent, it could be added there by a festival editor.

- **unverified:** Visuals of Veliuona: tall veiled matron, dark eyes and hair, dark-blue/black woollen mantle over white linen with silver bow brooch, bronze spirit lantern and spindle with silver thread (existing page) — No source cited or found; fabricated. Removed.
- **unverified:** Stryjkowski (1582) notes ancestral cult and funeral gatherings at the town/earthworks of Veliuona; Veliuona mounds and castle hill 'bear her theonym' (existing page) — VLE 'Veliuona' article is about the town only and has no deity content; Laurinkiene does not link the town. Removed.
- **wrong:** Section 6 citation 'VLE: Veliuona - Ctrl+F mirties deivė / Vielona' (existing page) — That VLE URL is the town article; neither phrase occurs. Citation removed.
- **unverified:** Velius 1987 and Beresnevicius 1990 analyse Veliuona as core feminine chthonic sovereign (existing page, linked only to lituanistika.lt homepage) — Not checked/confirmable; replaced by Laurinkiene 2010/2013.
- **disputed:** PIE *wel- 'to strike, wound, die', cognate with Norse Valhoell/Valkyrie and Slavic Veles (existing page) — Sources give only Baltic root vel- 'to die' (Buga, via Laurinkiene); Norse/Slavic cognates not supported in sources opened. Removed.
- **unverified:** Sacred cemetery groves 'Velynes / Alkauskai', village crossroads at midnight, candle offerings on burial mounds, solemn escort back to Veliuona's care (existing page) — No source. Removed.
- **wrong:** Head of household calls each ancestor by name, pouring libations (existing page, cited to Alkas 'kviesdavo vėles vardu') — The Alkas article does not describe calling by name; inviting by name is attested for Latvian veļu laiks (covered on the festival page). Removed from Veliuona page.
- **unverified:** Velu mate leads the ancestral shades back to the farmsteads during Velu laiks (existing page + dossier) — Also rejected by the velu-laiks festival agent: none of the Velu laiks sources mention Velu mate. Removed.
- **unverified:** Flesh returns to Mara while the shade passes to Velu mate (existing page) — The underlying 'Dievs gave the soul, Mara the body' daina could not be found (see mara report). Removed.
- **unverified:** White horse carrying souls across the water to Aizsaule; black fowl offered at veļu rites (existing page) — No source for the white horse; roosters are confirmed only for Lithuanian Ilges (kept there).
- **unverified:** Einhorn 1636 Reformatio documents offerings to mother spirits; feeding held between Mikeli and Martini per Einhorn (existing page) — Only Wälla-Mänes and the feeding of souls confirmed (secondary summary); 1636 detail and the Mikeli-Martini dating via Einhorn removed.
- **unverified:** Dossier: symbols night sky, spirit-lights, ancient tree, sand hill; animals crow, cuckoo in winter form; functions 'cemetery peace'; Velu mate as tall woman in white at the gates — No source (except Smilsu kalns and 'white mother', kept from existing citations).

### deity:velnias (merged)

The non-standard 'Regional Variants & Alternate Names' block (Pincukas, Jods) was dissolved; verified content folded into Sections 1-2 in all three languages, unverified/disputed content removed (see rejected). Proposed meta: altNames could add 'Jupis' (LV); keywords 'Disease', 'Chaos', 'Adversary of Dievs' derive from the removed unverified Jods text and could be dropped; references could add Putelis 'Velns' (Encyclopedia Mythica) and LFK ticejumi Velns. Uzgavenes festival page already covers devil masks; nothing missing there.

- **unverified:** Velnias as guardian/god of oaths, of wisdom, poetry and music; invoked in Latvian cattle-blessing rites — VLE velnias article mentions none of these; no other reliable source found.
- **unverified:** Fiddler tale with a musician Jonas trapping Velnias in a dance until dawn; moving-water patterns bind him — No source found; generic dossier prose. Page keeps only the already-sourced rooster/water barrier belief.
- **wrong:** Lasicki lists Velnias alongside Ganyklis and Giltine — Lasicki (Mannhardt ed., archive.org) has Vielona 'deus animarum' (a separate figure, Velionis), not Velnias.
- **unverified:** Symbols/metadata: gold, serpent, willow, stagnant water, music, silver pouch, toad, river bends, tree roots, Kernave burial mounds, etymology linked to viltis 'hope', wel- 'see/vision', black dog, grave-cloth — Generic dossier metadata with no source; dropped.
- **disputed:** Jods (existing page text): darkness preceding divine order, absolute negative outside the cosmic order; Biezais 'distinguishes carefully'; Smits documents that Jods makes no deals, brings disease; only Perkons defeats him; protective rituals as barriers — Removed from page. Putelis (Encyclopedia Mythica) treats Jods as a parallel of Velns, possibly of recent origin, and says the juodas etymology adds little; the Biezais/Smits attributions could not be confirmed. Only verified Jods facts kept.
- **unverified:** Pincukas (existing page text): etymology from 'pinskas' (Pinsk merchant) per B. Jasiunaite; Balys 1936/1956 catalogued Pasvalys/Birzai sakmes of blood pacts with millers; Latvian equivalent purva velns / viltigais velnins; liekno velnias; flees Perkunas into quagmires, lightning 'i tarpukakte' — Jasiunaite's Baltistica 52(2) 2017 article abstract does not mention Pincukas; no source for the rest. Removed together with orphan Section 6 rows (llti.lt homepage, tautosmenta.lt homepage, ailab homepage 'velns un saimnieks').
- **wrong:** VLE velnias: 'kovoja su Perkunu' (Section 6 row) — VLE velnias article does not mention Perkunas; row removed (Perkunas-Velnias myth remains cited via VLE 'baltu religija ir mitologija' and LFK ticejumi).
- **unverified:** Ivanov & Toporov structuralist 'lower sphere'; Gimbutas chthonic-lunar nature; Proto-Baltic *Velinas reconstruction dating Bronze/Iron Age — Not opened; page already carries the sourced basic-myth statement and Wolfenbuttel velinas.

### deity:velnio-motina (merged)

Restructured the page from a single essay section into the 6-section format in en/lt/lv. Kept all earlier narrative (primordial chthonic force; Old Woman with iron cauldron and keys who sets tasks, guards the wicked dead, teaches dark arts, is consulted by Velnias; Great-Mother/earth-depth reading) but removed scholar names (Beresnevičius, Basanavičius, Dundulienė) from Sections 1–5; those works are listed in Section 6 under 'Further reading' (not under Confirmed) because I could not verify them — reviewer may want to verify or drop that narrative. Dundulienė had no specific work cited, so I left her out of the list and listed Vėlius 1987 from meta instead. Proposed meta changes: add reference 'Janīna Kursīte: Mātes latviešu mītiskajā pasaulē (Darbai ir dienos 11 (20), 1999, p. 71–80; https://doi.org/10.7220/2335-8769.20.6)'; the summary's 'ATU 461, 1121' claim is unverified (ATU 1121 is the burning-the-witch tale) and should be checked or removed; the meta location 'Chthonic Barrow of Veliuona' with iron-pot offerings looks invented and is unsourced; keywords/symbols (iron cauldron, red cloth, key) unsourced. Period could be 'folk songs and tales (19th–20th c. records)'.

- **unverified:** Velnio motina is 'the matriarch of the underworld (Pragaras)' / guardian of the underworld, source of dark magic — VLE 'Velnias' has no mention of a mother; no scholarly Lithuanian source found. The existing page already had similar narrative, which was kept (see notes) but not extended.
- **wrong:** VLE mentions the figure in mythology and folk tales — VLE 'Velnias' article contains no mention of the devil's mother or family.
- **unverified:** Basanavičius records dozens of tales where the hero must steal from or trick Velnio motina — Not checked in an accessible text.
- **unverified:** Dundulienė discusses survivals of the Great Mother in darker folklore figures — No source text found.
- **unverified:** Animals toad, black cat, raven; symbols iron pot, cave, red cloth, key — Generic dossier metadata without source.
- **unverified:** Etymology *veln- (devil/underworld/dead) + *mot- (mother) — Trivial compound; the 'dead' sense of veln- is a scholarly hypothesis not confirmed here. Page only says she is named after her son.
- **unverified:** Latvian Velna māte sits at the gates of hell or brews magic potions in dainas — Kursīte instead places her in trees with sparking nails; potion/gate motif not found.

### deity:vetustis (merged)

The existing page was built on a fabricated Łasicki gloss; rewritten from the primary text. Proposed meta changes (part-d.ts vetustisMeta): epithet -> 'Vetušis — God of the Rietavas Land' / 'Vetušis — Rietavo žemės dievas' / 'Vetušis — Rietavas zemes dievs'; summary -> local patron god of the Retów (Rietavas) land in Samogitia, listed by Łasicki (1615) among gods of particular fields; keywords/symbols: drop Storm/Tempest/Whirlwind/Lightning (e.g. 'Local patron', 'Ancestor', 'Rietavas'); location 'samogitian-tempest-hilltop' should be replaced by Rietavas (approx. 55.73 N, 21.93 E); references: Łasicki (Mannhardt ed.), Mierzyński 1870, Jaskevičius 2010 (drop Būga 1958 / Kregždys 2012 citations for 'vėtūza', which I could not verify). Jaskevičius himself regards Vetušis as a non-existent deity born of Łasicki's informant's misunderstanding; that sceptical judgment is kept off the page.

- **wrong:** Łasicki records 'Vetuszim pro tempestate' (Vetušis = storm/tempest) — Łasicki's text has 'Vetustis Retovvskij' (god of the Retów land); 'tempestate' occurs nowhere near it. The storm-demon identity on the old page and in the dossier was fabricated; removed.
- **wrong:** Etymology from Baltic *vēt- / vėtūza / vėtra / PIE *wē- 'to blow' — Not supported; scholarly readings are 'the Old One' (Mannhardt) or the toponym Vetušiai / personal name Vetùšis (Jaskevičius, Mierzyński). Removed.
- **unverified:** Opposition to Vėjopatis and Perkūnas; parallels to Vēja māte's sons / Vēja pērts — Depends on the false storm identity; removed.
- **unverified:** Whirlwind visuals, blowdown clearings, Curonian Lagoon coasts, salt/bread thrown at whirlwind, iron on sills, ale libations at threshold — No source links any of these to Vetušis; removed.
- **wrong:** Dossier: Vetušis is a spirit of storm or shaking wind affecting the homestead — See above.

### deity:videvutis (merged)

META (part-e.ts): summary says 'unified the twelve Prussian tribes' and Romove immolation; suggest 'legendary first king, brother of Brutenis; self-sacrifice at Rikojotas'; references VLE https://www.vle.lt/straipsnis/videvutis-ir-brutenis/ (old URL /videvutis/ likely wrong) and MLE https://www.mle.lt/straipsniai/videvutis. prutenis page not in this batch; not edited.

- **unverified:** Videvutis unified the twelve Prussian tribes (old page and meta) — Sources speak of sons naming the lands; removed.
- **unverified:** Eleven Laws — Not found.
- **unverified:** Three-headed oak and high priest's staff as symbols — Sources give an oak with three parts/niches; no staff.
- **disputed:** Age at death 116 vs 132 — Sources differ; no figure on page.

### deity:vilkacis (merged)

Page rewritten from a single unnumbered essay into the 6-section creature structure in en/lt/lv; poetic closing paragraph dropped. Proposed meta changes: altNames.lt should be 'Vilkolakis' (or 'Vilkatas') rather than 'Vilkacis'; title/subtitle 'Lithuanian vilkacis' / 'Lietuviešu vilkatis' should become Latvian/Baltic; region Latvia + Lithuania; period: earliest firm record 1691-92 (Thiess trial) rather than '16th-17th c. witch trials'; add references Tezaurs 'vilkacis', VLE 'vilkolakis', Skrivla-Cevere 'Vilkacis latgaliesu folklora', Old Thiess transcript (Ginzburg & Lincoln 2020), Smits 'Latviesu pasakas un teikas' group Vilkati. Thiess's St John's Eve could be cross-linked to /festivals/jani; the Jani page was not checked for werewolf content (not edited).

- **wrong:** Vilkacis is 'the Lithuanian term' for a werewolf — Was on the page. Vilkacis/vilkatis is Latvian (Tezaurs); Lithuanian forms are vilkolakis/vilkatas/vilktakis (VLE; Skrivla-Cevere after Velius). Fixed.
- **unverified:** Vilkacis literally means 'wolf-eye' — Was on page (title 'The Wolf-Eye'). The only scholarly etymology found (Karulis via Skrivla-Cevere) derives the word from vilks without an 'eye' element. Removed.
- **unverified:** Transformation by crawling three times under a root; by a wolf-skin belt; by speaking words over still water — Was on page. Crawling under a root / through a bent tree is confirmed (without 'three times'); wolf pelt / fur coat confirmed instead of a belt; still-water words not found. Replaced with sourced variants.
- **unverified:** Werewolf punished for transgressing sacred prohibitions — Was on page; only the beggar's curse on wedding guests is attested in sources read. Replaced.
- **unverified:** 16th and 17th century trial records document werewolves as hounds of God — Was on page; only the 1691-92 Thiess trial confirmed; the '16th century' part and plurality dropped.
- **unverified:** Basanavicius 1898 collected werewolf accounts; Velius analysed the Ragana as cosmic figure; symbol 'iron teeth', 'belt of transformation' — Dossier creatures_lt_2.md lines 24-28 metadata; not confirmed, not used.

### deity:vilku-mate (nothing-new)

Page not edited: nothing confirmable and leads duplicate existing content. WARNING: Vilku mate does not appear in the standard mate lists found (en.wikipedia Mahte after Motz 1997; pantheon.org), and the page's daina 'Es redzeju vilku mati, Berniem villainiti aujot' (LD 22008-0), Einhorn/Kursite attributions and generic Section 6 links look unverified. Recommend a full fact-check of this page (and of whether the being is attested at all) via LFK/garamantas.lv or Smits.

- **unverified:** Vilku mate is the mother of the 'hounds of Dievs' (the wolves); feared yet respected as keeper of forest balance — Dossier agri_animal_mates.md lines 17-19. Searches of LV scholarly material (LU research on the wolf in Latvju dainas, Mahte lists) found no Vilku mate entry; 'Dieva suni' already on the page.
- **unverified:** Folklore motif of 'locking the wolf's jaws' through ritual prayer to Vilku mate — Already on the page; no source found tying the jaw-locking charm to a Vilku mate figure.
- **unverified:** Symbols: wolf-skin, iron teeth, silent forest path — Generic dossier metadata, dropped.

### deity:zaltys (merged)

Rewrote into 6 sections; the old LT and LV files were garbled (no diacritics, broken words). Proposed meta changes (part-b.ts zaltysMeta): location 'Kernave Earth Ridges ... archaeological evidence of grass snake veneration beneath hearths' is unsourced; VLE reference URL /straipsnis/zaltys/ is 404, use https://www.vle.lt/straipsnis/zalcio-kultas/; LT summary phrase 'sventoji zalcio gyvate' is broken, suggest 'Zaltys - sventas namu gyvunas, ...'; period can cite the c.1390 missionary account.

- **unverified:** Companion of Zemyna / Mara as Earth Goddess; cycle of life, death, regeneration — Only the Latvian Milk Mother link (Smits) confirmed; no Zemyna link in opened sources.
- **unverified:** Old page: channel to the underworld and Velnias; snake draws stored vitality from the milk bowl — No source; removed.
- **unverified:** Old page: 17th-century Samogitian families wept when ordered to kill snakes (LT version said 16th century) — Replaced by the precise 1583 and 1604 Jesuit accounts.
- **unverified:** Killing brings fire / total ruin — Only revenge, illness and death of children confirmed.
- **unverified:** Symbol: solar cross with snake heads — No source.

### deity:zaltvyksles (merged)

Existing content kept. The '1612 Jesuit annual letter' claim (Section 1, also in meta summary) could not be confirmed: the opened source (Beresnevicius 1999) dates the Pagirnis report to 1604 and speaks of 17th-18th c. reports generally; I added the 1604 fact alongside and recommend re-checking or replacing '1612' in meta.summary (en/lt/lv). Unsourced existing items worth review: gold-crowned snake king, turning clothes inside out near marsh lights, Perkunas-vs-serpent bullet, honey offerings. The snake-cult material overlaps with the zaltys and pagirnis pages (linked). Proposed meta reference: Beresnevicius, G. 'Lietuviu religija ir mitologija', Mitologijos enciklopedija, t. 2, Vilnius: Vaga, 1999 (https://tautosmenta.lt/wp-content/uploads/2013/12/Beresnevicius_Gintaras/Lietuviu_religija_mitologija_ME_II_1999.pdf). Note: the PDF was downloaded to the session scratchpad only to extract text.

- **unverified:** In Jesuit records 'zaltvykslės' is a term for the practice of sacred snake-keeping (dual meaning) — No source uses the word that way; the word means a marsh light. Appears invented.
- **unverified:** Etymology *zalt- (snake) + *vyks- (flicker) — No etymological source found. The existing page already carries a similar etymology (zaltys + vykslė from vyksėti) which I could not confirm; left in place but flagged.
- **unverified:** Marsh lights are the glowing eyes or souls of sacred serpents — Not in sources; folklore ties the lights to souls of the dead, not to snakes.
- **unverified:** Velius 1983 analyses the serpent cult as key to the Baltic chthonic worldview; VLE covers 'Zaltvyksle' — VLE URL /straipsnis/zaltvyksle/ returns 404; Velius claim not checked in an opened source.
- **unverified:** Metadata: Tribe 'All Baltic tribes'; Period 'Neolithic origin to 17th-century survival'; Functions household luck, guarding wealth, connecting to the earth — Generic; dropped.
- **unverified:** Latvian 'zalkšu ugunis' as a name for marsh lights imitating snake movement — Not found; Latvian term confirmed elsewhere on page is maldugunis (tezaurs).

### deity:zemepatis (merged)

The extra non-standard section 'Regional Variants & Alternate Names / Žemininkas' was folded into Sections 1, 2 and 5 so that each file has exactly 6 sections. Scholar names (Vėlius, Greimas, Beresnevičius) were removed from the Section 1 prose; they remain in Section 6. The dead link archive.org/details/brms-vol-2 (404) was dropped together with its unverifiable page and Ctrl+F refs. Unverified material that was already on the page was kept because it was not shown to be wrong: spring plowing rite, night-walking master, attributes, field-ridge regions, Malecki's 'Zemepattys' gloss, Greimas and Biezais refs, and the Žemininkas functions (seed, ancestors, snake emissary). Festival notes: the Vėlinės page (/festivals/velines) lacks Łasicki's statement that the Ziemiennik/Ilgi sacrifice was held on 2 November and lacks the Stryjkowski end-of-October animal sacrifice. The Sambariai page already covers the December Žemėpatis beer. Proposed meta changes: altNames could add Zemopacios (Łasicki), Ziemiennik, Žemininkas. References could add Stryjkowski 1582 and Jaskevičius 2010. Period: earliest mention 1547 (Mažvydas).

- **wrong:** Page: Sambariai is an autumn post-harvest brewing festival at which the housefather poured the first ladle under the table and near the hearth for Žemėpatis and Žemyna — The sambariai report and festival page show sambariai were held many times a year, and the Žemėpatis one at the shortest days in December. Replaced with a short, correct summary linking /festivals/sambariai.
- **wrong:** Page: Stryjkowski quote 'Ziemiennika chwalili boga ziemie, któremu żmije i gady w kąciech chowali' / sacrifice of black roosters and bread — Stryjkowski actually writes 'Bóg Ziemiennik albo ziemny, którego w wężów chowaniu i mlekiem karmieniu chwalili, temu też czarne kurzyce bili na ofiarę' (black hens). Fixed.
- **wrong:** Page: Łasicki prayer 'Ziemiennice bose... sicut nos tibi offerimus, sic tu serva nos'; sacrifice of piglets and fowls; roosters and bread to Ziemiennik — Not in Łasicki. His actual prayer is 'Haec tibi o Zemiennik deus, gratias agentes offerimus...', with paired domestic animals (pig, cock, goose, calf...). Replaced with the real rite.
- **disputed:** Page: Žemininkas forms a complementary theological dyad with Žemyna — Jaskevičius (LK 2010 no. 5) states there is no evidence for a supposed male counterpart Žemininkas of Žemyna. The dyad sentence was removed from the Žemininkas material. The Praetorius sister relation of Žemėpatis (VLE) was kept.
- **unverified:** Dossier: Łasicki records Ziemiennik as a major household deity invoked for protection of property; describes bread offerings and his localized presence — Łasicki's Zemiennik passage describes the autumn animal sacrifice taken from Guagnini, not property protection. The bread on the table is included in the rite as written.
- **unverified:** Dossier: symbols hearth-fire, dark soil, first-harvest loaf; category Nature / Underworld deity; function domestic peace — No source gives these.
- **unverified:** Dossier: Łasicki dated 1582 — Jaskevičius dates the writing to c. 1580; printed 1615. The page now says c. 1580.

### deity:zemyna (merged)

All existing content kept. Festival pages: sambariai already states beer dedicated to Zemyna; it lacks the Pratorius detail of a hen and rooster sacrificed to God and Zemyna at the December threshing feast and the repeat at the end of threshing (Laurinkiene summary). rasos lacks the Pratorius St John's Eve libation to Zemyna and the Kupole pole mention. Proposed meta references: add Beresnevicius, G. 'Lietuviu religija ir mitologija', Mitologijos enciklopedija t. 2 (1999), tautosmenta.lt PDF.

- **unverified:** Zemyna is the wife/partner of Perkunas; their union is the primordial source of life — Not in the opened sources (Beresnevicius notes she would logically be Zemepatis' spouse but sources are silent). Not added.
- **unverified:** Zemyna is the guardian of the zaltys (sacred snake) — Laurinkiene's monograph has a chapter 'Zemyna and the reptiles' but the summary gives no content; not stated in opened text.
- **wrong:** Catechism of Mazvydas (1547) is one of the earliest mentions of Zemyna's veneration — Mazvydas names zemepaciai (Zemepatis), not Zemyna; the first to name Zemyna as earth goddess is Lasicki (Beresnevicius 1999).
- **wrong:** Lasicki records the name 'Zemynela' and describes libations and agricultural prayers to her — Lasicki gives 'Zemina terrestris' only; the diminutive Zemynele, libations and prayers come from Pratorius (Beresnevicius 1999; Laurinkiene).
- **unverified:** Velius identified Zemyna as the central figure of the Baltic world outlook (1996) — Not found; Beresnevicius states rather that she is one of many figures in the Lithuanian pantheon.
- **unverified:** Farmers kissed the ground morning and evening — Not in opened sources.
- **unverified:** Earth is 'pregnant' until first thunder (LT dossier); sand hill as eternal home — Plough taboo before first thunder already on page; 'pregnant' wording and 'smėlio kalnelis' not confirmed.
- **unverified:** Symbol: Flowers — Generic; not added as a symbol (the prayer epithet 'raiser of blossoms' is already reflected on page).

### deity:ziburinis (merged)

Integrated Šlekonytė's survey into all six sections in en/lt/lv; Section 6 now has the '✅ Confirmed (on page)' heading. Adjusted the existing 'sins of the boundary' bullet: surveyor souls punished for wrong/bribed measuring (verified) now lead; the older 'farmer who moved boundary stones' wording was kept but is unverified. Kept unverified existing items (formula 'Dėk, kur ėmei!', inverting a coat / pebble over the left shoulder, restoration of moved stones by elders, Aukštaitian and Latvian Zemgale/Latgale locations, Samogitian 'Žiuburinis'). The older Section 6 links (VLE Mitologinės sakmės, VLE Riboženklis, Lituanistika 105047, Tēzaurs 'maldugunis' — Tēzaurs headword is likely 'malduguns') were not re-verified. Proposed meta changes: add reference 'Jūratė Šlekonytė: The Concept of Postmortem Retribution: The Surveyor's Soul as ignis fatuus (in Lithuanian Material) (RMN Newsletter 12–13, 2016–2017, p. 165–170; https://www.helsinki.fi/assets/drupal/2022-12/rmn_12-13_2016-2017.pdf)'; altNames could add klystžvakė, žvakutė, liepsnelė; period '19th–20th-century folklore (nearly 500 LTR legends)'; region 'Lithuania (surveyor legends mainly western Lithuania)'.

- **wrong:** 'Žiburinis' means 'The Light-Bringer' — Šlekonytė: noun derived from žiburys 'a light; lantern', referring to its radiance; not 'bringer'.
- **unverified:** Balys catalogued numerous legends about Žiburinis and the sins of surveyors and boundary-movers — Balys' work not checked; surveyor legends confirmed instead via Šlekonytė (only 12 such texts). Boundary-stone movers are not mentioned by Šlekonytė (existing page wording kept).
- **unverified:** VLE describes Žiburinis as a personification of marsh lights and a spectral judge — No VLE entry found.
- **unverified:** Dundulienė discusses the 'glowing skeleton' in Baltic eschatology — Not found.
- **unverified:** Animals owl, nightjar — No source.
- **unverified:** Region Samogitia (wetland regions) — Only partly: Šlekonytė says the surveyor legends come mostly from western Lithuania; the general belief is Lithuania-wide.
- **unverified:** Throw a stone to the other side to divert the spirit; Latvian lights guard hidden treasure — Not in Šlekonytė; not added.

### deity:zvaigznes-mate (nothing-new)

No MDX created despite writesFirstBody. Existing meta (zvaigznesMateMeta: Gauja hilltop star-observation rites, enciklopedija.lv URL) looks fabricated; recommend removing the entry.

- **unverified:** Weaver of the starry veil; helper of the Moon; goddess of destiny; stars as eyes of souls; glistening thread symbol — No reliable source names a Zvaigžņu/Zvaigznes māte.

### deity:zvoruna (merged)

Fixed Malalas gloss and removed the unverified Hypatian quote and she-wolf form in all three languages; moved scholar names out of Sections 1-2 into Section 6. Kept existing items not shown to be wrong but unverified by me: Długosz-Diana alignment (doubtful), animal retinue, first-kill offerings, wolf-binding charms, Vaitkevičius 'Kiškių bažnyčios' sites (source is an alkas.lt repost) - recommend a later fact-check. Meta proposal: altNames add Žvornė, Žvėrynė; references add VLE Žvorūnė and Rakhno 2022.

- **wrong:** Malalas glosses Žvorūna as 'sovereign mistress of canines and beasts' (rekše sukoju / zvěrinica) — The text reads 'Жвороунѣ рекше Соуцѣ' = 'Žvorūna, that is, the bitch'. Fixed on page.
- **unverified:** Hypatian Codex 1252 lists 'Medein i Zvorunu' among Mindaugas's secret gods — VLE confirms a Hypatian mention but not this quote or the 1252 Mindaugas context; quote removed from page.
- **wrong:** Žvorūna appears as a she-wolf (vilkė) in chronicle glosses — Only 'bitch' (female dog) is in the gloss; she-wolf removed.
- **unverified:** Symbols bow and arrow, animal tooth, forest glade; wolf companion — No reliable source found.
- **unverified:** Function: success in the hunt / punishes disrespectful hunters — VLE says functions are unclear, only possibly linked to wild animals/hunting.
- **unverified:** Period: 13th century first recorded — VLE dates the Hypatian mention to 'late 12th c.' and the Malalas insertion to the 13th c.; meta period left to orchestrator.

### festival:apjumibas (created)

Dossier described a roof-raising ritual; the real Apjumības is the Latvian harvest-end feast centred on catching Jumis, overlapping with Miķeļi (target 'mikeli', another agent). Page written from verified sources only. relatedFestivals: mikeli, dozinkos; beings: jumis.

- **wrong:** Apjumības is a roof-raising ceremony for a new building — Apjumības is the harvest-end feast (Tēzaurs; enciklopedija.lv Miķeļi). Roof-raising is a different custom.
- **unverified:** A jumtavainags roof-wreath of grain, birch and ribbons is placed on the roof apex — Not found; tied to the false roof-raising reading.
- **unverified:** Mājas māte invited with beer poured on the threshold — Not in any opened source; the confirmed offering is porridge for veļi and Māju kungs.
- **unverified:** Songs ask Dievs and Māra to protect the new house's walls — No source; roof-raising framing.
- **unverified:** Šmits (1926) documents the jumtavainags and the Apjumības feast structure — Attribution not confirmed.
- **wrong:** Documented in folk-custom records from the 17th century; pre-Christian — Earliest written account is 1599 (late 16th c.) per enciklopedija.lv; used that instead.

### festival:dozinkos (created)

Page titled with the native name Rugiapjūtės pabaigtuvės; the slug dozinkos is retained for routing. Orchestrator may want to rename the slug (e.g. rugiapjutes-pabaigtuves). beings: jievaras (existing deity page whose epithet links it to the last-rye plait). Not used: LRT listing saying Oninės traditionally marks the end of the rye harvest (too thin).

- **wrong:** The festival is called Dožinktuvės, from a verb dožinkti 'to finish reaping' — No such Lithuanian word/verb found; dožinki/dożynki is the Slavic term. The native name is rugiapjūtės pabaigtuvės (VLE). Page uses the native name; slug kept as dozinkos.
- **unverified:** 'Dožinkos' is a Lithuanian folk name of the feast — Only indirect hint: Dundulienė's 1958 article 'Rugiapiūtės pabaigtuvės Lietuvoje' has the Russian title 'Дожинки' (catalogue record, not opened). Kept off the page.
- **unverified:** Žemyna received the first and last toasts — VLE ievaras speaks of an unnamed goddess of earth and harvest; no toasts mentioned.
- **unverified:** Gabjauja thanked for keeping the stored grain — Not in any opened source.
- **unverified:** Jievaras sheaf kept until spring and buried in the first furrow — VLE says the wreath was kept until the next harvest; burial not confirmed.
- **unverified:** Songs beseech Laima and mark the end of the summer sun's power — No source.
- **unverified:** Wreath presented to the landowner; procession; roasted meats and fresh bread — VLE says the wreath went to the mistress (šeimininkė); landowner presentation and menu not confirmed.
- **disputed:** Period: Proto-Baltic; attested from the 17th century — Only the 17th-century mention of ievaras is confirmed; 'Proto-Baltic' dropped.

### festival:grabnycios (created)

New page. Grabnyčios is a church feast with genuine Lithuanian folk customs, so a page is justified. beings: perkunas, aitvaras (both existing slugs); relatedFestivals left empty. The alkas.lt article (citing J. Vaiškūnas) on window candles was not used as a source; the same storm-candle fact is cited from Klimka (LRT).

- **wrong:** Name derives from grabnycė, a special wax candle — VLE and EKGT derive it from Slavic gromnica ('thunder candle').
- **unverified:** Halfway point between winter solstice and spring equinox — Sources say 40 days after the solstice; the midpoint claim was not stated.
- **unverified:** Candle held by the dying wards off Giltinė — Deathbed use confirmed; Giltinė link not found.
- **unverified:** Candle in the window signals to Gabija; Gabija seen in its light — Not found in VLE, EKGT or Klimka.
- **unverified:** Candle used at first ploughing to honour Žemyna; in healing rites — Not found.
- **disputed:** A warm 2 February means a late, harsh spring; a cold day an early warm season — Klimka: a sunny Grabnyčios foretold an early spring and a stormy summer; dossier's version not found.
- **unverified:** Pre-Christian mid-winter threshold feast, syncretic with Catholic Candlemas from the 15th century — No source for a pre-Christian feast on this date or the 15th-c. date; only the Perkūno diena name and Perkūnas honouring are on the page.
- **disputed:** Early February was the first of nine festivals honouring Perkūnas — Klimka reports this only as a mythologists' hypothesis; not added.
- **unverified:** Latvian parallel tied to February bonfire/candle traditions; Meteņi as the nearest Latvian festival — Not supported; omitted.

### festival:jurgi (folded-into-other)

Latvian Jurģi (23 April) is the same day and festival as the existing page usindiena, 'Ūsiņi (Jurģi)'. Its meta already lists Jurģi and Jurģu diena as altNames, and its MDX covers the St George overlap, the farmhand moving day and the 1918 shift to 6 May. No separate page was created; usindiena was not edited because it is outside this batch. Verified leads the usindiena owner could add, all from Šmits, Latviešu tautas ticējumi, Jurģa diena (https://valoda.ailab.lv/folklora/ticejumi/jurgd.htm): (1) cattle first driven out to pasture on Jurģi so they stay hardy all summer (12181, 12199); (2) Ash Wednesday ashes sprinkled in the cattle's coats against gadflies (12199); (3) people moving farm on Jurģi brought straw, ashes or a tuft from the old cowshed and threw out three forkfuls of dung from the new cowshed threshold to protect the cattle (12182-12185, 12200); (4) Jurģi called the Sunday of cattle and especially horses, when horses were not worked and boiled eggs were given to herders and night-pasture riders (12165); (5) wolf-averting acts such as keeping an axe and keys under the threshold (12233). The Lithuanian Jurginės (23 April, VLE: first driving out of cattle, linked to Ganiklis) is a separate festival with no slug in the target list. It could be a future page.

- **unverified:** Cattle driven out with freshly cut rowan or birch branches (pātagi) for purification — Šmits' Jurģa diena section has no such record. It records a rowan stick with nine notches placed under the trough by people moving to a new farm (12198).
- **unverified:** First herb or grass of Jurģi morning fed to cattle — Not found.
- **unverified:** Herd driven three times around a bonfire or through smoke — Not found in Šmits' Jurģa diena section.
- **unverified:** Lauku māte, Lopu māte and Piena māte as primary patrons of Jurģi, invoked with formulae — Not found. Šmits mentions a 'lopu gādniece' sitting on cattle (12081) but no Jurģi invocations of these mothers.
- **unverified:** Doorpost cross-marking — Crosses drawn with rooster blood against lietuvēns are already on the usindiena page. A separate Jurģi doorpost rite was not confirmed.

### festival:kucios (created)

Finished interrupted partial draft: en/lt partials checked (key VLE claims re-verified), moved into src/content/festivals/, partial copies deleted; LV page written natively. Added link to /festivals/ziemassvetki in Section 5 of all three languages. Meta-out is a full new kuciosMeta (calendarOrder 358, beings veles, related ziemassvetki).

- **wrong:** Exactly twelve meatless dishes — VLE gives 9-12 dishes in early-20th-c. practice; page uses 9-12.
- **unverified:** A candle (žvakė) burns throughout the meal — Not found in VLE/EKGT/LRT sources opened.
- **unverified:** Kūčios is one of the most archaic and unbroken rituals preserving solar-rebirth elements — Evaluative claim; only the documented merging with solstice/soul-feeding rites is on the page.
- **unverified:** Kaladų vakaras as a Lithuanian name/section for the eve (kaladu_vakaras dossier) — The log custom is on the page via EKGT (blukis, blukvilkiai); the name 'Kaladų vakaras' and the dossier's extra details were not confirmed in a reliable source.

### festival:lieldienas (created)

Finished an interrupted partial draft: checked it against Šmits' Lieldiena section and the 2019 LSM Rancāne article (all checked claims confirmed; the earth-strength explanation for rolling is the article's narration rather than a direct Rancāne quote), then moved en/lt/lv files from scripts/research-merge/partial into src/content/festivals and deleted the partial copies. Wrote meta-out with 5 references, beings saule and laima, calendarOrder 100 (Easter, movable). The dossier's core framing (equinox festival on 21 March) was wrong and is not used.

- **wrong:** Lieldienas is the Latvian spring equinox festival observed around March 21 — Lieldienas is held on Easter Sunday (movable); the equinox link is a modern reinterpretation. Page states the movable Easter date.
- **unverified:** Egg-fighting called čaukstināšana; egg-rolling called ripināšana as solar sympathetic magic for the sun's arc — Egg knocking is olu sišana in the sources; the term čaukstināšana and the solar-arc rationale for rolling were not found. Rolling is sourced only as giving strength to the earth.
- **unverified:** Pūķu olas as a name for Easter eggs — Not found in any opened source.
- **unverified:** Māra invoked as earth-spring to open the soil at Lieldienas — No source links Māra to Lieldienas.
- **unverified:** Laima consulted through egg patterns and swing flights as a fate oracle — Only the belief that Laima can be seen through silk on Easter morning is sourced (Šmits 17361); that is what is on the page.
- **unverified:** Dawn grave-visiting documented by Šmits — Šmits records remembering the dead at the Easter meal in Latgale, not grave visits at dawn.
- **unverified:** Foods: pork and the first spring cheeses — Not found in the opened sources.
- **unverified:** Syncretic with Christian Easter from the 15th century; Šmits Latviešu mitoloģija 1918/1926 — No source for a 15th-century date; dossier dates for Šmits are inconsistent. Period is given as the recording period of the beliefs.
- **unverified:** Sun-wheel pattern as a Lieldienas symbol — Not stated in sources.

### festival:maras-diena (created)

New page built almost entirely from Šmits' Latviešu tautas ticējumi (section Pavasara Māra, 25 March), read in the valoda.ailab.lv digital edition, plus LSM and the Nacionālā enciklopēdija. Most dossier specifics (first grazing, wells as Māra's eyes, seed prayers) were not confirmed and were dropped. Šmits records contradictory local beliefs about whether cabbage should be sown on the day, so the page leaves sowing out. No related-festival slug fits; the Lithuanian parallel Apreiškimas/Gandrinės (VLE) has no page.

- **unverified:** Cattle let out for their first spring grazing on Māras diena — Not in Šmits' Pavasara Māra section; Latvian sources place the first driving out of cattle at Jurģi (Šmits, Jurģa diena 12181, 12199).
- **unverified:** The first milk of the season boiled or offered to the threshold as a gift to Māra — Only a single Vecpiebalga record of milk from mottled cows poured under the threshold for good milk yield (Šmits 22635) is confirmed, with no mention of Māra or first milk. The page carries that local record only.
- **unverified:** Women performed rites at wells and springs, seen as Māra's eyes in the earth — Washing in streams before sunrise is confirmed; wells as 'Māra's eyes' is not found and looks invented.
- **unverified:** The threshold is Māra's dwelling zone in domestic space — No source.
- **unverified:** Earth (Māra's body) officially opens; Māra stirs from her winter state; prayers to Māra over seeds — No source links these to the day. The awakening sourced is of the bear, insects and snakes.
- **disputed:** Māra as death-mediator receiving the body at death while Laima assigns fate — Interpretive; not supported by opened sources for this festival.
- **unverified:** Dossier references Biezais 1955 and Zepa 'Māras zeme' 2000 documenting March awakening traditions — Not opened. Zepa attribution could not be confirmed.
- **unverified:** Syncretic with the Annunciation from the 15th century — Earliest found record is 1637 (Umurga); used that instead.

### festival:martindiena (created)

New page. beings: martins, veles; relatedFestivals: mikeli, velu-laiks, ziemassvetki, usindiena. The deity page src/content/deities/gods/*/martins.mdx (not edited, out of scope) carries a detailed festival section that should be shortened to a link to /festivals/martindiena. Several details there are not supported by the sources found: 'black or red rooster', 'nine combs', blood on 'manger beams', a location id 'kurzeme-martins-festival-site', a 'kvass' beer and Martinberni dressed as bears, cranes, goats and wolves; its spinning/settlement-of-accounts claims also lack support. Proposed meta change for martins: references could add Rancane, Nacionala enciklopedija: Martini (https://enciklopedija.lv/skirklis/304329) — the current martins page cites enciklopedija.lv/skirklis/95646, which does not open a Martini article. The festival page lacks nothing verified from the deity page.

- **wrong:** First indoor spinning and weaving began on Martindiena evening — Spinning and knitting were forbidden on Martini evening; flax work and spinning began after Martini (Rancane). Page states the correct version.
- **unverified:** Debts settled and farmhands paid at Martindiena — Not in Rancane or LSM.
- **unverified:** Those who refuse the Martinberni are threatened with a bad harvest — Seen only in a search snippet from a non-scholarly page; not in opened sources.
- **disputed:** Mummers' circuit represents the veli doing a final round of the living — Sources say maskers are seen as otherworldly spirits and Martini closes Velu laiks; the specific 'final round of the veli' interpretation is not stated. Page uses the sourced wording only.
- **unverified:** Rooster blood on doorposts and horses' legs links festival to very ancient pre-Christian animal sacrifice; appeasement of transitional deity Martins — Interpretive; not stated.
- **unverified:** Martindiena is one of the four biggest Latvian annual festivals (LV dossier) — Not found.
- **unverified:** Symbols: white frost, winter mask, blood rite — Generic, dropped.

### festival:meteni (created)

New page. Meteņi is distinct from Užgavėnės (Lithuanian) and linked to it via relatedFestivals both ways (uzgavenes meta already lists meteni). beings left empty. Sources are the Latvian Open-Air Ethnographic Museum (citing Grīns & Grīna 1992; Mellēna et al. 1990) and LSM; no enciklopedija.lv entry on Meteņi was found.

- **unverified:** Also called Aizgavēnis — Only a search-snippet claim for Latgale (Aizgavēņi); not confirmed in a source opened.
- **unverified:** Women ate fatty foods (pig's trotters, blood sausage, beans) so people and livestock would have fat for spring — Museum lists pig's-head dish, peas and baked goods; the specific dishes and purpose not confirmed.
- **unverified:** Masked figures called buļļi; maskers represent chthonic forces and last year's dead; hospitality must not be refused — Only budēļi/ķekatas and their dancing confirmed.
- **unverified:** Some regions burned a straw winter effigy (ziemas tēls) identical to the Lithuanian Morė — Not in museum or LSM sources; a tv3.lv mention of burning straw bundles is not a reliable source.
- **unverified:** Songs address the sowing gods; festival ends with 'limonadēšana' on the ice; Meteņi and Ziemassvētki as the two carnival points — Not found; dossier LV text contains garbled words.
- **unverified:** Documented from 18th-century folk sources; pre-Christian origin — No source found for an 18th-c. first record; period kept generic.
- **disputed:** Solar date 5-7 February (KLKI, LSM children's page) — Sources disagree (6 Feb, 5-6 Feb, lunar reckoning); only the moveable/lunar and pre-Lent dating is on the page.

### festival:mikeli (created)

New page. Overlaps Apjumibas page (Jumis catching, wreath and belt): those customs are only linked, not repeated. Links to /festivals/velu-laiks (page exists, written by another agent) and /festivals/martindiena (this batch). beings: jumis, veles. relatedFestivals: apjumibas, velu-laiks, martindiena, dozinkos. Rancane's ram-horns-in-attic detail omitted (wording unclear in fetched summary).

- **unverified:** All debts settled and farmhands paid / formally dismissed at Mikeli — Neither Rancane nor Jaunupe mentions farmhand payment at Mikeli.
- **unverified:** Grain left in the fields after Mikeli belongs to the field spirits or the dead — Not found.
- **unverified:** Communal 'mikelu mielasts' with first beer from new grain as main activity — Only 'first beer poured for the house god or Jumis' is confirmed; used that instead. 'mikelu mielasts' as a term and Smits attribution not confirmed.
- **unverified:** Harvest wreath hung above the main door or granary as a talisman at Mikeli — Wreath custom belongs to Apjumibas page (hung in house or barn until sowing); not tied to Mikeli in sources.
- **unverified:** Mikeli opens women's indoor textile work (spinning, weaving) — Not in sources for Mikeli.
- **unverified:** Field, grain and barn 'mates' thanked; Jumis carried into the granary — Not stated in the sources opened.
- **unverified:** Mikeli is one of the main Latvian festivals, an echo of the autumn solstice (LV dossier text); Symbol: spindle — Dropped as generic/unsourced.

### festival:pavasario-lygiadienis (nothing-new)

No page created. The 'festival' is not attested in the Lithuanian folk calendar: the VLE overview of Lithuanian calendar feasts has no equinox festival, and the dossier's customs (margučiai, egg rolling, swings) belong to Velykos. Its Latvian 'parallel' Lieldienas is Easter, not an equinox feast (see festival:lieldienas). A future Velykos page could carry the Lithuanian egg and swing customs once sourced. The genuine Lithuanian feast near the equinox is Apreiškimas / Gandrinės (25 March, VLE), which has no target slug.

- **unverified:** Pavasario lygiadienis is a traditional Lithuanian folk festival around 21 March — VLE's overview 'Lietuvių kalendorinių švenčių papročiai' lists the spring feasts (Vieversio diena, Apreiškimas/Gandrinės 25 March, Jurginės, Verbų sekmadienis, Velykos, Šeštinės, Sekminės) with no equinox festival. The equinox appears to be a modern revivalist observance, not a festival in the folk calendar.
- **wrong:** Margučiai painting, egg rolling and swinging mark the equinox — These are Velykos (Easter) customs, not equinox customs. Velykos is not in the festival target list.
- **unverified:** Saulė returns at the equinox; Laima invoked for egg and swing divination; Žemyna invoked for earth awakening — No source opened.
- **unverified:** Dundulienė 1982 and Vėlius 1983 document the equinox in the sacred calendar — Attribution not verified; the dossier's references could not be checked.
- **unverified:** Period: Proto-Baltic; syncretic with Easter from the 15th century — No source.

### festival:perkuno-svente (created)

Page created for the attested first-spring-thunder complex. The slug perkuno-svente was kept as assigned, but the display name is 'Pirmoji perkūnija' because 'Perkūno šventė' itself is not attested. The orchestrator may want to rename the slug to pirmoji-perkunija. relatedFestivals includes grabnycios (target list, another agent) only in meta; prose links only to perkunas, veles and pirmoji-arba. The Laurinkienė PDF has no author line in its text; it sits in the Tautosakos darbai archive next to her signed 'Griaustinio dievas Perkūnas' and matches her 1996 monograph, so it is attributed to her. Proposed for the perkunas deity page (not edited): the first-thunder customs above.

- **unverified:** A festival named 'Perkūno šventė' — No source names a festival 'Perkūno šventė'. The attested occasion is the first spring thunder (pirmoji perkūnija), so the page uses that name under the assigned slug. 'Perkūno diena' is an attested old name, but of Grabnyčios (2 Feb).
- **unverified:** Rolling on the ground called 'grimuoliai' — The term appears in no source; rolling itself is attested (voliotis, verstis kūliu) and is on the page.
- **unverified:** Perkūnas rides a fiery chariot chasing Velnias back into the earth after winter (as the meaning of the first thunder) — Perkūnas striking where the devil hides is a general thunderstorm belief, but no source ties a chariot chase of Velnias to the first spring thunder.
- **unverified:** Linen cloth spread in the fields to be blessed by the rain — Not found in any source. Sources say only that women rolled on the ground for the flax.
- **unverified:** Bread, salt and mead offered at field edges or sacred oaks for Perkūnas at first thunder — Not found for the first thunder.
- **unverified:** Period: Proto-Baltic; attested in folk custom from 16th century — Opened sources rest on 19th–20th-century folklore records; no 16th-century attestation found.
- **unverified:** Symbols oak tree, thunder-axe; Žemyna invoked — Not stated for this occasion.

### festival:perkunos (nothing-new)

No page was created. 'Perkunos festival' is not an attested festival but the dossier's grouping of separate Prussian rites, and its main attribution (to Dusburg) is wrong. Verified material that other pages could use, all from the Tautosakos darbai archive PDF 'Perkūnui skirti ritualai ir šventovė' (likely by N. Laurinkienė, quoting Grunau, the Sudovian Book, Malecki and Praetorius), plus VLE 'Pergrubrijus'. (1) Grunau: Perkūnas stood in the Rikoyto oak between Patrimpo and Patollo, with oak wood burned for him day and night (for romowe-fire). (2) Goat consecration in the Sudovian Book: villages gather, the elder (Wourschkaiti) lays hands on the goat and calls the gods, Parkuns among the 14, and the leftovers are buried before dawn; Malecki places it after the grain harvest (possible future page on the Prussian goat sacrifice). Its authenticity is debated (lituanistika.lt/content/14266). (3) Perkūnas asked for early rain at the spring Pergrubrius feast (added to the pirmoji-arba page). (4) Praetorius: after a storm, animals slaughtered and beer spilled for Perkūnas (for the perkunas deity page).

- **unverified:** A single Old Prussian 'Perkunos Festival' existed — No source names such a festival. Perkūnas (Parkuns) appears in several separate Prussian rites: the Sudovian Book's goat consecration to 14 gods, the spring Pergrubrius sacrifice before ploughing, and a harvest feast. The 'festival' is a modern grouping of these rites.
- **wrong:** Peter of Dusburg (1326) documents fire kept for Perkuns and goat sacrifice — Dusburg describes sacred groves, fields and waters and the Romow sanctuary in Nadruvia, but does not name Perkūnas. Fire for Perkūnas in an oak at Rikoyto comes from Simon Grunau (16th c.), and the goat sacrifice from Grunau and the Sudovian Book (Tautosakos darbai archive, 'Perkūnui skirti ritualai ir šventovė').
- **disputed:** One flame of the Romowe triad fire was Perkuns's portion — Grunau says oak wood burned day and night for Perkūnas, who stood in the oak between Patrimpo and Patollo. 'One of three flames' is the dossier's own elaboration. This belongs to the romowe-fire target.
- **unverified:** During thunderstorms Prussians gathered at the nearest oak, lit fire from lightning-struck bark, sacrificed a goat and poured beer — Not found. Praetorius (17th c., Prussian Lithuania) says the better-off slaughtered a sheep, pig or black cock after a storm, tapped new beer and spilled some for Perkūnas. That is a different rite.
- **unverified:** The goat was Perkuns's preferred sacrifice as a sky animal across Indo-European traditions — Comparative speculation. In the sources the goat is offered to many gods, not to Perkūnas alone.
- **unverified:** Smiths invoked Perkuns; lightning on an oak was his hammer blow — Not found for the Prussians.
- **unverified:** Lightning-struck oaks permanently dedicated to Perkuns with altar clearings; the Teutonic Knights' oak felling seen as desecration of his domain — Not found in an opened source.
- **unverified:** Fabricius (1611) on Prussian oak cult; field-ash fertilisation ritual — Not checked; no supporting source.

### festival:pirmoji-arba (created)

A genuine folk work rite rather than a dated calendar feast, but it is classed with the calendar customs (VLE) and is well attested, so a page was created. The display name is 'Pirmoji vaga'; the slug pirmoji-arba was kept as assigned. The orchestrator may want to rename it to pirmoji-vaga. The 'Perkūnui skirti ritualai ir šventovė' PDF has no author line in its text (it is probably Laurinkienė's), so it is cited without an author. The dossier's Žemyna libation and invocation are rejected as invented.

- **unverified:** Farmer kneels, touches the soil and pours a libation of beer, mead or milk to Žemyna, saying 'Žemyna, mother, open your body to receive the seed' — This formula and libation appear in no source; it looks invented. Not on the page.
- **unverified:** The ploughshare as the male principle entering Žemyna's body; first furrow as hierogamy (attributed to Beresnevičius 2004) — Interpretation not found; the attribution could not be checked.
- **unverified:** Žemėpatis and Lauksargis invoked to guard the boundary between ploughed and unploughed ground — Not found in any source.
- **unverified:** Laima watches, and the straightness of the first furrow is an omen for the harvest — Not found in any source.
- **unverified:** Vėlius (1983) documents the specific verbal formula of the Žemyna address — Fake-looking attribution; not checked and not cited.
- **unverified:** Period: Proto-Baltic; documented from 17th-century visitors' reports — No 17th-century report found; the page uses the 16th-century Sudovian Book (Prussian parallel) and 20th-century LTA records.
- **unverified:** Name 'Pirmoji arba' — Sources use 'pirmoji vaga' (first furrow); 'arba' is not the attested term (dialectal 'orė' means ploughing). The display name is Pirmoji vaga; the slug was kept as assigned.
- **disputed:** Buried bread offering specifically for Žemyna; libation vessel as symbol — Burying bread and salt in the field at the start of field work is attested (VLE) and is on the page, but no source links it to Žemyna.

### festival:romowe-fire (nothing-new)

Not a genuine attested festival: Romowe is a sanctuary. No page created. Verified for possible use on the romuva-sanctuary location page (not edited, outside batch): VLE Romuva says Dusburg (1326) placed Romuva in Nadruva in the middle of Prussia and called the krivis a chief priest honoured like a pope by Prussians, Lithuanians and Livonian peoples; Grunau called it Rikojotu; its location is disputed (Varmia, Notanga, Sambia, Nadruva).

- **wrong:** A 'Romowe Fire Festival' existed as a ritual festival — Romuva/Romowe is described as the chief Prussian sanctuary (šventvietė), not a festival (VLE: Romuva, https://www.vle.lt/straipsnis/romuva/). The 'festival' framing is a dossier invention; the subject belongs on the existing location pages romuva-sanctuary / romuva-grove.
- **wrong:** Dusburg describes an evergreen oak with cloth images of Patollo, Patrimpas and Perkunas and an eternal fire at Romowe — VLE (Romuva) attributes to Dusburg only the location in Nadruva and the krivis obeyed like a pope; the oak/three-idol scene is Grunau's (Rikojotu) later, unreliable account. Conflation in dossier.
- **unverified:** Fire relit only by friction; fed only with dry oak; fence-cloths; staffa Kriwia summons; Worskaito fire-keepers — Not confirmed in any opened reliable source; Grunau-derived at best.
- **unverified:** Teutonic Knights extinguished the Romowe fire c. 1350-1400, marking the end of Prussian religion — No source found; VLE says even the site's location is not established.
- **unverified:** Einhorn, Historia Lettica (1649) refers to Prussian fire practices — Einhorn wrote on Latvians; attribution not confirmed.

### festival:sambariai (created)

Sambariai is a genuine attested Lithuanian custom/feast (Vaitkeviciene capitalises it as a festival name), but not a single-date autumn feast as the dossier claimed. Season set to spring / calendarOrder 146 because ethnography most often ties it to Sekmines; date field explains it recurred through the year. beings: zemyna, zemepatis. relatedFestivals: sekmines only (peterdiena page is the Latvian Peterdiena, not Lithuanian Petrines). The Latvian dossier section (Mikeli/Apjumibas as parallels) was not used. Page numbers of both Tautosakos darbai articles given as start page + ff. because the end page was not confirmed.

- **wrong:** Sambariai is an autumn harvest feast held after the grain harvest in September or October — Sources show sambariai were held many times a year (spring sowing, Sekmines, Petrines, reaping, threshing, December). Page gives the attested dates.
- **unverified:** Beer dedicated to the brewing deity Ragutis / Raguciene — Sources name Zemyna and Zemepatis as recipients; no source ties Ragutis to sambariai.
- **unverified:** Bread and first flour presented to the barn spirit Gabjauja — Not in Laurinkiene or Vaitkeviciene.
- **unverified:** The last sheaf (Jievaras) carried to the feast as centrepiece — No source links Jievaras to sambariai.
- **unverified:** Settled debts between neighbours; closed the agricultural year before ancestor season — Not found in sources.
- **unverified:** Documented by Velius (1983) as one of the oldest forms of community ritual; Beresnevicius analysis of bond-renewal — Could not open/confirm these attributions.
- **wrong:** Alt name sambūriai, 'gatherings'; Period: Proto-Baltic; attested from 17th-century sources — Earliest record found is 1593 (16th c.); sambūris is a different word; Proto-Baltic dating unsupported.
- **unverified:** Communal threshing floor / largest barn as venue; roasted meats, cheese — Not stated in sources.

### festival:sekmines (created)

New page. Sekminės is the Christian Pentecost with a well-recorded Lithuanian folk layer; page covers both. beings left empty (no verified deity invoked). relatedFestivals rasos (kupolės season) and sambariai (sambaris at Sekminės); the sambariai page is being written by another agent, so no prose link to it. LV text keeps Sekminės undeclined as a Lithuanian term.

- **unverified:** Sekminės aligned with Christian Pentecost from the 15th century — No source gives this date for Lithuania.
- **unverified:** Patron deities Medeina/Medinė, Kaupolis/Kupolė and Žemyna were invoked at Sekminės — Sources describe greenery, herding and field customs but name no deities invoked at Sekminės.
- **unverified:** The birch is the earthly form of the World Tree — Interpretive claim not found in any opened source.
- **disputed:** Name derives from 'sekminis' (seventh) — VLE confirms only the link to the seventh Sunday after Easter; the exact form 'sekminis' is not given. The page says only that the name refers to the number seven.
- **unverified:** Dundulienė, Medis senovės lietuvių tikėjimuose (1979) analyses Sekminės birch decoration — Could not open the book; not cited.
- **unverified:** Symbols 'flower garland', 'green pathway'; ritual 'processions' — Generic items not stated as such; only the specific attested customs (herders' procession, wreathed crosses) are on the page.

### festival:sodnu (nothing-new)

Not a genuine attested festival: the name 'Sodnu' is not attested and the subject is a funeral rite, not a calendar feast. No page created. If wanted, Prussian funeral customs forbidden by the Christburg treaty could go on a Patollo or a Prussian funerary page after checking the treaty text (Balsys article).

- **unverified:** 'Sodnu/Sodne/Sodin' is the Old Prussian name of a funeral feast — No reliable source uses this term; searches of VLE (Christburgo taika) and scholarly literature on the Christburg treaty return the terms tulissones/ligaschones (funeral priests), never 'Sodne'. Appears invented.
- **wrong:** The Treaty of Christburg (1249) names and condemns the Sodne rite — VLE: Christburgo taika (https://www.vle.lt/straipsnis/christburgo-taika/) says the treaty obliged baptised Prussians to renounce listed pagan rites; no 'Sodne' is named. See also Balsys, 'On Tillussones and Ligashones Named in the Treaty of Christburg, 1249' (ceeol.com/search/article-detail?id=582272).
- **unverified:** Dead souls (dwassos) remain at the mound before going to Patollo; Ilginen revisits — Not confirmed; 'dwassos' and the Būga attribution could not be found.
- **unverified:** Horse and weapon burning, communal drinking at cremations of Prussians — Plausible from archaeology/the treaty, but not opened in a source that ties it to a named festival; a funeral rite is not a calendar festival in any case.

### festival:velines (merged)

Page already existed. Meta-out only changes relatedFestivals [] -> ["velu-laiks"] and adds the reference 'Visuotinė lietuvių enciklopedija: Vėlinės (https://www.vle.lt/straipsnis/velines/)'; everything else copied unchanged from meta.ts. Note: VLE 'Ilgės' headword is a different topic (a 16th-17th c. peasant levy), so it was not cited.

- **wrong:** Ilgės were biannual equinoctial ancestor feasts (around 21 March and 21 September) — VLE: Vėlinės places Ilgės from late October to early November; no reliable source for an equinox timing.
- **unverified:** The name Ilgės derives from ilgas 'long' (equal day/night or long procession of shades) — No etymology given in VLE; speculative dossier invention.
- **unverified:** Ilgės rites held in sacred groves (alkos) with mead offerings — Not found in VLE or LRT sources.
- **unverified:** Velnias as lord of the dead presides over/permits the visitation; Giltinė is appeased on Vėlinės night — No reliable source ties Velnias or Giltinė to Vėlinės ritual; omitted.
- **wrong:** Vėlinės observed 31 October to 2 November — VLE: 2 November, with All Saints 1 November and octave 1-8 November; 31 October not part of the feast.
- **unverified:** Symbols: empty plate, threshold offerings, bread loaves; Proto-Baltic period — Generic dossier metadata with no source; period kept as on page (Łasicki c. 1582).
- **unverified:** Attributions to Vėlius (1983), Beresnevičius (2004), Gimbutas (1999) for specific Vėlinės analyses — Specific content of these attributions not checked; not added as references.

### festival:velu-laiks (created)

New Latvian festival page; genuine attested folk season. relatedFestivals uses mikeli and martindiena from the festival target list (pages may not exist yet; drop them at merge if not created). beings: only veles (veļu māte has no own slug; it is an altName of veliuona, but its link to the festival is unverified). The Velines page (same batch) now links to /festivals/velu-laiks and its meta-out adds relatedFestivals ["velu-laiks"]. Not folded into velines: Vėlinės is a Lithuanian single-day feast, Veļu laiks a Latvian multi-week season.

- **unverified:** Veļu māte presides as gatekeeper who opens and closes the passage for the veļi during Veļu laiks — None of the sources consulted on Veļu laiks mentions Veļu māte in its rites; not added and not linked in beings.
- **unverified:** Food set out on the doorstep overnight; bathhouse heated for the dead to cleanse themselves — Sources say food was placed in the bathhouse/granary/barn; no doorstep offering or bathing of the dead found for Latvia (bathhouse heating is a Lithuanian/Łasicki detail).
- **unverified:** Bonfires lit at crossroads or field-edges to guide spirits and ward off malicious ones — Not found; only modern cemetery bonfires by some people mentioned (LSM 2014), not added.
- **unverified:** Season ends with farewell formula and sweeping the threshold (farewell broom) — Sources give the torch chopped on the threshold and verbal dismissal, not sweeping; broom omitted.
- **unverified:** Two modes: hosting own ancestors vs warding off stranger/hostile spirits — Not stated in the sources opened.
- **unverified:** Period: Proto-Baltic; partially merged with All Souls (Nov 2) — Only that 1-2 Nov nights were kept in some places is sourced; no Proto-Baltic claim.
- **unverified:** Šmits and Biezais documented crossroads bonfires, formal release ceremony and Veļu māte's eschatological role; Barons has dainas invoking Veļu māte for Veļu laiks — Specific attributions not checked; Šmits cited only indirectly via Rudzītis.

### festival:ziemassvetki (created)

New page from the ziemassvetki, bluka_vakars and budeli dossiers; dossier content largely replaced by facts from A. Rancāne's National Encyclopedia entry and the Open-Air Museum article. Bluķa vakars is folded in as the festival eve (not a separate page). Cross-linked with Kūčios (Latvian Kūču vakars named after the same dish kūča).

- **unverified:** Ziemassvētki observed 21-26 December as a fixed span — Sources give the solstice, three (four) days, and the holy evenings to 6 Jan; the 21-26 span was not found.
- **wrong:** The bluķis is dragged by horse sleigh around the outbuildings; unique Latvian element not found elsewhere — Sources describe pulling with ropes/rolling house to house; the same custom is documented in Lithuania (blukis).
- **unverified:** Bluķa vakars strongest in Kurzeme and Vidzeme; observed 21-22 Dec — No regional concentration found in the sources opened.
- **unverified:** Māra, Laima and the veļi acknowledged at Bluķa vakars; songs invoke Dievs and Saule to return — Not in Rancāne or LEBM; only the Sun's renewal and straw as realm of the dead are on the page.
- **unverified:** Log decorated with a carved face of departing winter; burning at dawn; left at the threshold overnight — Not found.
- **unverified:** Budēļi as the general name of Ziemassvētki mummers; Ķekatas in Kurzeme; 'Ziemsvētku kaļķi'; mummers embody veļi/forest spirits; refusing them brings crop failure — Rancāne lists other regional names (kaladnīki, čigāni, būzuļi...); budēļi/ķekatas confirmed only for Meteņi/general masking; the embodiment and curse claims not found.
- **unverified:** Extra place set for the dead; current form blends with Christianity from the 15th century — Not found in reliable sources opened.
- **unverified:** Masking season runs from Mārtiņi to Meteņi (LSM) — Found only in an LSM news report narration; not added.

### location:aukstaiciai-lake (nothing-new)

No file edited: nothing on this page or in the dossier could be confirmed, and the site is fictional by the dossier's own admission. WARNING for orchestrator/user: aukstaiciaiLakeMeta (src/content/locations/meta.ts) carries an invented reference 'Lietuvos kultūros vertybių registras / VLE: Lake Moon Ladder (https://kvr.kultura.lt/)' and the reference 'VLE: Menulis' points to an astronomy article; the EN body ends with stray '***' and LT/LV bodies are machine-translated dossier prose with unverified claims (tides, fish schools). Recommend removing this location or replacing it with a real Aukstaitija lake site. Verified leads for the menulis deity page instead: moon usually acts with the sun in myth (kinship, marriage), myths explain phases and spots, links to vegetation, life and death; Dusburg (14th c.) says Prussians worshipped sun, moon and stars - VLE 'menulio kultas' https://www.vle.lt/straipsnis/menulio-kultas/; Latvian Meness common in farming beliefs, tied to growth and waning, becoming and dying, many legends on the origin of the moon's spots, and a small daina cycle with the moon as a soldier - T. Kencis, Latviesu mitologija, Nacionala enciklopedija https://enciklopedija.lv/skirklis/242766.

- **unverified:** 'Lake Moon Ladder' (Ezero Menulio Kopecios) as a sacred lake in the Aukstaitija lake district at 55.4 N 25.0 E — The dossier itself states it is 'a project-invented location not found in the scholarly record'; no source names such a site.
- **unverified:** Fisherfolk wait for the moon-ladder reflection before casting nets (meta significance) — No source; invented.
- **unverified:** Menulis regulated fishermen's lives by controlling tides, visibility of underwater life and behaviour of fish schools — Not found in VLE (Menulis is an astronomy article; 'menulio kultas' has no such content) or other sources opened.
- **unverified:** Moonlight 'ladder' on still water associated with ancestors ascending; well-developed Latvian daina motif of souls travelling by moonlight (Barons, Smits vol. 9) — No source found; Kencis (LNE) lists moon beliefs on farming, growth/decline, moon-spot legends and a soldier cycle, nothing about souls on moonlight paths.
- **unverified:** Lasicki notes Menulis as consulted at night journeys and fishing — Not confirmed; Dusburg's report that Prussians worshipped sun, moon and stars is the attested early source (VLE menulio kultas).
- **unverified:** Menulis rode a horse / drove a chariot and was punished by Saule or Perkunas for inconstancy — Well-known myth but not confirmed in a source opened this run; in any case it belongs on the menulis page, not on an invented site.
- **wrong:** VLE Menulis entry on night-travel and fisher belief — VLE 'Menulis' is purely astronomical.

### location:aukstaitija-oaks (merged)

The old en file had lost its import/meta header (it was a bare paragraph ending in '***'); restored the standard header. Rewrote all three files into the 6-section location structure (Name & History / Meaning & Interpretations / The Oaks / The Sacred Groves / Customs / Sources), replacing unverified prose (resonating oaks, solstice barley offerings) with verified facts on the Perkūnas oak cult. The site is project-invented (dossier: no documented site near Molėtai); the page therefore describes the attested cult in general and makes no claim about a historical site at these coordinates. Proposed meta changes (src/content/locations/meta.ts, not edited): significance 'Offerings of iron nails and barley…' is unverified and should be reworded (e.g. to oak-fire and lightning-struck trees); tribe 'All Baltic Tribes' could become Lithuanians (Aukštaitians); the reference 'Lietuvos kultūros vertybių registras / VLE: Aukštaitija Thunder Oaks (https://kvr.kultura.lt/)' looks fabricated (no such register entry) and should be replaced with: VLE 'medžių kultas' (https://www.vle.lt/straipsnis/medziu-kultas/), VLE 'Perkūnas', Keturakienė 2011 (Acta humanitarica universitatis Saulensis 13).

- **unverified:** Split oaks 'resonate' / were maintained as resonating chambers when storms pass — No source; removed from the page (it was on the old page and in the dossier).
- **unverified:** Barley offerings scattered at the roots at the summer solstice; barley sacrifice for crop safety; barley garland symbol — No source found linking barley offerings or solstice rites to Perkūnas oaks; removed from the page.
- **unverified:** Stryjkowski describes eternal fires kept beneath sacred oaks and belief that Perkūnas resides in high-canopy trees — Not checked in Stryjkowski's text; the comparable eternal-fire and oak-dwelling facts were placed with verified sources (Długosz, Rostowski, Gimbutienė) instead.
- **wrong:** Łasicki links Percunus 'inseparably to the oak' and to the wider Aukštaitijan region — Łasicki's text (Mannhardt ed.) names Percunos as god of thunder of the Samogitians but has no oak passage (no 'quercus' in the text).
- **unverified:** Cult maintenance attested through 16th–17th-century Jesuit mission reports at this site; thunder divination function — The site itself is a project-invented location (the dossier says so); general Jesuit reports on sacred forests were used only as general context.
- **unverified:** Dundulienė 1979, Laurinkienė 1996 as sources for ridge oaks as 'conductors' of divine contact — Not opened; not cited.

### location:druskininkai-mist (nothing-new)

No dossier claim about this site could be confirmed, so no file was edited. WARNING for the orchestrator/user: the existing page (EN body, the LT/LV bodies, and druskininkaiMistMeta description/significance) consists entirely of this unverified material, and the site itself appears fictional. The EN file has no import/export meta header and no 6-section structure and ends with stray '***'; LT/LV bodies are machine-translated dossier prose with errors (e.g. LT 'brazdu', LV 'Nemunas Miglas Ieleja'). The meta reference 'Lietuvos kultūros vertybių registras / VLE: Nemunas Mist Hollow (https://kvr.kultura.lt/)' is not a real register entry. Recommend removing this location or replacing it with a real site (e.g. folding into svendubres-stone, or a Raigardas valley page: VLE https://www.vle.lt/straipsnis/svendubres-akmuo/ and druskininkai.lt legends https://druskininkai.lt/?p=19962 as leads). General Velnias facts (swamps, will-o'-wisps) belong on the velnias page, not here. I did not delete or restructure the page, as that is beyond this merge.

- **unverified:** A bog clearing on the Nemunas near Druskininkai ('Nemunas Mist Hollow') was a Velnias cult/threshold site for river and travel petitions — No such site in Druskininkai heritage, tourism or folklore material (druskininkai.lt legends page, VLE, pazinkdzukija.lt). The real devil-related sites nearby are the Švendubrė Devil's Stone (already its own location page, svendubres-stone) and the Raigardas valley legend (Perkūnas punishing a feasting town). The site appears invented.
- **unverified:** Travellers left rye bread (Velnias's 'preferred food') and silver coins on raised stones above the waterline to trade for safe passage — No record found; also on the existing page body and meta significance.
- **unverified:** Will-o'-wisps watched for direction of movement to decide whether to cross; wisps as Velnias's presence or his invisible cattle — No source for this divination; the Lithuanian term given ('šviečiantys vandens dvasios') is not a folk term.
- **unverified:** Tapping walking sticks on a boardwalk; a doubled echo = Velnias demanding a coin in the moss; hoof marks in the mud next morning = Velnias's cattle accepting the trade — No source; dossier invention (also on existing EN/LT/LV page bodies).
- **wrong:** Lasicki notes Velnias as god of the dead and cattle among Samogitians with rye-bread offerings; Šmits vol. 8 documents Veļi as a 'Velnias variant' moving along watery paths; Vėlius BRMŠ vol. 2 treats bogs as Velnias's primary habitat — Lasicki's list has Vielona (god of souls, offerings when the dead are fed), not a cattle-god Velnias with rye bread; Latvian veļi are souls of the dead, not a variant of Velnias. Attributions appear fabricated.
- **unverified:** Region Dzūkija (Dainava); tribe Dzūkai; period pre-Christian, bog-crossing offerings documented through the 19th century — Region/tribe trivially follow from the invented location; the period claim has no source.

### location:dzukija-meadow (merged)

The whole previous body (EN had no import header and stray '***'; LT/LV long invented Austėja passages about a fictional 'Honey Verge' meadow) was replaced with a 6-section page on Dzūkian tree beekeeping. Proposed meta changes (locations/meta.ts dzukijaMeadowMeta, not edited): name -> 'Dzūkian Tree Beekeeping (Musteika)' / 'Dzūkų drevinė bitininkystė (Musteika)' / 'Dzūku koku dravniecība (Musteika)'; coordinates -> Musteika approx. [54.03, 24.37]; description -> 'Hollow pines of the Dzūkija pine forests where tree beekeeping survives'; significance -> 'Archaic tree beekeeping, revived at Musteika in 2006 and listed as intangible heritage'; siteType should not be 'Sacrifice / offering sites'; period -> '16th–17th c. peak; living tradition'; references -> VLE 'Lietuvos bitininkystė', VLE 'Musteika', LNKC Sąvadas 2019, Łasicki 1615 (drop 'Dundulienė: Gyvūnai' and the generic kvr.kultura.lt line). deity 'austeja' is acceptable (Łasicki's bee goddess).

- **unverified:** Linden sacred to Austėja (flowers fed bees, wood for carved hives, scent = her calm authority) — No source links the linden to Austėja.
- **unverified:** Carved hive stands rubbed with wax; listening to how fast bees settle as permission to cut comb — Invented page lore; removed.
- **unverified:** Herb smoke blown toward storm clouds; low plume means storms pass — Not found in Balys or other opened sources; removed.
- **unverified:** Comb offerings to the linden; bee-settling divination at this site — Removed.
- **unverified:** Austėja oversaw bees together with sky gods; hive mirrors heavenly order — Removed; Łasicki's actual pairing is with Žemyna.

### location:gauja-corridor (merged)

The old body was fictional ('Gauja Shadow Corridor', amber light bands, bark slips; EN lacked the import header). Rewritten as a 6-section page on Gūtmaņa ala, the documented worship site of the Gauja valley; only one reliable source (VLE) could be confirmed. Proposed meta (locations/meta.ts gaujaCorridorMeta, not edited): name -> 'Gūtmaņa Cave (Gauja Valley)' / 'Gūtmanio ola (Gaujos slėnis)' / 'Gūtmaņa ala (Gaujas senleja)'; coordinates -> [57.176, 24.842]; siteType -> sacred cave / spring rather than 'Sacred groves'; description -> 'The largest cave in the Baltics, in the sandstone of the Gauja valley, with a healing spring'; significance -> 'Place of worship until the 19th century; its spring water was held to heal'; period -> 'Worship until 19th c.; first mentioned 1774'; deity 'medine' has no source for this site (consider removing); references -> VLE 'Gūtmanio ola' (https://www.vle.lt/straipsnis/gutmanio-ola/); drop the non-existent enciklopedija.lv 'Gauja Shadow Corridor' URL and 'LNE: Meža māte'.

- **unverified:** Site dedicated to Mežamāte/Medeina as guardian of pilgrims and timber-gatherers — No reliable native source opened; only pantheon.org / Wikipedia describe Meža māte generally (forest and animals), nothing about the Gauja or pilgrims.
- **unverified:** Pilgrims walk only within amber light bands; bark slips with family names hung on branches; wind direction approves departure — Invented page lore; removed.
- **unverified:** Urtāns documents an 'amber-light corridor' pilgrimage route in the Gauja valley — Not found; appears fabricated.
- **unverified:** Biezais treats Mežamāte as distinct with an amber-and-light association — Not found.
- **unverified:** Peasants left coins and pieces of clothing as offerings in the Gūtmaņa ala spring (Fischer, Mellin) — Only on senvietas.lv (private database, CC BY-SA) and its mirror redzet.lv; not confirmed in a scholarly source, so left off the page. Good lead for a later check of Fischer 1791 / Urtāns.

### location:jurmala-shore (merged)

Old page (EN 2 paragraphs with no import header; LT/LV 1 paragraph) consisted entirely of an unverified amber-oracle/sun-veil legend; replaced with a 6-section page (format of kolka-surge) carrying verified local history and general Latvian sun-and-sea song motifs (explicitly not claimed as site-specific cult). EN file previously lacked the import/meta header; added. PROPOSED META CHANGES (locations/meta.ts jurmalaShoreMeta): name 'Jūrmala Veil' -> 'Jūrmala Shore' (lt 'Jūrmalos pajūris', lv 'Jūrmalas jūrmala'/'Jūrmalas krasts'); description/significance: drop amber-bead offering claim, e.g. 'The Gulf of Riga shore, setting of Latvian songs of the sun sinking into the sea'; siteType 'Seasonal festival locations' is unsupported; references: remove fake enciklopedija.lv 'Jūrmala Veil' URL, add Kokare (folklore.ee), VLE 'Saulės dukterys', LV portāls and LSM articles; period 'Medieval / Folk' -> e.g. 'Stone Age settlement; folklore (19th-20th c. records)'; tribe 'Curonians / Latvians' unverified for this coast (historically Livonian area) — consider 'Livonians / Latvians' only after checking.

- **unverified:** Amber-bead oracle: beads buried at low tide and checked at dusk to decide whether boats may sail (attributed to Šmits, Latviešu pasakas un teikas vol. 3) — No source found; the old page consisted only of this claim and the 'sun's veil' haze legend. Removed.
- **unverified:** Golden haze over the surf is a veil laid by the sun to guard fishermen / Saule's last garment before entering the water — No folklore source found; removed.
- **unverified:** Saule descends each evening into the sea to wash her horses (Barons) — Kokare does not mention horse bathing; existing Saule page cites suiti.lv only. Not added to this page.
- **unverified:** Einhorn (Historia Lettica 1649) on coastal evening sea rituals for safe travel — Not found; not added.
- **wrong:** LNE entry on Jūrmala's pre-Christian amber and sun veneration ('latvijasenoklopedija.lv') — Fake/non-existent URL; meta.ts also cites a non-existent enciklopedija.lv 'Jūrmala Veil' entry.
- **unverified:** Biezais discusses amber as a votive medium at the sea — Not checked/confirmed.

### location:kaunas-hearth (nothing-new)

No dossier claim confirmed; MDX not edited. WARNING: existing page body is the same unsourced material (EN no 6-section structure, stray '***'); the site appears fictional. Meta reference 'Lietuvos kultūros vertybių registras / VLE: Kaunas Hearth Archive (https://kvr.kultura.lt/)' is the registry homepage, not an entry, and should be removed. Recommend removing or replacing this location rather than keeping invented lore.

- **unverified:** 'Kaunas Hearth Archive', an old brick kiln in Kaunas where neighbours pool household embers before storms — No such site or custom found; appears invented.
- **unverified:** Ash sifted after storms for bright flecks (pieces of Gabija's living spirit) mixed into firewood bundles carried home to relight stoves — No source; invented ritual.
- **unverified:** Lightning nights critical because Perkūnas, the force Gabija stood against, could strike homes — No source frames Gabija as opposed to Perkūnas; not added.
- **unverified:** Jesuit mission reports (1569-1650) document communal fire-preservation during storms; Vėlius BRMŠ compiles communal ember-sharing practices; Stryjkowski on sacred fire in noble households with attending priests — Attributions not located; likely fabricated.
- **unverified:** Łasicki first records Gabija ('Gabjauja' in grain-storage variant) — Gabjauja in Łasicki is a separate entry (a god of riches/grain); conflating it with Gabija belongs to the deity pages' fact-check, not this location. Not added.
- **unverified:** Hearth fire never allowed to go out; Gabija fed salt, bread and beer — General Gabija lore belongs on the gabija deity page; not verified here and not tied to Kaunas.

### location:kernave-mounds (merged)

Previous body (all 3 langs) was an invented Zemyna ritual and was replaced by a 6-section location page. Proposed meta changes (meta.ts not edited): description en 'Five hillforts above the Pajauta valley on the Neris, a medieval Lithuanian centre first named in 1279' (+lt/lv); significance en 'Ducal seat under Traidenis, legendary seat of Duke Kernius; UNESCO World Heritage site (2004)'; deity 'zemyna' is unsupported - consider 'pajauta' or none; period 'First mentioned 1279 (13th c.)'; siteType 'Hillforts'; references: VLE Kernave (https://www.vle.lt/straipsnis/kernave/), VLE Kernius (https://www.vle.lt/straipsnis/kernius/), kernave.lt Site history. Name 'Kernave Earth Ridges' is unusual; 'Kernave Hillforts' / 'Kernaves piliakalniai' / 'Kernaves pilskalni' (LV also 'Kernave' not 'Kernave' with macron) would match sources. The festival page rasos mentions Kernave gatherings but not the Simkunaite-advised scenario (verified detail now on this page; festival file not edited).

- **wrong:** Equinox soil-turning by hand on the ridges; clay bowls dried until they crack, cracks read as number of prospering families — Invented ritual; no source (VLE Kernave, kernave.lt) mentions anything like it. Removed from the page (it was the entire previous body).
- **unverified:** Families pour milk into the earth and press palms into soil as Zemyna offering at Kernave; Kernave mounds as Zemyna shrines — No source links Kernave to a Zemyna cult. Removed from page; meta deity/significance should change.
- **wrong:** Night vigils with ancestral songs; breath heard returning from the earth — Invented; removed.
- **unverified:** Kernave as royal cremation site — VLE names only the Kriveikiskis burial ground, no cremation rite described.
- **unverified:** Lasicki documents Zemyna milk offerings; Dunduliene documents equinox soil-turning at mound sites; Gimbutas palm-to-earth gesture — Attributions not confirmed and irrelevant to Kernave.
- **unverified:** Lizdeika's priestesses kept a sacred fire on Aukuras Hill; Pajauta valley named after Pajauta (earlier agent lead from ldkistorija.lt) — Not used: ldkistorija.lt is a popular portal, and VLE/kernave.lt do not mention the sacred fire legend.

### location:klaipeda-drift (nothing-new)

No dossier claim could be confirmed; no file edited. WARNING for the orchestrator/user: the existing page (EN/LT/LV bodies and klaipedaDriftMeta description/significance) is made of this unverified material, and the 'Klaipėda Drift Line' as a cult site appears invented. The EN file has no import/export meta header and no 6-section structure and ends with stray '***'; LT/LV bodies are machine-translated dossier prose (e.g. LT 'panteothe'). The meta reference 'Lietuvos kultūros vertybių registras / VLE: Klaipėda Drift Line (https://kvr.kultura.lt/)' is not a real register entry. Recommend removing the location or replacing it with a real coastal site with sourced lore (leads: the Neringa legend in which Bangpūtys raises a storm; fishermen's wind/storm beliefs such as whistling calling up wind, reported in Lithuanian ethnographic journals, e.g. LLTI Tautosakos darbai). Bangpūtys material belongs on the bangputys page (already merged by another agent).

- **unverified:** A Klaipėda drift line where amber was sorted after storms by clarity: clear amber = Bangpūtys's calm aspect, gifted to sailors as voyage charms; cloudy/dark amber = his destructive aspect, put on windowsills to absorb storm luck — No Lithuanian folklore or ethnographic source found tying amber sorting or amber divination to Bangpūtys or to Klaipėda; also on the existing page body and meta.
- **unverified:** Sailors read sand-drift patterns daily to judge Bangpūtys's 'double nature'; children mark the high-tide line, a farther retreat meaning Bangpūtys is generous — No source; Bangpūtys is known only from Łasicki's one-line list entry (sea/wave god) and later reconstructions; no 'dual wind-wave' nature is attested.
- **unverified:** Balys (1956) records an amber-divination tradition at coastal drift lines; Kerbelytė's catalogue lists fishermen's narratives of Bangpūtys and amber-reading as a pre-voyage rite — Not located; attributions follow the fabricated-citation pattern of other dossiers.
- **wrong:** Gimbutas, The Balts (1963) documents amber as a ritual medium linking the sea-deity's realm with human requests; Tacitus records Baltic amber-gatherers' sea-deity veneration — Tacitus (Germania 45) says the Aestii gather amber and worship the Mother of the Gods (wearing boar emblems) - not a sea deity; the Gimbutas claim was not found.
- **unverified:** VLE entry on Bangpūtys associates the deity with the Baltic amber coasts — No such statement found.
- **unverified:** Tribe: Curonians; period: amber drift-reading documented into the 19th century — No documentation found.

### location:kolka-surge (merged)

Rewrote all three files into the 6-section location structure (EN file previously lacked the import/export meta header and ended with stray '***'; LT/LV were machine-translated dossier prose). Removed the existing twin-face vane / foam-ridge / Bangputys material because no source supports it and it derives from a dossier with fabricated citations. Proposed meta changes for kolkaSurgeMeta in src/content/locations/meta.ts (not edited): name -> 'Cape Kolka' / 'Kolkos kyšulys' / 'Kolkasrags' (the 'Surge Watch' name is invented); description -> e.g. 'Sandy cape at the mouth of the Gulf of Riga, said in legend to be sand dropped by the devil'; significance -> drop the twin-face vanes, e.g. 'Livonian legend tells that the devil dropped his sand here at cockcrow while building a dam to Saaremaa'; deity 'bangputys' -> remove (or 'velnias' if a devil link is wanted); siteType 'Springs, rivers, lakes with cult significance' does not fit (cape/landscape legend); tribe -> 'Livonians / Curonians'; period -> 'Medieval (runestone c. 1040) / Folk legend'; references -> replace 'Barons: Latvju Dainas', 'LNE: Bangputys' and the non-existent enciklopedija.lv 'Kolka Surge Watch' URL with Marinska 2015 (https://dom.lndb.lv/data/obj/file/31738411.pdf) and Rancane, Martini (https://enciklopedija.lv/skirklis/304329-M%C4%81rti%C5%86i); coordinates [57.75, 22.58] are acceptable (cape tip c. 57.757, 22.59). The martindiena festival page already covers the 1852 Kolka record; nothing missing there.

- **unverified:** Twin-face carved wind vanes at the cape; boats delayed or sent out depending on which face turned first (also on the existing page body and meta significance) — No trace in Latvian/Livonian folklore sources found; the dossier's supporting citations look fabricated. Removed from the page body (it was unsourced dossier prose).
- **unverified:** Foam ridges at the cape as communal divination; children jump them counting days until calm; silence rule so as not to wake Bangputys (also on the existing EN page) — No source found; removed from the page.
- **wrong:** Site dedicated to Bangputys as a dual-faced Latvian coastal wind deity — Bangputys is a Lithuanian figure from Lasicki's list, not a Latvian coastal deity; no source ties him or any dual wind deity to Kolka.
- **unverified:** Smits, Latviesu pasakas un teikas vol. 14 documents Kolka twin-spirit veneration; Einhorn 1649 documents cape wind divination; Barons dainas on twin-face offerings at headlands; Biezais on dual sea-wind; LNE entry on Kolkasrags' pre-Christian maritime ritual significance — None of these passages could be located; the cited 'latvijasenoklopedija.lv' domain does not exist. Attributions appear fabricated.
- **unverified:** Period: pre-Christian; documented in 17th-century Livonian coastal ethnography — No such documentation found.

### location:latgale-hive (merged)

The whole previous body (EN had no import header, LT/LV long invented Austeja passages) was fabricated and is replaced by a short 6-section page on Latvian dore (hollow bee-tree) beekeeping, sourced from LSM. Only one reliable source (LSM 2024) could be opened; LR2 'Dizkoku stasts' (valns guard board, thousands of bee trees, autumn harvest) redirected and could not be read, so those details were left out. Proposed meta changes (not edited): rename to 'Hollow bee trees (dores)' / 'Bičių drevės (dores)' / 'Doru koki'; description 'Old pines, lindens and oaks with bee hollows, the beginnings of Latvian beekeeping'; significance 'Hollow bee trees with ownership marks, at least a thousand years of forest beekeeping'; remove deity 'austeja' (no Latgale/Latvian link); region Latvia (no Latgale evidence; coordinates are a generic Latgale point); period 'At least 1000 years (medieval)'; siteType should not be 'World tree analog'; references: LSM 2024 article URL. Also deities/meta/part-a.ts line ~912 links a deity to latgale-hive (check significance text there).

- **unverified:** A specific very old hollow linden in Latgale fitted with clay plugs and guarded by woven charms — No such site found; appears invented. Page rewritten around the attested dore (hollow bee tree) tradition.
- **wrong:** Villagers whisper wishes into the hollow, seal it with honeycomb-shaped clay; uncracked clay means the wish is heard — Invented ritual, no source; removed from the page.
- **wrong:** Lanterns hung on harvest nights; their sway decides when to take the last frames from forest hives — Invented; also anachronistic (frames belong to modern hives). Removed.
- **unverified:** Site is an Austeja/Mara border site; hollow linden as world-tree analog; Austeja linked to world-tree structure via the bee — No source; Austeja is Lithuanian (Lasicki) and no Latvian/Latgalian link found.
- **unverified:** Smits vol. 6 documents Latgalian hollow-tree wishes; Biezais on linden as boundary tree between Mara and sky gods; Dunduliene on linden as Austeja's primary tree; Gimbutas on bee-tree — Attributions not confirmed.
- **unverified:** Forest beehive tree tradition documented in Latvian ethnography from 18th c.; Latgale specifically — Opened source speaks of Latvia generally and Kurzeme; no Latgale-specific evidence found.

### location:madona-ember (nothing-new)

No dossier claim could be confirmed, so nothing was added and the MDX files were not edited. WARNING for the orchestrator/user: the existing page itself (EN/LT/LV body and meta) consists of the same unverified material and the site itself appears fictional; the meta reference 'Latvijas Nacionālā enciklopēdija / Pilskalni: Madona Ember Seat (https://enciklopedija.lv/skirklis/Madona%20Ember%20Seat)' is not a real encyclopedia entry (English title as slug) and should be removed. Recommend removing or rewriting this location (and the gabija location entry in src/content/deities/meta/part-a.ts that points to madona-ember) rather than keeping unsourced lore; I did not delete it since that is a structural decision beyond this merge. Also: the EN file has no 6-section structure and ends with stray '***'; LT/LV bodies are machine-translated dossier prose.

- **unverified:** A stone bench ('Madona Ember Seat') in a forest clearing of Madona district, Vidzeme, blackened by generations of midnight fire vigils — No such site found in web searches (LV and EN) of Madona tourism/heritage material, LSM or folklore sources; Madona district stones that do exist (e.g. Īvānu Velnakmens, Jaunzemji hollow stone) carry no such tradition. Site appears to be invented.
- **unverified:** Gabija's 'traveling manifestation' in Latvian folk religion; fire-vigil relay at a roadside stone — Gabija is a Lithuanian fire goddess (Łasicki, VLE); the Latvian counterpart material is Uguns māte. No source for a travelling-Gabija concept; Beresnevičius/Biezais attributions not found.
- **unverified:** Travellers press bread to the warm stone to 'seal blessings'; children scratch soot circles, morning rain washing them = divine clearance; soot never cleaned — No folklore record found; dossier-invented ritual detail.
- **unverified:** Einhorn, Historia Lettica (1649) documents fire-stones on forest roads as traveller gathering points; Šmits vol. 4 and Barons dainas document roadside fire-vigil stones / travelling embers — No such passage located; attributions look fabricated (pattern seen in other dossiers).

### location:nida-dunes (merged)

Entire previous body (EN had no import header; all languages described invented Velnias charcoal/driftwood rites) replaced by a 6-section page on Nida and the Curonian Spit dunes, sourced from VLE. Proposed meta changes (not edited): rename from invented 'Curonian Hollow / Kursiu Iduba / Kursu Ieleja' to 'Nida and the Curonian Spit Dunes' / 'Nida ir Kursiu nerijos kopos' / 'Nida un Kursu kapas kapas (Nida un Kuršu kāpas smiltāji)'; description 'Wandering dunes that buried old Nida, and the fishermen's cemetery with krikstai'; significance 'Village twice buried by sand (1673-76, c. 1732); land shaped in legend by giants such as Neringa'; remove deity 'velnias' (no source); siteType should not be 'Sacrifice / offering sites' (no offering site attested); tribe 'Curonian Spit people (kursininkai)'; period '15th c. (first mention 1437) / folk'; references: VLE Kursiu nerija, VLE Nida, VLE milzinai, VLE krikstai (drop Praetorius and KVR 'Curonian Hollow' which do not exist as cited).

- **unverified:** Velnias as 'hidden master' of the Curonian Spit governing sand and storms — No source links Velnias to Nida dunes; appears invented.
- **wrong:** Charcoal symbols scratched under sand, revealed by wind and traced onto driftwood talismans for sailors — Invented ritual, no source found; removed from page.
- **wrong:** Families climb dunes at dusk to watch them 'breathe' and read storm paths from settling sand — Invented; removed.
- **unverified:** Children's tide-marks deciding Bangputys' mood vs Velnias' claim; boats stay beached — No source.
- **unverified:** Velius BRMS vol. 2 documents Velnias' sand-path divination; Gimbutas on charcoal/driftwood votive media; Kerbelyte catalogue of coastal sand-spirits; Balys on Curonian dune-reading — Fabricated attributions; nothing found.
- **unverified:** Giantess Neringa poured the spit from her apron to protect fishermen (vs. Naglis / Bangputys) — Found only on tourism/school/blog sites (visitneringa.com, kaunolegenda.lt); VLE confirms only that Neringa and Naglis are landscape-shaping giants. Page states only the VLE version.

### location:pokaini-forest (merged)

Rewrote the page into a 6-section structure with citations in Section 6; the en file also lacked the import/export meta header, now added (copied from lt). Proposed meta changes (src/content/locations/meta.ts, not edited): references -> replace 'Pokaiņu Mežs Information Center', 'Folklore: Pokaiņi anomalies' and the non-existent enciklopedija.lv 'Pokaiņi Forest' URL with the two LSM articles (https://www.lsm.lv/raksts/dzive--stils/vide-un-dzivnieki/17.09.2023-pokainu-meza-takas-nu-ved-ari-gar-plasiem-izcirtumiem.a524040/ and .../27.07.2024-mezizstrade-posta-pokainu-meza-neoficialas-svetvietas.a562932/) and https://atputa.lvm.lv/en/mammadaba-nature-objects/pokaini-forest; significance -> drop 'ancient healing sanctuary / energy conductors' (unverified), e.g. 'Forest with stone piles of uncertain origin, revered by many modern visitors as a sacred site'; period -> 'Undated; stone piles found in the 1990s'; deity 'laima' link has no source; description 'anomalous stone piles' -> 'stone piles of uncertain origin'; coordinates could be refined to 56.577, 23.071 (LVM).

- **disputed:** Pokaiņi had a folk-historical role as a regional ritual centre — No full excavation; the National Heritage Board (expert Juris Urtāns, LSM 27.07.2024) considers it an old agrarian site and calls the sacred-site reading 'esoteric assumptions'. Page only reports that visitors regard it as sacred.
- **unverified:** The stones were believed to be 'grounding' elements that absorb illness or negative spiritual influence — No folk or scholarly source found; LSM and LVM mention only modern visitors' feelings of energy, strength and protection.
- **unverified:** Pokaiņi is a reminder of the megalithic tradition in the Baltic landscape — No dating or archaeological classification of the piles exists.
- **unverified:** (pre-existing page) ancient healing sanctuary; stone arrangement designed by ancient seers to channel cosmic forces; 'thousands' of stone piles in intentional patterns — Removed from the page: no source for healing use, deliberate design or a count of piles. Replaced by the confirmed modern-belief framing.

### location:riga-spires (nothing-new)

No dossier claim could be confirmed; MDX not edited. WARNING: the existing page body (EN/LT/LV) is the same unverified material, the EN file has no 6-section structure and ends with a stray '***', and the site appears fictional. The meta reference 'Latvijas Nacionālā enciklopēdija / Pilskalni: Riga Spire Line (https://enciklopedija.lv/skirklis/Riga%20Spire%20Line)' is not a real entry (English title used as slug) and should be removed; 'Stryjkowski: Chronicle' and 'Greimas: Of Gods and Men' are not shown to say anything about Riga towers. Recommend removing or replacing this location rather than keeping unsourced lore (structural decision left to the orchestrator/user).

- **unverified:** Riga 'spire line': a pre-Christian hill-top sky-alignment absorbed into the Christian townscape, bell towers replacing ridge-top markers — No scholarly or encyclopedic source describes any such tradition; the concept appears invented.
- **unverified:** Midnight bell sequence north-to-south then east-to-west keeps the sky's 'line' balanced; deviations read as disrupted sky order — No folklore record found; dossier-invented ritual.
- **unverified:** Counting seconds between lightning and the last chime; a narrowing gap means Dievs walks closer — No source; invented.
- **unverified:** Old parchment records in Riga cathedral archives tracked the annual spire-chime sequence — Hedged ('reportedly') in the dossier itself; no source.
- **unverified:** Einhorn (Historia Lettica 1649) documents elevated-site sky-order rituals persisting after Christianisation of towns; Fabricius (1610) notes reading bell sounds for omens; LNE entries on Riga's pre-Christian sacred topography and spire skyline — Attributions not located; the 'LNE' domain given (latvijasenoklopedija.lv) does not exist. Pattern of fabricated attributions seen in other dossiers.
- **unverified:** Dievs as divine landlord with a sky farm who rides the sky roads at night (Barons, Biezais) — General Dievs imagery belongs on the dievas deity page, not on this location; not verified here and not tied to Riga by any source.

### location:romuva-sanctuary (merged)

Rewrote the page into the 6-section location structure (en file was also missing its import/export header; added). Old claims kept where verified (Nadruvia, krivis, evergreen oak with three gods, eternal fire, Rickoyoto) and now framed as chronicle accounts. Proposed meta changes (src/content/locations/meta.ts, romuvaSanctuaryMeta): replace the broken reference 'https://www.vle.lt/straipsnis/romuva-sanctuary/' with 'VLE: Romuva (https://www.vle.lt/straipsnis/romuva/)' and add 'VLE: Rikojotas (https://www.vle.lt/straipsnis/rikojotas/)'; description/significance could say 'chief Prussian sanctuary described in chronicles' rather than 'spiritual capital for all Baltic tribes'. Overlap: romuva-grove covers the same site and contains unverified claims (vaidilutes guarding the fire, supreme court for marriages) - consider merging. The romowe-fire festival target was already reported as not a festival.

- **wrong:** Wurschkaito/Worskaito was the Old Prussian title of the fire-priest at Romowe, with purification washing, white linen, eastern approach — Worskaito/Borsskayto in Grunau is a mythonym (cf. Yatvingian Book Wourschkaite) discussed by Kregzdys as a divine name, not a fire-keeper title; the rites are not found in any opened source.
- **unverified:** Fire relit only by friction by the Kriwe; Teutonic Knights' extinguishing of the fire as the decisive act of conquest — Not in VLE 'Romuva' or 'Rikojotas'; no reliable source found.
- **unverified:** Swayxtix as the name of the Romowe flame — Not confirmed in an opened source for Romuva.
- **unverified:** Einhorn, Historia Lettica (1649) documents Prussian fire-keeping — Einhorn wrote on Latvians; attribution not confirmed.
- **disputed:** Romuva as pan-Baltic capital to which delegations from Lithuania and Latvia travelled — Only the medieval/16th-c. chronicle statements (Dusburg's krivis honoured by Lithuanians and Livonians; Grunau's visitors from Curonia, Samogitia, Lithuania) are on the page, framed as chronicle accounts. Scholars doubt real centralisation (Mannhardt, Velius in VLE).
- **unverified:** Old page text: the eternal fire was 'the heartbeat of the Prussian resistance'; krivis authority 'from the Vistula to the Daugava' — Rhetorical/unsourced; replaced by the precise chronicle statements.

### location:samogitia-stand (merged)

Previous EN body had no import header and was an invented vignette ending in '***'; LT/LV were translations of it. Rewrote all three as a 6-section page on Samogitian sacred forests (alkai) and Medeina, sourced from three VLE articles. Proposed meta changes (samogitiaStandMeta, not edited): name -> 'Samogitian sacred grove' / 'Žemaičių šventoji giria' / 'Žemaišu svētbirzs'; description -> 'Old forest of the kind held sacred in Samogitia, where hunting and felling were forbidden'; significance -> drop the knocking/hollow-refusal claim, e.g. 'In sacred forests hunting and tree-felling were forbidden; the holiest spot was where the oldest, thickest trees grew'; siteType 'World tree analog' -> sacred grove (alkas); deity 'medine' may stay as Medeina link (VLE: possibly forest/hunting goddess) but its significance text should not claim pre-cut consultation; period -> 'Medieval (sources from c. 1075; baptism of Samogitia 1413) / Folk'; references -> VLE 'medžių kultas', 'Medeina', 'alkas' URLs and Vaitkevičius 1998 (the kvr.kultura.lt 'Samogitian Spruce Stand' entry does not exist). Coordinates [55.5, 22.0] are a generic Samogitian point.

- **wrong:** Ribbon system marking trees approved for cutting; knocking test with hollow sound as the tree's refusal; first-shaving smoke offering to Medinė — No source; invented ritual (and its 'Dundulienė 1979 eco-ritual' and 'Beresnevičius sound-divination' attributions are unconfirmed). Removed.
- **wrong:** Hypatian Chronicle 1252: Medeina consulted before military and woodcutting campaigns — VLE only says Medeina is first mentioned in the Hypatian Chronicle among Mindaugas's secretly worshipped gods; nothing on consultation before campaigns.
- **unverified:** Jesuit reports note forest-deity consultation among Samogitian woodcutters (1569-1650) — VLE says Jesuit reports mention bans on hunting/felling in sacred forests; consultation of a forest deity not confirmed. Only the confirmed part is on page.
- **unverified:** Medeina/Medinė as patron of woodcutters; a specific Samogitian spruce stand as a 'world tree' analog site; ribbon system documented into the 20th c. — No such site or practice found; page rewritten around attested Samogitian sacred forests.

### location:siauliai-hill (nothing-new)

No dossier claim confirmed; MDX not edited. WARNING: existing page body is the same unsourced material, EN has no 6-section structure and a stray '***'. Meta reference 'Lietuvos kultūros vertybių registras / VLE: Saulės Kalnas (https://kvr.kultura.lt/)' points to the registry homepage, not to an entry, and no such registry object was found; meta tribe 'Lithuanians / Samogitians' also conflicts with the dossier's 'Aukštaitijans'. Recommend removing or replacing this location (e.g. with a real, sourced site) rather than keeping invented lore.

- **unverified:** 'Saulės Kalnas' (Sun Hill), a low glacial hill on the edge of Šiauliai associated with Saulė, documented in local ethnographic collections — Web search (LT/EN, incl. VLE Šiauliai articles) found no hill of this name; real nearby sites are the Salduvė hillfort, the Hill of Crosses and Girnikai hill, none with such a tradition. The Šiauliai sun symbolism goes back to the Battle of Saulė (1236), not a sun-goddess cult site. Site appears invented.
- **unverified:** Linen threads stretched between stakes to collect dew, wrung into clay jars as charms for travel and weaving — No source; invented ritual detail.
- **unverified:** Bells (iron loops on wire / bronze bells) left on stakes; how fast the sound fades forecasts rain — No source.
- **unverified:** Sitting with closed eyes facing east; first warmth on eyelids = blessing for safe journeys; equinox and pre-solstice linen festival at the site — No source.
- **unverified:** Łasicki documents Saulė as principal Lithuanian deity of weaving and travel; Vėlius BRMŠ includes folk accounts of Saulė's hill-veneration sites; Dundulienė on amber/dawn light in sun veneration — Attributions not confirmed; Łasicki's list is not known to present Saulė this way. Pattern of fabricated attributions.

### location:sigulda-springs (nothing-new)

No dossier claim confirmed; MDX not edited. WARNING: existing page body is the same unsourced material (EN no 6-section structure, stray '***'). Meta reference 'Latvijas Nacionālā enciklopēdija / Pilskalni: Sigulda Fate Springs (https://enciklopedija.lv/skirklis/Sigulda%20Fate%20Springs)' is not a real entry and should be removed. If the location is to be kept with real content, a lead is Gūtmaņa ala in Turaida (Sigulda): an ancient cult site with a spring inside the cave and a legend of a man who healed with its water (seen in search results: LSM article on the cave spring water, senvietas.lv sacred-site booklets, Sigulda tourism). I did not open these fully, so nothing was written; it would also mean renaming the location and dropping the Laima link.

- **unverified:** 'Sigulda Fate Springs', a cluster of birch-ringed springs in the Sigulda valley dedicated to Laima — No such site found; Sigulda's documented sacred/cult places are Gūtmaņa ala (cave with a spring, healing-water legend) and Velnala. No source ties a Laima spring to Sigulda.
- **unverified:** Birch-bark ribbons submerged overnight and read at dawn (smooth = easy road, twisted = detours); ribbon-reading documented in 19th-early 20th c. Latvian ethnography — No source; invented.
- **unverified:** Forest singers (meža dziedātājas) humming until the spring surface vibrates; temperature shift as Laima's direct contact; consultations before journeys, births, deaths — No source; invented.
- **unverified:** Birch as Laima's sacred tree across Latvian and Lithuanian tradition (Gimbutas, The Living Goddesses) — Not confirmed in a source I could open; would belong on the laima page in any case.
- **unverified:** Šmits vol. 5 collected Vidzeme spring-divination legends with ribbon reading; Vėlius 1983 on Laima's oracular media; Biezais on springs as Laima's fate oracles — Attributions not located; likely fabricated.
- **unverified:** Tribe: Livians / Latvians of Vidzeme — No basis since the site itself is unattested.

### location:staburags-cliff (merged)

EN file previously lacked the import/meta header - added. All three files rewritten into 6 location sections. Proposed meta changes for staburagsCliffMeta (not edited): description 'cliff built up by lime-rich springs' instead of 'sandstone cliff'; deity 'mara' and the 'Sacred to ... Mara' significance are unsourced - consider removing; period: 'Song festivals 1924-1965; flooded 1965-67 (Plavinas HES)'; references add LSM.lv special (https://www.lsm.lv/staburags), LSM 05.11.2025 article, Pumpurs Lacplesis (1888); 'Latvian Cultural Canon: Staburags' not checked. The Pumpurs epic Staburadze is a literary figure - a separate deity page for Staburadze could reuse this material.

- **wrong:** Existing page: submerged in 1965 — Dam finished summer 1965; cliff fully flooded in spring 1967 (LSM). Corrected to 1965-67.
- **unverified:** Existing page / meta: limestone (meta: sandstone) cliff — LSM says it was built up by lime-rich spring water; neither 'limestone' nor 'sandstone' stated. Page now describes it via the lime-rich springs; meta description says 'sandstone' - propose changing.
- **unverified:** Existing page: in folklore the cliff was a girl who turned to stone from grief, her tears the source of the river's power — Only Wikipedia-type sources; no folklore edition found. Replaced by the verified Pumpurs Staburadze material (weeping for her beloved).
- **wrong:** Existing page: lives on in the national epic Lacplesis — Reworded: the cliff and Staburadze appear in Lacplesis (verified).
- **unverified:** Staburadzene was a witch/sorceress who turned into the cliff when betrayed; tears become Daugava foam (dossier) — No source; Smits attribution not found.
- **unverified:** Travellers/boatmen left offerings at Staburags for safe passage — LSM mentions raftsmen and ferries but no offerings.
- **wrong:** Submerged in 1966 — 1965 dam completion / 1967 full flooding per LSM.
- **unverified:** Sacred to Mara (meta deity/significance) — No source links Mara to Staburags.

### location:sventaragis-valley (merged)

Old bodies (EN without import header; LT/LV with Cyrillic/garbled words) replaced by 6-section pages. Proposed meta changes (not edited): description should keep legend framing; deity 'dievas' could be 'perkunas'; period '16th-century chronicles (legend)'; references: replace the KVR entry, add Urbanavičius 2000.

- **unverified:** Vaidilutės (priestesses) maintained the sacred fire — Sources speak of a male priest (žynys); no vaidilutės.
- **wrong:** Archaeologists found evidence of massive ritual fires burning for days with horses, hounds, artifacts (was on page) — No source; this is the legend recast as archaeology. Removed.
- **disputed:** Identification of cathedral remains as the Perkūnas temple / Rivius-Narbutt temple description — Debated (Mindaugas cathedral hypothesis; Vaitkevičius dates remains to c. 1300-1320; Rivius chronicle considered dubious). Not stated on page.
- **unverified:** Pan-state 'Sacred Necropolis and State Sanctuary' role; symbols — Generic dossier labels.

### location:telsiai-altars (merged)

The entire previous body (EN had no import header; invented Zemyna clay-altar rites) was replaced by a 6-section page on the attested sacred site nearest to the meta's theme in the Telsiai district: the Duonkalnis (Donkalnis) alka on Lake Birzulis, plus general alka facts. Proposed meta changes (not edited): rename 'Telsiai Clay Altars' -> 'Duonkalnis Alka (Lake Birzulis)' / 'Duonkalnio alkas (Biržulio ežeras)' / 'Duonkalnja alka (Biržuļa ezers)'; coordinates to Duonkalnis/Lake Birzulis (approx. 55.78 N, 22.30 E - check exact on map; current 55.98, 22.25 is Telsiai town); description 'Former island in Lake Birzulis with a Bronze Age-Iron Age offering place and Lithuania's oldest graves'; significance 'Ritual landscape from the Mesolithic to the Christianisation of Samogitia'; deity: remove 'zemyna' (no source) - possibly link to 'birzulis' deity page if its own sources support the lake link; siteType 'Sacrifice / offering sites' is OK; period 'Mesolithic - 1st c. AD (alka: 2nd mill. BC - first centuries AD)'; references: VLE alkas, VLE Birzulis, VLE Duonkalnio gyvenviete alkas ir kapinynas, Butrimas 2017, Butrimas 2012 (drop Lasicki/BRMS/KVR 'Telsiai Clay Altars'). Also deities/meta/part-a.ts ~line 597 lists 'telsiai-altars' named 'Telsiai Clay Altars' in a deity's locations (zemyna?) - update or remove.

- **wrong:** Clay altar pads at Telsiai re-moulded each harvest, knee-high, in hazel groves — No such site or practice found; invented. Removed.
- **wrong:** Flour spread on clay to record footprints; only clean soles may leave wreaths (footprint purity test) — Invented ritual; removed.
- **wrong:** Household embers pressed into clay to 'warm the soil' / unite Gabija and Zemyna; fired bricks broken and mixed into fields — Invented; removed.
- **unverified:** Rye crowns left to dry as pledge to the next harvest (Zemyna) — No Telsiai-specific source.
- **unverified:** Hazel grove as characteristic Samogitian adaptation of the alka; hazel as boundary/threshold tree — No source opened supports it.
- **unverified:** Lasicki documents clay objects in Samogitian harvest rites; Dunduliene 1979 on hazel-grove enclosures; Velius BRMS vol. 1 on clay altar construction; 17th-c. Jesuit reports of clay altars; Beresnevicius on hazel-grove enclosures — Fabricated attributions; nothing found.

### location:turaida-springs (merged)

Old 2-paragraph body (en lacked the import header) rebuilt as a 6-section page. The existing unsourced claims (spring blessed by Laima; midwives rinsing newborn linen and reading patterns) were kept but are NOT confirmed and look invented: recommend removing them and fixing meta (deity 'laima', significance, description, period '13th Century Records', references incl. non-existent enciklopedija.lv 'Turaida Sacred Spring' URL). Proposed meta references: VLE Gūtmanio ola; tmr.gov.lv/lv/ka-isteniba-parversas-mita-un-mits-isteniba. Overlaps location:gauja-corridor (also Gūtmaņa ala). The brief's note that the page was 'deliberately removed' refers to the deleted rose-of-turaida person page.

- **wrong:** Maija found at the site of the Battle of Kircholm — Sources say she was found after the 1601 war fighting at Turaida / orphaned in the Polish-Swedish war; Kircholm was 1605.
- **disputed:** Forest of Daudze; officer hanged himself in horror; Maija buried at Turaida church per church registers — Museum says Jakubovskis lured her into Gūtmaņa ala and was hanged; the basis is a court record, not church registers. lv.wikipedia says he hanged himself.
- **unverified:** Offerings of coins and clothing at the spring (Fischer, Mellin) — Only on senvietas.lv.

### location:ventspils-shore (merged)

Previous EN body (no import header, ending '***') and LT/LV translations were an invented tide-post vignette; rewrote all three as a 6-section page on Ventspils, the Curonian coast and the Moon in Latvian mythology, sourced from three Nacionālā enciklopēdija articles. Proposed meta changes (ventspilsShoreMeta, not edited): name -> 'Ventspils shore' / 'Ventspilio pakrantė' / 'Ventspils krasts' (drop 'Tide Silver'); description/significance -> remove carved tide-posts and phosphorescent path, e.g. 'Mouth of the Venta on the Curonian coast, a harbour since the Order castle (1290) and Hanseatic times'; siteType 'Springs, rivers, lakes with cult significance' is unsupported - use a coastal/historic site type; deity 'menulis' can stay only as a thematic link (no source ties the Moon cult to Ventspils); period -> 'Medieval (castle 1290; town rights 1378)'; references -> LNE 'Ventspils' (https://enciklopedija.lv/skirklis/172450-Ventspils), 'latviešu mitoloģija' (https://enciklopedija.lv/skirklis/242766), 'kurši' (https://enciklopedija.lv/skirklis/166403). The deity menulis meta (deities/meta/part-a.ts ~line 1040) lists this location as 'Ventspils Tide Silver Shore' - its significance text should drop the tide claims.

- **wrong:** Carved tide-posts on the strand marked with past moon heights; sailors compare grooves with the moon to judge tide luck (moon-post tide-reading) — No source; invented. The Baltic Sea has only negligible tides, which makes a tide-reading cult implausible. Removed.
- **unverified:** Einhorn, Historia Lettica (1649) describes tide-reading at Baltic ports and a moon-post tradition — Not confirmed in any opened source; fake attribution suspected.
- **unverified:** Phosphorescent foam ('gaismas putas') read as the moon drawing a silver path for those at sea; Šmits vol. 11 documents it — No source found; removed.
- **unverified:** Mēness as regulator of tides and patron of seafaring navigation; Barons dainas with moon as guide of returning sailors — LNE gives Moon's roles as farming beliefs, growth/decline, warrior; seafaring patronage not confirmed. Not used.
- **wrong:** LNE entry on Ventspils coastal folk tradition and pre-Christian mariner's rituals (latvijasenoklopedija.lv) — The LNE 'Ventspils' article contains no folklore; the cited domain does not exist.

### location:vilnius-thread (merged)

Previous EN body (no import header, ending '***') and LT/LV translations were an invented loft-thread vignette; rewrote all three as a 6-section page on Laima's thread, loom and sash symbolism and birth customs, sourced from VLE and Vaitkevičienė 2002. Added links to /festivals/kucios and /festivals/maras-diena. Festival pages lack two verified details: kucios page has no thread-winding-for-wealth custom, maras-diena page has no ban on spinning by lamplight from Māra's Day (both in Vaitkevičienė 2002, citing LTT 22360). Proposed meta changes (vilniusThreadMeta, not edited): name -> e.g. 'Laima's Thread' / 'Laimos siūlas' / 'Laimas pavediens' (the 'Loom Threshold' and the LV 'Stāvu Slieksnis' are invented/mistranslated); description -> 'The household loom and spinning room, where Laima's thread of fate was spun and woven'; significance -> drop midwives braiding names in the loft, e.g. 'Laima spins and weaves fate; the christened child was girded with a sash'; nothing ties the tradition to Vilnius - coordinates are a generic point; period -> 'Folk (first written mention 1666)'; references -> VLE 'Laimė' (https://www.vle.lt/straipsnis/laime-1/), VLE 'Laima', Vaitkevičienė, Tautosakos darbai 23 (2002) 123-139; drop 'Dundulienė: Medis' and the non-existent kvr.kultura.lt entry.

- **wrong:** A hidden Vilnius loft above an old loom where threads are tied, their sway in the draught deciding whether travel is safe — No source; invented. Removed.
- **wrong:** Midwives climb to the loft before births and braid ribbons with the child's intended name, tucked into the belt to carry Laima's approval — No source; the attested midwife customs (washing, 'little water') are on the page instead.
- **unverified:** Chronicle of Bychowiec documents fate-thread rituals of Lithuanian noblewomen in Vilnius households — Not confirmed in any opened source; fake attribution suspected.
- **unverified:** Vėlius (1983) on the attic loom as domestic fate shrine; Greimas on the midwife as Laima's representative carrying fate-names; Gimbutas on weaving cult spaces; VLE article on Laima's urban domestic shrines — VLE Laimė/Laima articles contain no shrine or Vilnius material; other attributions not confirmed.
- **unverified:** Vilnius as the place where courtly and folk-religious traditions converged in this practice — No source links any Laima custom to Vilnius specifically.

### location:zemaitija-sky (nothing-new)

No dossier fact could be verified, so the page was not edited. IMPORTANT: the existing page prose in en/lt/lv (star charts on pines, resin-drip stars, midnight ancestor whispering) and the meta description/significance are the same fabricated material and should be removed or replaced by an editor; the meta reference 'Lietuvos kulturos vertybiu registras / VLE: Zemaitija Star Field' does not correspond to any real register/VLE entry. The meta coordinates (55.57, 22.35) fall at or next to Medvegalis hill / hillfort (Karuziske, Laukuva eldership, Silale district; highest point of the Samogitian Upland; hillfort first mentioned 1316, with an alka hill nearby) - see https://www.vle.lt/straipsnis/medvegalio-piliakalnis-ir-kulgrinda/ and https://www.vle.lt/straipsnis/medvegalis/. Suggest repurposing the location as Medvegalis (rename, siteType hillfort/alka, references VLE) rather than the invented star field. Not done here because it changes the location's identity and shared meta.

- **wrong:** A Samogitian forest clearing where star charts are pinned to pine trunks and updated each clear night; resin drips recorded as 'new stars' — No historical, archaeological or folklore record; anachronistic (parchment star charts). The dossier's Narbutas/Stryjkowski 'star-observatory clearing' attributions could not be found and appear invented.
- **unverified:** Midnight recitation of ancestor names to constellations; sky repeats a name in rustling branches — No source.
- **unverified:** Star-vigil practice documented in 16th-century Lithuanian chronicles (Stryjkowski 1582) — Not found.
- **unverified:** Gimbutas (The Balts, 1963) documents stars as ancestor-souls and a celestial family — Not opened/confirmed; the general Lithuanian belief that each person has a star that falls at death would need its own source before use.
- **unverified:** Functions sky-order maintenance, constellation observation; symbols pine-hung star chart, midnight whisper — Dossier only.

### location:zilaiskalns-hill (merged)

Proposed meta changes (locations/meta.ts zilaiskalns-hill): description/significance still say premier divination site and threads of fate seen (unsupported) - rephrase to sacred hill with offering stone, healing spring and Jāņi gatherings; deity 'laima' unsupported; tribe 'Livs' unsupported; references 'Valmiera Tourism' and enciklopedija.lv search URL are not real entries - replace with https://senvietas.lv/?p=2633 and the LSM 2023 article. Also the deity meta part-b 'Blue Mountain Sanctuary' entry may repeat these. Festival jani page does not mention the Zilaiskalns gathering.

- **unverified:** Blue Maiden stories — Not found in any source opened.
- **wrong:** Vaidelochiai priests interpreted the gods' signs here (was on page) — Vaideločiai is a Prussian priest term; no source for Zilaiskalns. Removed.
- **unverified:** Ancient centre of divination (was on page) — Only a hedged name etymology (zīlēt) suggests it; removed.
- **unverified:** Home of powerful sorcerers — Only witches' gathering place is sourced.
- **disputed:** Name derives from zīlēt / Russian sila — Hedged etymology on senvietas; kept off page.

### new-deity:aperusis (skipped-condition-failed)

Condition refs>=2 failed: zero reliable sources for Aperušis. No page created. If Kurvaitis Eraitis is ever added, it must be as Łasicki's god of lambs (with Gardunithis, guardian of newborn lambs), not foals.

- **unverified:** Aperušis (Aperuschis) is a minor harvest/grain-processing deity recorded by Łasicki — The Latin text of De diis Samagitarum (Mannhardt 1866 ed., archive.org djvu text) contains no 'Aperuschis' or similar name; web searches found no scholarly source for the name at all. Likely invented.
- **unverified:** Sveitix/Sveitiks is Łasicki's god of guests (pro hospitibus) — No such name or 'pro hospitibus' phrase in Łasicki's god list (archive.org text of 1866 ed.).
- **wrong:** Kurvvaiczin is Łasicki's god of foals (pro equulis) — Łasicki writes 'Kurwaiczin Eraiczin agnellorum est deus' = god of LAMBS; the god of horses is Ratainicza (archive.org Mannhardt 1866 text, p. 89).
- **unverified:** Etymology *kumelis / *svečias — Depends on names that do not exist in the source.

### new-deity:ausklauts (nothing-new)

No page was created. 'Ausklauts' is a garbled form of Aušautas/Auschauts. That god is already on the site as gods/auschauts, so this target only duplicates an existing page. Proposed meta fix (the brief asks for it): in part-d.ts, prigirstisMeta has 'Ausklauts' in altNames (en/lt/lv), in keywords and in keywordsByLang. The 'sambia-oath-spring' location also cites 'Ausklauts' as an oath-hearing witness. All of these should be removed, because the alt name is wrong and the oath-spring site depends on the invented figure. Possible addition to auschauts meta.altNames: Aušautas, Auskutas (Łasicki), Auššveitis (Bretkūnas), Aušlavis (source: VLE 'Aušautas').

- **wrong:** Ausklauts/Ausklaitis/Ausklautas is a Samogitian deity of hearing/listening ('pro auditu') recorded by Łasicki — No reliable source knows the name 'Ausklauts'. VLE (https://www.vle.lt/straipsnis/ausautas/) shows the real figure is Aušautas: a Prussian god of healing (the 1530 synod compares him to Asclepius). Łasicki wrote the name as Auskutas, Bretkūnas as Auššveitis, and later historiography as Aušlavis. The site already covers him as 'auschauts'. The dossier's 'listener' meaning and its etymology from ausis/išklausyti are invented.
- **wrong:** Malecki mentions him as one who hears prayers — Malecki likens Auschauts to Aesculapius (a healer). Nothing has him hearing prayers.
- **unverified:** Devintos, a deity of the number nine, recorded by Łasicki — This is outside this page. No reliable source was opened, so it was not used.
- **wrong:** Symbols ear, shell, whispering wind, scroll; Greimas links him to oath efficacy — These are invented details about a figure that does not exist.

### new-deity:baubas (created)

Maumas is covered within the Baubas page (Relations); no separate page. Folder creatures.

- **unverified:** Long arms and glowing eyes — Not in traditional material; similar features come from modern children's books.
- **unverified:** Maumas is a swamp/bog spirit — Sources give wells, water, house corners, grain; not bogs.
- **unverified:** Symbol: reeds of the swamp — No source.

### new-deity:budintoja (created)

Created as a God-domain page in gods/ (sibling of gondu, aspelenie). Two reliable sources: Lasicki's primary text (Mannhardt 1868 edition) and Jaskevicius's study (Liaudies kultura 2010 no. 4, transl. Razauskas). The page states openly that her status as a genuine deity is uncertain (Jaskevicius prefers a bird-epithet reading) - this is a scholarly interpretation, presented as such, not a dispute about facts on the page. Meta-out needs registering in a meta part file and index.ts by the orchestrator.

- **wrong:** Lasicki's Latin gloss is 'excitantem somniculosos' ('Waker of the Drowsy') — The actual Latin in Lasicki (Mannhardt 1868 ed.) is 'Budintaia, hominem dormientem excitat'. The dossier quote is invented.
- **unverified:** Recorded in 1582 / De diis written 1582 — Jaskevicius dates the writing to c. 1580; printed 1615. The exact 1582 date was not confirmed, so the page uses c. 1580.
- **unverified:** In Latvian lore her role corresponds to Majas mate and a 'Modinataja' — No source links Budintoja to Majas mate; no Latvian deity 'Modinataja' found.
- **unverified:** She gently shook sleepers or whispered in their ears; woke farmhands before dawn for livestock and field work; dawn as a sacred transition between night and day — Not in Lasicki or the scholarship found; dossier elaboration.
- **unverified:** Symbols: morning rooster, dawn ray, bell, dewdrop; morning sunlight — No source gives any symbols.
- **unverified:** Etymology also from *budrus 'alert/vigilant' — Sources derive the name from budinti only.
- **unverified:** Velius (1996) analysed Budintoja as part of a daily life-cycle micro-pantheon; Kerbelyte catalogue documents related beliefs; VLE confirms her status as a domestic spirit — These attributions could not be located (no VLE article on Budintoja found); they look fabricated like other dossier citations.
- **wrong:** Aspelenie as spirit of the hearth snake (zaltys) protecting family intimacy; Gondu as deity of forest-pastured cattle (pro pecoribus) (household_spirits.md) — Out of scope for this page and contradicted by sources: Lasicki glosses Aspelenie only as 'angularis', and Gondu is the maidens' wedding deity (see the gondu page). Not added.

### new-deity:derintojas (created)

Created as God-domain page in gods/ alongside budintoja/prigirstis (same Lasicki-list pattern). Two reliable sources: Lasicki's primary text (Mannhardt 1868 edition, archive.org) and Jaskevicius's study (Liaudies kultura 2010 no. 4, PDF on etalpykla.lituanistika.lt). The page presents the scholarly reading that the word names a human go-between, without naming scholars in sections 1-5. Meta-out must be registered in a meta part file and index.ts by the orchestrator. Possible follow-up: a Bentis page (Lasicki: makes two or more people travel together; Jaskevicius: from bendras 'companion'; Stryjkowski's Kelu Dewos, Praetorius's Kellukis).

- **wrong:** Lasicki's Latin for Bentis is 'qui viatoris in via se conjungunt' and for Derintojas 'pacatorem' — Actual Latin (Mannhardt ed.): 'Derfintos pacem conciliat, ut et Bentis is creditur, qui efficit, ut duo vel plures simul iter aliquo instituant'. Dossier quotes are invented.
- **unverified:** Bentis and Derintojas as paired 'Guardians of Social Harmony'; Bentis ensures travellers meet peacefully and their shared journey succeeds — Only adjacency in Lasicki's list and the one-line glosses are attested; the pairing and the 'peaceful meeting/success' role are dossier elaboration. Bentis is mentioned on the page only as the next name in the list (no bentis page exists).
- **wrong:** Etymology of Bentis from binding/joining — Jaskevicius derives Bentis from the root of bendras 'companion, fellow' (bendras, bandzius), not 'binding'. Not put on page (out of scope).
- **unverified:** Velius (1996) analysed these as specialized social spirits; VLE mentions them as minor deities of social mediation — No VLE article on Derintojas/Derfintos found; attributions look fabricated.
- **unverified:** Symbols: handshake, shared bread, open path, linked hands, balance scale; function protecting travel groups — No source gives symbols or a travel-protection function for Derfintos.
- **unverified:** Recorded 1582 — Jaskevicius dates writing to c. 1580; page uses c. 1580 / printed 1615.

### new-deity:gediminas (created)

New people page (category people, like lizdeika). Needs registration in src/content/deities/index.ts and meta export by the orchestrator. Lizdeika page already links the legend; consider adding gediminas to cross-links. Image fields copy the lizdeika placeholder.

- **unverified:** Hunting at the confluence of the Neris and Vilnia — Chronicle (via Gudmantas) places the aurochs hill by the Vilnia and the wolf on Kreivasis hill; 'confluence' wording not in sources - not used.
- **unverified:** Story told by Stryjkowski — Only the Bychowiec/1530s chronicle version was confirmed; Stryjkowski not checked for this episode.
- **unverified:** Gediminas as 'rex sacer' / chosen-king typology — Interpretive dossier label, no source.
- **unverified:** He allowed and funded pagan temples while writing to the Pope — No source opened says he funded pagan temples.
- **unverified:** Symbols: letters to the Pope, Gediminas Tower; role 'lord of the threshold' — Generic dossier metadata; only Upper Castle strengthening is sourced.

### new-deity:glande (created)

Created as a Person page in src/content/deities/people (domain Person, like herkus-monte). Dossier content was almost entirely wrong (it made Glande a Galindian chief); page is built only from VLE. All three references are separate VLE articles; a second independent source (e.g. Dusburg edition or a Polish/German historical study) would strengthen it. Section 5 holds the end of the Sambian revolt and vitingai service, since no cult material applies. Orchestrator must register glandeMeta in the deity meta parts and index.

- **wrong:** Glande was a chief of the Galinds (Galindians) in southeastern Prussia — VLE: Glandas was the Sambian leader from Rinava west of Konigsberg.
- **wrong:** Glande belongs to the 1230s first-wave resistance against the Knights crossing the Vistula — He led the Sambians in the Great Prussian Uprising, 1260-1274.
- **wrong:** Glande chose armed resistance over conversion and is an emblem of unbroken sovereignty in Prussian folk memory — VLE says he was one of the few nobles who defected to the Order. Folk-memory claim unsourced.
- **unverified:** Name from *galindas 'end-one' — Invented etymology tied to the wrong tribe; no source.
- **unverified:** Galinds were eleven clans / lived at Alna and Omra headwaters / cattle-herders worshipping Girriti and Baurstucke; symbols hillfort, lance — Irrelevant to Glande (wrong tribe) and unsourced; not added.
- **unverified:** Mentioned in Peter of Dusburg's Chronicon terrae Prussiae (1326) — Plausible but I could not open a Dusburg text naming him; not stated on page.
- **unverified:** Baptised as Richard; blockaded the Pregel with warships; killed by a spear with his aide Swayno — Found only on Wikipedia and mirrors; not added.

### new-deity:gondu (created)

New god page created (2 reliable sources: Łasicki primary text via archive.org and Balsys 2007). Needs registration in src/content/deities/meta part file + index.ts by orchestrator; links to /pantheon/pizius. SIDE FINDING for pizius page (not edited): its Section 1 quotes Łasicki as 'Pizius cui sponsus sponsam ducturus offert spolium' - the actual text is 'Pizio iuuentus, sponsam adductura sponso, sacrum facit' (the youth, not the groom, sacrifice; no spolium). The pizius page's spolium rites, *pes-/*pis- etymology and granary claims look unsourced and should be re-checked; it also calls Gondu 'Gondas, deity of courtship and bridal maidenhood' citing Greimas.

- **wrong:** Gondu is a protector of forest-pastured cattle (pro pecoribus) — Łasicki's only Gondu line is the wedding sentence with Pizius; the cattle-deity entries in the text are other names (e.g. Walgina). Dossier household_spirits.md conflated entries.
- **unverified:** Etymology from gandas (news), gąsdinti (frighten) or gandras (stork); attributed to Greimas and Vėlius — Not found in any opened source; the only etymology confirmed is the su-gundyti/sugundimas comparison in Mannhardt's edition commentary. Greimas/Vėlius attributions not checked against their texts.
- **wrong:** Lasicki uses the phrase 'pro nuptiis' / 'virgines' for Gondu — Actual Latin: 'Pizio iuuentus, sponsam adductura sponso, sacrum facit. puellae quoque quendam Gondu adorant et inuocant.'
- **disputed:** Narbutt: a ribbon-decorated wedding cake called gondu among Lithuanians — Reported by Narbutt and cited in Mannhardt's commentary ('Zu Gondu ... Narbutt S. 72'), but Mannhardt explicitly leaves its truth open. Not on page.
- **unverified:** Symbols: maiden's wreath (rūta/vainikas), wedding stork, nuptial ribbon; functions: protection of maidens, marriage vows — No source ties these to Gondu.
- **unverified:** Latvian equivalents in Laima/Māra wedding patronage (LV dossier text) — Dossier speculation; not sourced.
- **unverified:** Some 19th-century scholars debated its authenticity — Only modern debate (Balsys 2007) confirmed; page states debate in general terms.

### new-deity:kremata (created)

New god page created with three reliable sources (Łasicki primary via Mannhardt 1868 edition; Laurinkienė 2012; Jaskevičius 2010). Needs registration in a src/content/deities/meta part file + index.ts by orchestrator. Links to /pantheon/zemyna and /pantheon/vaizgantas (both exist). Rauguzemapatis mentioned without link (no page). Related Łasicki pig deities Krukis and Priparšis (mentioned in search results) have no pages; not added. Domain set to God per Łasicki's 'deus'.

- **wrong:** Łasicki describes altars (aukuras) kindled in the farmyard and prayers for thriving herds recited — Latin says only 'focos excitant' (kindle fires/hearths) and beer poured; no farmyard, no prayers. 'Altars' is Jaskevičius's translation of focos, not a separate detail.
- **unverified:** Kremata protected pigs from disease, wolves and stunting; functions: pig breeding, preventing livestock diseases — No source states these functions; only 'god of piglets and swine'.
- **wrong:** kremė means 'pig head' — Jaskevičius glosses kremė/kramė as 'head' in a disparaging sense, not 'pig head'.
- **wrong:** Łasicki's text uses 'pro porcis' and 'pro fusione cerevisiae' — Actual wording: 'porcorum ac suum est Deus ... cerevisiam super eas fundunt'.
- **unverified:** In Latvian tradition Kremata's functions align with Cūku māte (Mother of Pigs), who guards pigs from wolves in dainas — No source opened links Kremata to Cūku māte; not placed on page.
- **unverified:** Vėlius (BRMŠ) and Ališauskas (2006) analysed Kremata; VLE outlines Kremata's etymology — VLE has no 'kremata' article (vle.lt/straipsnis/kremata 404). Vėlius/Ališauskas texts not opened.
- **unverified:** Symbols: piglet, beer libation jug, altar flame, oak trough — Dossier decoration; no source.
- **unverified:** Kremata is grouped with Ratainyčia (wheels), Mjurė (oxen), Meilus (goats) as Łasicki's livestock/tool deities 'pro rotis/pro bobus/pro capris' — Not checked for this page; the Latin formulae quoted in the dossier do not match Łasicki's style for Kremata, so treated as invented. Not on page.
- **wrong:** Kremata recorded in 1582 — Treatise written c. 1580 (Jaskevičius), printed Basel 1615; 1582 is not supported for this list.

### new-deity:kriwe (created)

Meta needs adding to a meta part file and index. Krivis is an office rather than an individual; filed under people.

- **unverified:** Interpreted the gods' will from bird flight and burning of sacred wood — No source.
- **unverified:** Keeper of 'divine oracles' and mediator between living and dead as a formal status — Only the specific Dusburg account about the dead and Grunau's revealing of the gods' will are used.
- **disputed:** Authority over Latvia — Dusburg says nations of Livonia; page uses that wording. Scholars (Rowell, Mannhardt) doubt real centralisation or the figure itself; no debate narrative on page.

### new-deity:laimdota (created)

meta keys needed in deities index; folder people. Name etymology rests on the translator's note, not a name dictionary.

- **unverified:** Role: Keeper of the nation's memory — Dossier gloss; only her reading of the old scrolls is supported.
- **unverified:** Represents the cultural and moral purity of the people — No source; only the Latvia-symbol reading is cited.
- **wrong:** Symbols: white linen, sacred spring — Not in the epic; only the wreath is.

### new-deity:rigas-jaunava (skipped-condition-failed)

No page or meta created: fewer than two (in fact zero) reliable sources. The nearest real motif is the Rīga-will-sink-when-finished legend, which has no maiden.

- **unverified:** Rīgas jaunava is a female spirit-guardian of Riga guarding a sunken palace — No reliable source found: LV/LT searches, enciklopedija.lv 'Pilsētas teikas Latvijā' (no such figure), garamantas.lv hit unrelated.
- **unverified:** Legend preserves memory of destroyed pre-Christian settlements on the Riga site — Speculation with no source.

### new-deity:skomantas (created)

Created in people/ (domain Person), modelled on glande. Condition: none given, but three reliable sources found (two separate VLE articles + Dusburg 1679 chapter heading). Not to be confused with the Skomantas (Skomond) of c. 1244-45 in the Galician-Volhynian Chronicle, a Lithuanian or Yotvingian commander described as a notable 'zynys ir auguras' and killed with Barutis (VLE: vle.lt/straipsnis/skomantas/); VLE treats them as separate persons, so that material was not put on this page. Could be a future separate page. heroImage/overlay/accent copied from the glande placeholder pattern.

- **disputed:** Sudovians were an Old Prussian sub-tribe in south-central Prussia — VLE treats Sudovians as the northern tribe of the Yotvingian lands, not a Prussian sub-tribe; page follows VLE.
- **unverified:** Skomantas led the Sudovians in the 'Third Uprising (1276-1283)' — VLE describes his 1277 campaign as after the Prussian uprising had been defeated; no 'third uprising' framing used.
- **wrong:** Skomantas led his surviving people into Lithuania as a 'mythic exodus figure' and keeper of the last ember of Prussian paganism — He surrendered to the Order, was baptised and received lands in Prussia; the withdrawal into Lithuania was led by Prince Skurda (VLE: Suduviai).
- **unverified:** Symbols: broken spear, Sudovian migration north, sacred oak stump, final bonfire — Invented; dropped.
- **unverified:** 'Sudovian Diaspora' as a term; mass deportation across Prussia and Lithuania — Only the deportation of about 1,600 Sudovians to NW Sambia is attested in the opened source.

### new-deity:sveitiks (skipped-condition-failed)

Condition refs>=2 not met: zero reliable sources for a deity 'Sveitiks'. The dossier appears to be invented (possibly a garbled echo of the Sudovian Book's Swaixtix, a light/star god, which has nothing to do with guests). No page created.

- **wrong:** Łasicki records Sveitix as a deity of guests (pro hospitibus) — Full text of Łasicki's De Diis Samagitarum (archive.org) has no Sveitix or any 'pro hospitibus' deity; the only 'hospitibus' is in a funeral-meal passage. No reliable source for 'Sveitiks' found by web search
- **wrong:** Łasicki records Kurvvaiczin as a deity of foals (pro equulis) — Łasicki: 'Aurvvaiczin Eraiczin agnellorum est deus' — lambs, not foals
- **unverified:** Aperuschis as a grain-harvest spirit in Łasicki — Not found in the Łasicki text read; out of scope for this target
- **unverified:** VLE and Vėlius mention Sveitiks — No VLE entry found

### story:jurate-and-kastytis (merged)

Story pages have no 6-section layout; followed the perkunas-and-the-devil precedent (narrative + 'Academic Fact-Check & Navigation Brief' with Confirmed rows and references). All three files rewritten as matching narratives of Jucevicius's 1839 text; the LV file had been badly garbled (broken words, spelling errors). LV text uses the Latvian forms Jurate / Kastitis (with long vowels: Jūrate, Kastītis); the meta title has 'Jūratē un Kastitis' - consider aligning. Proposed meta changes for jurateAndKastytisMeta (src/content/stories/meta.ts): period -> '1839 (literary legend by L. A. Jucevicius)' in en/lt/lv; regionDetails -> 'Sventoji river mouth, Lithuanian coast' (not Curonian coast); tribe 'Curonians' unsupported - Lithuanians; summary should not say Baltic amber is shards of her palace via her tears but may keep the palace-fragments etiology; beings: add Praamzimas only if a page exists (none checked); references add 'Domininkas Burba: Literaturinio padavimo apie Jurate ir Kastyti kilme, Literatura 64(1), 2022, pp. 58-73' and 'L. A. Jucevicius: Baltijos juros karaliene (Tygodnik Petersburski, 1839; Rastai, Vilnius 1959, pp. 430-434)'; drop 'Jonas Basanavicius: Lietuviskos pasakos' unless a source shows the tale there.

- **wrong:** Narbutt (1835) popularised / recorded the legend; reference 'Narbutt, Dzieje starozytne narodu litewskiego (1835)' — Burba 2022: first published 1839 by L. A. Jucevicius in Tygodnik Petersburski, reprinted in his 1840 and 1842 books. Narbutt not involved as source.
- **wrong:** Old page plot: Kastytis drowned / chained while Jurate survived and weeps forever on the ruins; amber soaked in her tears; storms are her weeping — In the original Perkunas kills Jurate and Praamzimas chains Kastytis; the moans in storms are Kastytis's. Story rewritten to the original.
- **wrong:** Jurate sent sea spirits and storms to warn Kastytis; Kastytis of the Curonian coast — Original: she held a council of nymphs (pikes as messengers) to lure him; Kastytis lived at the mouth of the Sventoji river. Replaced.
- **wrong:** The story is a staple of Lithuanian oral tradition rooted in coastal myths; period '19th-20th century oral tradition' — Scholarship (Korsakas 1963, cited by Burba) states it is known only from literary sources.
- **unverified:** VLE confirms Jurate as legendary queen of the sea — No VLE article 'jurate-ir-kastytis' found (404).
- **unverified:** Symbols trident, seaweed, thunderbolt; LV: Jurate corresponds to Juras mate — No source; dropped.

### story:perkunas-and-the-devil (merged)

LT and LV texts were badly garbled (misspellings, wrong words such as LV 'vārds' for bull, 'smaida skīsts') and missing EN details; all three rewritten as matching narratives. Replaced the unverified stolen-items list (cow, sun, soul, harvest) with the VLE-confirmed stone/axe/bride. Kept existing narrative framing (rain after the hunt, cloud cloak, shape-shifting flight); removed the unverified 'lightning-struck trees are holy' aside. Added a source section at the end (story pages had none) with Confirmed rows. Proposed meta change: add references 'Apsisaugojimas nuo perkunijos' (LLTI PDF, https://www4260.vu.lt/uploads/images/2013/Tautosakos%20darbai/ApsisaugojimasNuoPerkunijos.pdf) and 'Nijole Laurinkiene: Senoves lietuviu dievas Perkunas (1996)'.

- **unverified:** 'Basic Myth' structuralist model by Ivanov & Toporov (1974) as framing — Only wiki-type summaries found in the time available; VLE Perkunas does not mention it. Not put on page (story page is narrative anyway).
- **unverified:** Velinas steals Perkunas's cattle, water sources or family; rain = released 'stolen water' — VLE confirms only stone/axe and bride; cattle theft appears in secondary summaries (wiki) only; 'stolen water' etiology not confirmed.
- **unverified:** Velnias serpent-like; goat/horse vs serpent/goat animals; 'symbolizing moral justice' — Generic dossier metadata; dropped.
- **unverified:** Velnius applied the Basic Myth to thousands of Lithuanian texts (1981); VLE calls it the central Baltic narrative — VLE Perkunas speaks of 'some researchers' reading the conflict as sky vs chthonic world; no 'central narrative' wording found.

## Cleanup of duplicate and invented content (2026-12-23)

The flags above are partly resolved. Removed: 10 invented location pages, 2 duplicate locations (`gauja-corridor` folded into `turaida-springs`; `romuva-grove`), 18 invented deity entries, `salna-mate`, the orphan `miglas-mate` files, and 4 pages with nothing sourced left (`vilku-mate`, `lietus-mate`, `spindulys`, `rungis`).

Cut down to sourced text: `tiruma-mate`, `piena-mate`, `udens-mate`, `ugniazaltis`. Invented sections cut: `perkunas`, `laima`, `duobkasis`, `sietynas`, `kovas`, `bendikas`. `ragana`: unsupported goddess claim and dead citation links removed; the rest still needs a fact-check.

Still to decide: whether `ugniazaltis`, `pjutis-dievas` and `duobkasis` should exist at all, since no source attests them as beings.
