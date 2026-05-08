// ============================================================
// ALIEN RACES ENCYCLOPEDIA — Complete Data Store
// ============================================================

const RACE_DATA = [

  // ==========================================================
  // SECTION I: UFOS, CLOSE ENCOUNTERS & EXOPOLITICS
  // ==========================================================
  {
    id: "greys",
    name: "The Greys (Zeta Reticulans)",
    category: "ufo",
    isMajor: true,
    description: "Short, hairless humanoids with bulbous heads and enormous black almond eyes. The iconic abductor.",
    fullDescription: "The Greys, also known as Zeta Reticulans, are perhaps the most widely recognized and reported extraterrestrial beings in all of ufology. Standing between 3 and 4.5 feet tall, these enigmatic entities have become the archetypal image of alien encounters worldwide. Their distinctive appearance — bulbous heads, enormous black almond-shaped eyes, and minimal facial features — has permeated global popular culture and remains the most commonly reported entity in abduction literature. First brought to mainstream attention through the Betty and Barney Hill abduction case of 1961, the Greys have since been reported in thousands of independent encounters across every continent. They are typically described as emotionless, clinical, and task-oriented, operating with a hive-like efficiency during abduction scenarios. Despite their unsettling reputation, some researchers suggest the Greys may be acting out of existential necessity rather than malice.",
    origin: "Zeta Reticuli (binary star system) / Orion",
    biology: "3–4.5 ft tall; grey, white, or pale green skin; no external nose or ears; slit mouth; 2–4 fingers with or without suction tips. Chlorophyll-based nutrient absorption; two separate brains; waste excreted through skin; clones degrade over generations.",
    purpose: "Genetic harvesting of human DNA/ovum/sperm to repair their dying cloned genome; creation of human-grey hybrids; monitoring humanity via implants; abduction and mind-control programs.",
    tags: ["humanoid", "abductor", "genetic", "hybrid", "cloned", "telepathic"]
  },
  {
    id: "tall-greys",
    name: "Tall Greys / Tall Whites",
    category: "ufo",
    isMajor: false,
    description: "Pale, imposing overseers of the shorter Greys. Often described as ambassadorial.",
    fullDescription: "",
    origin: "Orion / Betelgeuse",
    biology: "6–9 ft tall; very pale, chalk-white or light grey skin; large blue or black wraparound eyes; thin, frail build but commanding presence; some reported to have small noses or vestigial nostrils.",
    purpose: "Diplomatic treaties with human shadow governments; oversight of abduction and hybridization programs; advanced technology exchange (often military).",
    tags: ["humanoid", "diplomatic", "overseer", "treaty"]
  },
  {
    id: "reptilians",
    name: "Reptilians / Reptoids",
    category: "ufo",
    isMajor: true,
    description: "Scaled, bipedal humanoids with vertical pupils and a purported disdain for humanity.",
    fullDescription: "Reptilians, also known as Reptoids or Draconians, are among the most controversial and widely discussed entities in modern ufology and conspiracy culture. Described as 6–8 foot tall bipedal beings with scaled skin, vertical slit pupils, and an imposing muscular build, these entities are said to have coexisted with humanity for millennia — possibly even predating human civilization on Earth itself. According to researchers like David Icke, Reptilians possess the ability to shapeshift or project a human image, allowing them to infiltrate the highest levels of government, finance, and media. Their purported agenda involves the systematic manipulation of human society through fear, conflict, and resource extraction. Whether viewed as literal beings or as metaphors for predatory power structures, the Reptilian narrative has become one of the most enduring and polarizing in all of exopolitical discourse.",
    origin: "Indigenous to Earth (subterranean) and Alpha Draconis",
    biology: "6–8 ft; green, brown, or grey scaled skin; vertical slit pupils; muscular; clawed hands; some reported tails. Cold-blooded or regulated metabolism. Telepathic. Some can apparently 'shapeshift' or project a human image.",
    purpose: "Manipulation of human elites, governments, and financial systems; control of media and corporations; maintenance of underground bases; harvesting of human energy/fear.",
    tags: ["reptilian", "shapeshifter", "manipulator", "subterranean", "telepathic"]
  },
  {
    id: "draconians",
    name: "Draconians (Ciakar)",
    category: "ufo",
    isMajor: true,
    description: "The apex royal caste of reptilian lore.",
    fullDescription: "The Draconians, or Ciakar, represent the apex of reptilian hierarchy in exopolitical lore. Standing an imposing 14–22 feet tall in their royal caste, these massive, winged beings are said to command vast interstellar empires and wield influence that spans galaxies. The Ciakar are described as the ultimate authority within the reptilian power structure, overseeing the lower castes of Reptilians and Greys alike. Their physical presence is overwhelming — heavily muscled, dark-scaled, and often depicted with functional wings that span impressive widths. In exopolitical frameworks, the Draconians are positioned as the supreme commanders of what has been termed the Military-Industrial-Extraterrestrial Complex (MIEC), directing long-term resource harvesting operations and planetary control strategies that span thousands of years. Their intelligence and clairvoyant abilities are said to be extraordinary, making them formidable strategists in galactic politics.",
    origin: "Alpha Draconis",
    biology: "14–22 ft tall in royal caste; massive; winged (Ciakar); heavily muscled; extremely clairvoyant and intelligent. Scaled, often dark colored.",
    purpose: "Supreme command of the Military-Industrial-Extraterrestrial Complex (MIEC); commanding lower reptilians and greys; long-term resource harvesting and planetary control.",
    tags: ["reptilian", "royal", "winged", "commander", "clairvoyant"]
  },
  {
    id: "nordics",
    name: "Nordics / Blondes",
    category: "ufo",
    isMajor: true,
    description: "Highly human-looking, often described as benevolent 'Space Brothers.'",
    fullDescription: "Nordics, also known as Blondes or Tall Blondes, are among the most enigmatic and widely reported entities in contactee literature. Standing 5–7 feet tall with fair skin, blonde or light-colored hair, and striking blue or violet eyes, these beings are virtually indistinguishable from attractive humans — which has led to both fascination and skepticism within the UFO community. First described extensively in the 1950s contactee movement, Nordics are typically portrayed as benevolent 'Space Brothers' who have come to warn humanity about the dangers of nuclear weapons, environmental destruction, and hostile alien intervention. Their human-like appearance has led some researchers to speculate about a shared genetic heritage, while others view them as the most psychologically comforting projection of extraterrestrial contact — beings who look like idealized versions of ourselves.",
    origin: "Pleiades / Lyra / Andromeda",
    biology: "5–7 ft; fair skin; blonde, red, or light hair; blue or violet eyes; human or slightly larger eyes. Physically indistinguishable from attractive humans.",
    purpose: "Spiritual education; warning humanity against hostile alien intervention; genetic contribution to human ancestry; offering alternative energy/consciousness technologies.",
    tags: ["humanoid", "benevolent", "spiritual", "pleiadian", "teacher"]
  },
  {
    id: "pleiadians",
    name: "Pleiadians",
    category: "ufo",
    isMajor: true,
    description: "Specific Nordic-type group with a direct channeling/abduction contact history.",
    fullDescription: "The Pleiadians are perhaps the most extensively channeled and contacted extraterrestrial group in modern spiritual and New Age traditions. Originating from the Taygeta star system within the Pleiades cluster, specifically the planet Erra, these beings represent a specific subset of the Nordic phenotype with a rich history of direct communication with humanity. Unlike the broader Nordic category, Pleiadians have been the subject of detailed channeling sessions through figures like Billy Meier, Barbara Marciniak, and numerous other contactees who claim ongoing telepathic relationships with these entities. The Pleiadians describe themselves as distant genetic relatives of humanity, having contributed to the original human genetic template. Their stated mission centers on assisting human spiritual evolution, promoting universal rights and freedoms, and warning about the activities of more manipulative extraterrestrial groups — particularly the Greys and Reptilians.",
    origin: "Pleiades (Taygeta / Erra)",
    biology: "Similar to Nordics; some variations reported with darker features. Longevity far exceeding humans.",
    purpose: "Assisting human spiritual evolution; promoting universal human rights and freedom from oppressive structures; monitoring and warning about Grey activities.",
    tags: ["humanoid", "channeling", "spiritual", "pleiades", "benevolent"]
  },
  {
    id: "andromedans",
    name: "Andromedans",
    category: "ufo",
    isMajor: false,
    description: "Philosophical, highly advanced beings said to observe Earth from the Andromeda Council.",
    fullDescription: "",
    origin: "Andromeda Galaxy (Zenetae system)",
    biology: "Humanoid; often described as blue-skinned or luminous; incredibly long-lived; telepathic.",
    purpose: "Galactic diplomacy and oversight; assisting human sovereignty; opposing Draconian/Reptilian/Grey agendas through council influence.",
    tags: ["humanoid", "diplomatic", "council", "blue-skinned"]
  },
  {
    id: "arcturians",
    name: "Arcturians",
    category: "ufo",
    isMajor: false,
    description: "Deeply spiritual, advanced healers.",
    fullDescription: "",
    origin: "Arcturus",
    biology: "5th-density beings; often perceived as blue or deep violet light; short in stature; large heads and eyes when physically manifested. Collective consciousness tendencies.",
    purpose: "Healing human bio-energetic fields; environmental grid work; raising planetary consciousness; teaching spiritual technology (sound/color healing).",
    tags: ["spiritual", "healer", "collective", "5th-density"]
  },
  {
    id: "sirians",
    name: "Sirians (A & B)",
    category: "ufo",
    isMajor: false,
    description: "Two distinct populations: humanoid and aquatic/reptilian.",
    fullDescription: "",
    origin: "Sirius A (Katayy) and Sirius B",
    biology: "Sirius A: Red, beige, or black-skinned humans; artistic; builders; 'spiritual technology.' Sirius B: Reptilian/amphibian and humanoid collaboration; controlling vibration.",
    purpose: "A: Grid architecture, bio-magnetic energy field adjustment, environmental restoration. B: Covert technology transfer (Montauk/time travel), exotic weapons research.",
    tags: ["humanoid", "aquatic", "dual-species", "grid-work"]
  },
  {
    id: "anunnaki",
    name: "Anunnaki",
    category: "ufo",
    isMajor: true,
    description: "Giant 'gods' of Sumerian lore.",
    fullDescription: "The Anunnaki are perhaps the most significant figures in ancient astronaut theory, representing a bridge between Sumerian mythology and modern ufological speculation. Described in cuneiform tablets as giant 'gods' who descended from the heavens, the Anunnaki are said to have arrived on Earth from Nibiru — a purported 12th planet with an elliptical orbit that brings it into the inner solar system every 3,600 years. Standing 7–12+ feet tall, these imposing beings were depicted in ancient Mesopotamian art as bearded, robed figures of unmistakable authority. According to researchers like Zecharia Sitchin, the Anunnaki came to Earth primarily to mine gold and other resources, and when their worker caste rebelled against the grueling labor, they genetically engineered early humans (Homo sapiens) as a slave workforce by combining their own DNA with that of existing hominids. This narrative — that humanity itself was created as a servant species — has profound implications and remains one of the most debated theories in alternative history.",
    origin: "Nibiru (purported 12th planet, elliptical orbit)",
    biology: "7–12+ ft tall; humanoid; extremely long-lived; human-compatible DNA; reported as bearded, robed, and king-like in ancient depictions.",
    purpose: "Mining gold and other resources; genetically engineering/modernizing early humans (Homo sapiens as slave/worker castes); establishing bloodline rule over human civilization.",
    tags: ["giant", "creator", "sumerian", "gold", "genetic-engineering"]
  },
  {
    id: "insectoids",
    name: "Insectoids (Mantis)",
    category: "ufo",
    isMajor: true,
    description: "Tall, praying mantis-like entities often seen during abductions as 'doctors.'",
    fullDescription: "Insectoids, commonly referred to as Mantis beings or Praying Mantis entities, are among the most unsettling and memorable figures reported in abduction literature. Standing 6–7 feet tall with elongated limbs, triangular heads, and large compound eyes, these entities are most frequently encountered during the medical and genetic procedures that characterize abduction experiences. Abductees consistently describe them as clinical, detached, and intensely focused — performing their work with a precision that suggests advanced medical knowledge. Their appearance triggers deep primal responses in witnesses, perhaps because the mantis form taps into archetypal human fears. Despite their intimidating appearance, some contactees report that Mantis beings are not inherently hostile but rather operate as neutral scientists or medical practitioners within the broader abduction framework, overseeing procedures with a cold but purposeful efficiency.",
    origin: "Unknown / Orion",
    biology: "6–7 ft; elongated limbs; triangular head; large compound eyes; brown, green, or dark exoskeleton/skin. Bipedal. Highly telepathic.",
    purpose: "Overseeing medical and genetic procedures during abductions; creating and tending to human-alien hybrids; sometimes reported as neutral scientists.",
    tags: ["insectoid", "medical", "abduction", "telepathic", "scientist"]
  },
  {
    id: "amphibians",
    name: "Amphibians (Nommo / Sirius)",
    category: "ufo",
    isMajor: false,
    description: "Fish-like or frog-like humanoids associated with water and ancient Dogon traditions.",
    fullDescription: "",
    origin: "Sirius / Earth oceans (alleged)",
    biology: "4–5 ft; wet, oily, or brown/green skin; webbed digits; some variants have gills; bulbous eyes; some lack hair.",
    purpose: "Teaching early humans (agriculture, law); monitoring aquatic ecosystems; inhabiting underwater or subterranean bases.",
    tags: ["aquatic", "amphibian", "dogon", "teacher"]
  },
  {
    id: "alpha-centaurians",
    name: "Alpha Centaurians",
    category: "ufo",
    isMajor: false,
    description: "Human-like beings offering sanctuary.",
    fullDescription: "",
    origin: "Alpha Centauri",
    biology: "Humanoid; some variants described with slight aquatic adaptations (gills, webbing) or luminous blue-grey skin.",
    purpose: "Providing safe haven for humans escaping shadow government programs; promoting social justice and responsible technology.",
    tags: ["humanoid", "sanctuary", "benevolent"]
  },
  {
    id: "tau-cetians",
    name: "Tau Cetians",
    category: "ufo",
    isMajor: false,
    description: "'Mediterranean' or South American-looking humanoids opposed to Grey subversion.",
    fullDescription: "",
    origin: "Tau Ceti / Epsilon Eridani",
    biology: "5'5\" average; tan skin; slightly pointed ears; higher physical density than humans; broad noses; dark hair.",
    purpose: "Exposing Grey and government infiltration; deprogramming mind control; assisting abductees in building psychic shields against hostile telepathy.",
    tags: ["humanoid", "resistance", "anti-grey", "telepathic"]
  },
  {
    id: "procyons",
    name: "Procyons",
    category: "ufo",
    isMajor: false,
    description: "Blonde humanoids who escaped Grey enslavement on Rigel.",
    fullDescription: "",
    origin: "Procyon",
    biology: "5.5–6 ft; fair hair; pale skin; human appearance.",
    purpose: "Resisting Grey subversion; teaching 'multidimensional consciousness' and mental imagery techniques to break mind control; monitoring unfriendly ET activity.",
    tags: ["humanoid", "resistance", "freedom", "mental-training"]
  },
  {
    id: "vegans",
    name: "Vegans",
    category: "ufo",
    isMajor: false,
    description: "Darker or 'blue-skinned' humanoids from the same Lyran root as other humanoids.",
    fullDescription: "",
    origin: "Vega (Lyra constellation)",
    biology: "Dark, blue, or olive skin; hairless or dark-haired; humanoid. Some ancient texts associate them with Hindu deities (Vishnu/Krishna).",
    purpose: "Sharing accurate human/Vegan history; galactic diplomacy; atoning for ancient genetic interference by assisting current human evolution.",
    tags: ["humanoid", "diplomatic", "lyran", "blue-skinned"]
  },
  {
    id: "ummites",
    name: "Ummites",
    category: "ufo",
    isMajor: false,
    description: "Technical, letter-writing humanoids who contacted individuals in Europe.",
    fullDescription: "",
    origin: "Ummo (possibly Wolf 424 / near Sirius)",
    biology: "Human-like; tall; fair hair; Nordic appearance; wear simple utilitarian clothing.",
    purpose: "Disseminating advanced scientific, mathematical, and social theory to selected human scholars; covert educational uplift.",
    tags: ["humanoid", "scientific", "educational", "covert"]
  },
  {
    id: "telosians",
    name: "Telosians / Agarthans",
    category: "ufo",
    isMajor: false,
    description: "Advanced subterranean humans descended from lost surface civilizations.",
    fullDescription: "",
    origin: "Inner Earth (Telos beneath Mt. Shasta, etc.)",
    biology: "Human; some slightly taller or more slender; extended lifespans (hundreds of years); telepathic; vegan diet.",
    purpose: "Maintaining surface environmental balance; secretly assisting human longevity and health; preserving ancient knowledge.",
    tags: ["humanoid", "subterranean", "inner-earth", "preserver"]
  },
  {
    id: "oranges",
    name: "Oranges",
    category: "ufo",
    isMajor: false,
    description: "Rare, yellowish/red-haired humanoids linked to deep-desert bases.",
    fullDescription: "",
    origin: "Unknown / possibly Bernard's Star",
    biology: "3–7 ft; yellow, orange, or red hair; humanoid features; possibly a hybrid of reptilian and human stock.",
    purpose: "Operating in deep underground military bases; alleged collaboration with human militaries and other non-human groups.",
    tags: ["humanoid", "hybrid", "underground", "military"]
  },
  {
    id: "chupacabra",
    name: "Chupacabra",
    category: "ufo",
    isMajor: false,
    description: "The 'goat-sucker' of Latin American and US folklore, sometimes tied to UFO waves.",
    fullDescription: "",
    origin: "Unknown (possibly engineered or interdimensional)",
    biology: "3–5 ft; grey or greenish skin; spines or quills down back; large red eyes; kangaroo-like legs; sometimes wings reported.",
    purpose: "Parasitic; draining blood and vital fluids from livestock. Purpose speculated as biological sampling or rogue genetic drone.",
    tags: ["parasitic", "cryptid", "predatory", "engineered"]
  },
  {
    id: "mothman",
    name: "Mothman",
    category: "ufo",
    isMajor: false,
    description: "Winged entity associated with disasters and premonitions.",
    fullDescription: "",
    origin: "Unknown (interdimensional or indigenous to Earth)",
    biology: "6–7 ft; winged (though wings often not seen moving); muscular; glowing red eyes with hypnotic properties; grey/brown skin.",
    purpose: "Warning of impending catastrophe; omen-bringer; some theories suggest it is an automatic guardian or projection.",
    tags: ["winged", "omen", "interdimensional", "cryptid"]
  },
  {
    id: "flatwoods-monster",
    name: "Flatwoods Monster",
    category: "ufo",
    isMajor: false,
    description: "Tall entity with a spade-shaped head.",
    fullDescription: "",
    origin: "Unknown",
    biology: "10 ft tall; red glowing eyes; spade-shaped head; dark cloak or exoskeleton; reported to exude black, oily mist.",
    purpose: "Unknown; encountered near UFO sightings; possibly an automated probe or environmental reconnaissance unit.",
    tags: ["cryptid", "probe", "encounter", "unknown-purpose"]
  },

  // ==========================================================
  // SECTION II: SCIENCE FICTION & POPULAR CULTURE
  // ==========================================================
  {
    id: "vulcans",
    name: "Vulcans",
    category: "scifi",
    isMajor: true,
    description: "Logical, emotion-suppressing humanoids and one of humanity's closest allies.",
    fullDescription: "The Vulcans are one of the most iconic and beloved alien species in all of science fiction, originating from Gene Roddenberry's Star Trek universe. Hailing from the desert world of 40 Eridani A (known to Vulcans as Idic), these beings represent the ultimate expression of logic over emotion — a philosophical choice born from their species' near-self-destruction through uncontrolled violence in their ancient past. Under the teachings of Surak, Vulcans learned to suppress their powerful emotions through rigorous mental discipline, embracing logic as the foundation of their civilization. Physically distinguished by their pointed ears, arched eyebrows, and green copper-based blood, Vulcans possess several remarkable biological traits including an inner eyelid for radiation protection, the ability to perform mind melds (telepathic touch), and a seven-year mating cycle known as pon farr. As one of the founding members of the United Federation of Planets, Vulcans have served as humanity's intellectual and moral guides on the path to interstellar civilization.",
    origin: "40 Eridani A (Idic)",
    biology: "Pointed ears; arched eyebrows; green copper-based blood; inner eyelid; telepathic touch (mind meld); 7-year mating cycle (pon farr).",
    purpose: "Scientific observation, diplomacy, and guiding humanity toward peaceful space exploration (United Federation of Planets).",
    tags: ["humanoid", "logical", "telepathic", "federation", "diplomatic"]
  },
  {
    id: "klingons",
    name: "Klingons",
    category: "scifi",
    isMajor: true,
    description: "Feared warrior empire turned uneasy ally.",
    fullDescription: "The Klingons are one of the most recognizable and culturally rich alien species in science fiction history, originating from the Star Trek universe. Hailing from the harsh homeworld of Qo'noS in the Beta Quadrant, the Klingon Empire has evolved from a straightforward antagonist into one of the most nuanced and beloved civilizations in the franchise. Klingons are defined by their warrior ethos — a deep, spiritual commitment to honor, combat, and glory that permeates every aspect of their society. Their physical biology reflects their warrior nature: redundant organs (backup hearts, lungs, and kidneys) make them incredibly difficult to kill, while their great physical strength and cranial ridges (present in post-22nd century Klingons) give them an imposing appearance. Their culture revolves around the concept of honor (batlh), with traditions like the Rite of Ascension, the Klingon Death Ritual, and an unshakable belief that a warrior's death in battle is the highest calling. Over the course of Star Trek's many series, the Klingon relationship with the Federation has shifted from open hostility to uneasy alliance, making them one of the most dynamic civilizations in the genre.",
    origin: "Qo'noS (Beta Quadrant)",
    biology: "Bipedal humanoids; ridged cranium (post-22nd century); redundant organs (backup hearts, lungs, kidneys); great physical strength; pink/lavender blood (films).",
    purpose: "Imperial expansion through combat and honor; later allied with Federation to fight Dominion/Collective threats.",
    tags: ["humanoid", "warrior", "honor", "empire", "federation-ally"]
  },
  {
    id: "romulans",
    name: "Romulans",
    category: "scifi",
    isMajor: false,
    description: "Secretive, cunning offshoot of Vulcans.",
    fullDescription: "",
    origin: "Romulus (Beta Quadrant)",
    biology: "Pointed ears; forehead V-ridges (most); greater strength than humans; green blood; long lifespans.",
    purpose: "Espionage, political manipulation, territorial expansion of the Romulan Star Empire; later, reunification with Vulcans.",
    tags: ["humanoid", "espionage", "empire", "vulcan-offshoot"]
  },
  {
    id: "borg",
    name: "The Borg",
    category: "scifi",
    isMajor: true,
    description: "Cybernetic hive-mind consuming civilizations.",
    fullDescription: "The Borg are perhaps the most terrifying and conceptually brilliant alien species ever created for television, originating from Star Trek: The Next Generation. They represent the ultimate horror of collectivism taken to its logical extreme — a cybernetic hive-mind that forcibly assimilates entire civilizations, absorbing their knowledge, technology, and very identities into a single unified consciousness. Each Borg drone is a former individual who has been surgically augmented with cybernetic implants, connected to the collective via subspace links, and stripped of all personal identity. The Collective operates with chilling efficiency, adapting to any weapon used against them through their shared consciousness. Their catchphrase — 'Resistance is futile' — has become one of the most iconic lines in science fiction history. The Borg's method of expansion through forced assimilation rather than conventional conquest makes them uniquely horrifying: they don't merely defeat their enemies, they absorb them, turning conquered peoples into the very instruments of further conquest. Their origin in the Delta Quadrant and their mysterious Queen add layers of complexity to what could have been a simple villain archetype.",
    origin: "Delta Quadrant",
    biology: "Assimilated humanoids augmented with cybernetic implants; nanoprobe infection; hive consciousness via subspace links; adaptive shields.",
    purpose: "Forced assimilation of species and technology to achieve 'perfection.'",
    tags: ["cybernetic", "hive-mind", "assimilation", "collective", "adaptive"]
  },
  {
    id: "daleks",
    name: "Daleks",
    category: "scifi",
    isMajor: false,
    description: "Xenophobic mutants in armored travel machines.",
    fullDescription: "",
    origin: "Skaro",
    biology: "Squid-like or octopus-like mutant with a single eye and exposed brain; reliant on tank-like mechanical armor for mobility, weapons, and survival; no emotion but hatred.",
    purpose: "Universal extermination of all non-Dalek life; galactic conquest.",
    tags: ["mutant", "armored", "xenophobic", "conquest", "extermination"]
  },
  {
    id: "time-lords",
    name: "Time Lords",
    category: "scifi",
    isMajor: false,
    description: "Ancient guardians of time and space.",
    fullDescription: "",
    origin: "Gallifrey (Kasterborous sector)",
    biology: "Humanoid; two hearts; respiratory bypass; low body temperature; ability to regenerate entire body upon death; highly time-sensitive.",
    purpose: "Non-interference (in principle); monitoring the Web of Time; opposing threats to universal causality.",
    tags: ["humanoid", "time-travel", "regeneration", "gallifrey", "guardian"]
  },
  {
    id: "minbari",
    name: "Minbari",
    category: "scifi",
    isMajor: false,
    description: "Ancient, caste-based civilization of great wisdom.",
    fullDescription: "",
    origin: "Minbar (Chi Draconis)",
    biology: "Humanoid; bony head crest (more pronounced in males/warriors); longer lifespan (120+ years); superior stamina and hearing; alcohol causes psychosis.",
    purpose: "Galactic diplomacy via Babylon 5; opposing the Shadows during the Shadow Wars; guiding younger races.",
    tags: ["humanoid", "caste", "diplomatic", "ancient", "spiritual"]
  },
  {
    id: "vorlons",
    name: "Vorlons",
    category: "scifi",
    isMajor: false,
    description: "Enigmatic, god-like First Ones.",
    fullDescription: "",
    origin: "Vorlon Homeworld",
    biology: "Bioluminescent, radially symmetrical multiped (tentacled); telepathic; project appearances as angels/beings of light tailored to the observer; wear encounter suits.",
    purpose: "Shepherding younger species toward order and discipline; opposing the Shadows; seeding telepathy in younger races.",
    tags: ["first-one", "telepathic", "shepherd", "bioluminescent", "enigmatic"]
  },
  {
    id: "xenomorph",
    name: "Xenomorph (XX121)",
    category: "scifi",
    isMajor: true,
    description: "Perfect parasitic organism.",
    fullDescription: "The Xenomorph, designated XX121 by Weyland-Yutani Corporation, is arguably the most terrifying fictional organism ever conceived for cinema. First encountered in Ridley Scott's 1979 masterpiece Alien, this creature represents the ultimate expression of parasitic evolution — a perfect killing machine designed by nature (or possibly engineered) for one purpose: survival through aggressive reproduction. The Xenomorph's life cycle is a masterpiece of biological horror: a facehugger implants an embryo into a living host, which then erupts from the host's chest as a chestburster, rapidly growing into a full adult drone or warrior. The adult Xenomorph possesses molecular acid for blood (capable of eating through multiple decks of a starship), an exoskeletal structure that provides remarkable durability, and intelligence that borders on cunning. Their hive structure, governed by a Queen, demonstrates eusocial organization reminiscent of terrestrial insects but scaled to nightmarish proportions. Whether they are a natural organism or a bioweapon created by the mysterious Engineers, the Xenomorph embodies humanity's deepest fears about the hostile unknown of deep space.",
    origin: "Unknown (possibly engineered or natural to LV-426)",
    biology: "Endoskeletal, exoskeletal hybrid; acid blood; hive caste system; parasitic reproduction via facehugger chest-burster; silicon-based blood chemistry possible.",
    purpose: "Species survival through aggressive reproduction; often weaponized by other species.",
    tags: ["parasitic", "acid-blood", "hive", "bioweapon", "apex-predator"]
  },
  {
    id: "yautja",
    name: "Yautja (Predators)",
    category: "scifi",
    isMajor: true,
    description: "Honor-bound interstellar hunters.",
    fullDescription: "The Yautja, known to humans as Predators, are one of science fiction's most iconic and enduring alien species, first introduced in the 1987 film Predator. Standing over seven feet tall with a powerful humanoid frame, mandible-flanked face, and dreadlock-like hair, the Yautja are an ancient warrior species whose entire civilization revolves around the Hunt — a sacred ritual in which individuals prove their worth by tracking and killing the most dangerous prey across the galaxy. Their technology is extraordinarily advanced: thermal vision helmets, active camouflage cloaking devices, plasma casters, retractable wrist blades, and self-destruct mechanisms that ensure no Yautja technology falls into unworthy hands. Despite their fearsome appearance and lethal capabilities, the Yautja operate under a strict code of honor. They do not kill the unarmed, the sick, or the pregnant. They prize the hunt above all else, and a warrior who dies in combat against worthy prey achieves the highest honor. Their relationship with humans is complex — they view us as worthy prey when armed, and several human warriors have earned Yautja respect through combat prowess.",
    origin: "Unknown (Yautja Prime)",
    biology: "7+ ft tall; humanoid; thermal vision; mandibles; dreadlock-like hair; advanced cloaking armor; collect trophies.",
    purpose: "Ritual hunting of dangerous prey (including humans and Xenomorphs) to prove clan honor.",
    tags: ["warrior", "hunter", "honor-code", "cloaking", "trophy"]
  },
  {
    id: "navi",
    name: "Na'vi",
    category: "scifi",
    isMajor: false,
    description: "Indigenous sentients of a lush moon.",
    fullDescription: "",
    origin: "Pandora (Polyphemus system, Alpha Centauri)",
    biology: "Blue skin; 9–10 ft tall; neural queue for interfacing with ecosystem; carbon-fiber reinforced bones; bioluminescent markings.",
    purpose: "Defense of their ecosystem and sacred sites against off-world resource extraction.",
    tags: ["humanoid", "indigenous", "bioluminescent", "ecosystem", "neural-link"]
  },
  {
    id: "asgard",
    name: "Asgard",
    category: "scifi",
    isMajor: false,
    description: "Benevolent 'little grey' archetype based on Nordic gods.",
    fullDescription: "",
    origin: "Othala (Ida Galaxy)",
    biology: "Grey skin; large heads; black eyes; small stature; cloned bodies (failing by series end).",
    purpose: "Protection of human worlds via the Protected Planets Treaty; opposing the Goa'uld.",
    tags: ["grey", "benevolent", "cloned", "protector", "stargate"]
  },
  {
    id: "goauld",
    name: "Goa'uld",
    category: "scifi",
    isMajor: false,
    description: "Parasitic false gods.",
    fullDescription: "",
    origin: "P3X-888 (Milky Way)",
    biology: "Aquatic snake-like symbiote; enters host via neck; extends host life; genetic memory; requires naquadah in blood to survive.",
    purpose: "Domination of host species; galaxy-wide enslavement posing as gods to technologically inferior worlds.",
    tags: ["parasitic", "symbiote", "false-god", "enslavement"]
  },
  {
    id: "et",
    name: "E.T. (Extraterrestrial)",
    category: "scifi",
    isMajor: false,
    description: "Gentle botanical being.",
    fullDescription: "",
    origin: "Brodo Asogi (fanon) / unnamed botanical world",
    biology: "Short; brown wrinkled skin; extendable neck; heart-glow; healing touch via fingertip; telekinetic/levitative ability when healthy.",
    purpose: "Botanical research; peaceful first contact.",
    tags: ["benevolent", "botanical", "healer", "telekinetic", "peaceful"]
  },
  {
    id: "wookiees",
    name: "Wookiees",
    category: "scifi",
    isMajor: false,
    description: "Loyal, furry giants.",
    fullDescription: "",
    origin: "Kashyyyk (Mid Rim)",
    biology: "2–2.3 meters; fur-covered; retractable climbing claws; immense strength; extended growl-based language (Shyriiwook).",
    purpose: "Defense of Kashyyyk; skilled co-pilots/mechanics; fierce warriors when betrayed.",
    tags: ["furry", "strong", "loyal", "warrior", "tree-dweller"]
  },
  {
    id: "cylons",
    name: "Cylons",
    category: "scifi",
    isMajor: false,
    description: "Synthetic creations who turned on their masters.",
    fullDescription: "",
    origin: "Caprica / Twelve Colonies (created)",
    biology: "Humanoid models (skinjobs) are synthetic flesh with resurrection technology; Basestars house Centurion and Raider drones.",
    purpose: "Destruction or replacement of humanity; later, evolution and reproduction with humans.",
    tags: ["synthetic", "ai", "resurrection", "rebellion", "humanoid-models"]
  },

  // ==========================================================
  // SECTION III: ANCIENT ASTRONAUT & MYTHOLOGICAL ENTITIES
  // ==========================================================
  {
    id: "nephilim",
    name: "Nephilim / Watchers",
    category: "ancient",
    isMajor: true,
    description: "Giants and 'fallen angels' of Biblical and Enochian texts.",
    fullDescription: "The Nephilim and Watchers represent one of the most profound and mysterious intersections of ancient mythology, religious text, and modern ancient astronaut theory. Described in the Book of Genesis, the Book of Enoch, and numerous other ancient texts, the Watchers (also called Grigori) were celestial beings — angels or divine emissaries — who were dispatched to observe and guide humanity but instead transgressed by descending to Earth, taking human wives, and teaching forbidden knowledge. Their offspring, the Nephilim, were giants of extraordinary stature and strength, described as heroes of old, men of renown. In the Enochian tradition, the Watchers taught humanity metallurgy, astronomy, cosmetics, weaponry, and sorcery — knowledge that the divine had intended to remain hidden. The flood narrative in Genesis is often interpreted as a divine reset specifically intended to destroy the Nephilim and their corrupting influence. In modern ancient astronaut theory, the Watchers and Nephilim are frequently reinterpreted as advanced extraterrestrial beings who genetically intervened in human evolution, creating hybrid bloodlines that persist to this day.",
    origin: "\"Heaven\" / Orion (speculative)",
    biology: "7–12 ft tall; human appearance but of great strength and stature; in some accounts, winged or luminous.",
    purpose: "Teaching humanity forbidden knowledge (metallurgy, astronomy, warfare); interbreeding with humans to create hybrid bloodlines.",
    tags: ["giant", "fallen-angel", "watcher", "biblical", "enochian", "hybrid"]
  },
  {
    id: "archons",
    name: "Archons",
    category: "ancient",
    isMajor: false,
    description: "Rulers of fate in Gnostic cosmology, now often linked to alien interference.",
    fullDescription: "",
    origin: "\"Lower Heavens\" / demiurge realm",
    biology: "Originally non-physical mental parasites; in modern reinterpretations, reptilian or featureless 'maintenance' beings.",
    purpose: "Blocking human spiritual evolution; feeding on negative human emotions (fear, worship); simulating material reality.",
    tags: ["gnostic", "parasitic", "mental", "demiurge", "spiritual-block"]
  }
];

// ============================================================
// CATEGORY METADATA
// ============================================================
const CATEGORIES = {
  ufo: {
    id: "ufo",
    name: "UFOs, Close Encounters & Exopolitics",
    shortName: "UFOs & Exopolitics",
    description: "Alleged non-human entities reported in abduction literature, whistleblower testimony, and folklore.",
    page: "ufos-close-encounters.html",
    icon: "🛸",
    colorScheme: {
      primary: "#6c3ce0",
      secondary: "#9b59b6",
      accent: "#00ff88",
      bg: "#0a0a1a",
      cardBg: "#12122a",
      text: "#e0e0ff",
      muted: "#8888aa"
    }
  },
  scifi: {
    id: "scifi",
    name: "Science Fiction & Popular Culture",
    shortName: "Sci-Fi & Pop Culture",
    description: "Fictional species that have become global cultural touchstones.",
    page: "science-fiction.html",
    icon: "🚀",
    colorScheme: {
      primary: "#e74c3c",
      secondary: "#f39c12",
      accent: "#ff6b35",
      bg: "#1a0a0a",
      cardBg: "#2a1212",
      text: "#ffe0e0",
      muted: "#aa8888"
    }
  },
  ancient: {
    id: "ancient",
    name: "Ancient Astronaut & Mythological Entities",
    shortName: "Ancient & Mythological",
    description: "Beings from religious, occult, and ancient astronaut texts often equated with modern alien encounters.",
    page: "ancient-astronaut.html",
    icon: "🏛️",
    colorScheme: {
      primary: "#d4a017",
      secondary: "#8b5cf6",
      accent: "#ffd700",
      bg: "#1a1400",
      cardBg: "#2a2010",
      text: "#fff0d0",
      muted: "#aa9966"
    }
  }
};

// ============================================================
// HELPER FUNCTIONS
// ============================================================

function getRacesByCategory(categoryId) {
  return RACE_DATA.filter(r => r.category === categoryId);
}

function getMajorRaces(categoryId) {
  return RACE_DATA.filter(r => r.category === categoryId && r.isMajor);
}

function getMinorRaces(categoryId) {
  return RACE_DATA.filter(r => r.category === categoryId && !r.isMajor);
}

function getRaceById(id) {
  return RACE_DATA.find(r => r.id === id);
}

function getCategoryById(id) {
  return CATEGORIES[id];
}

function searchRaces(query) {
  const q = query.toLowerCase().trim();
  if (!q) return [];
  return RACE_DATA.filter(r =>
    r.name.toLowerCase().includes(q) ||
    r.description.toLowerCase().includes(q) ||
    r.origin.toLowerCase().includes(q) ||
    r.biology.toLowerCase().includes(q) ||
    r.purpose.toLowerCase().includes(q) ||
    r.tags.some(t => t.toLowerCase().includes(q))
  );
}

function getRandomRace() {
  return RACE_DATA[Math.floor(Math.random() * RACE_DATA.length)];
}

function getNextRace(currentId) {
  const category = RACE_DATA.find(r => r.id === currentId).category;
  const majorRaces = getMajorRaces(category);
  const idx = majorRaces.findIndex(r => r.id === currentId);
  return majorRaces[(idx + 1) % majorRaces.length];
}

function getPrevRace(currentId) {
  const category = RACE_DATA.find(r => r.id === currentId).category;
  const majorRaces = getMajorRaces(category);
  const idx = majorRaces.findIndex(r => r.id === currentId);
  return majorRaces[(idx - 1 + majorRaces.length) % majorRaces.length];
}

function getRelatedRaces(raceId, count = 4) {
  const race = getRaceById(raceId);
  if (!race) return [];
  // Same category first, then similar tags
  const sameCategory = RACE_DATA.filter(r => r.category === race.category && r.id !== raceId);
  const tagMatches = sameCategory.sort((a, b) => {
    const aScore = a.tags.filter(t => race.tags.includes(t)).length;
    const bScore = b.tags.filter(t => race.tags.includes(t)).length;
    return bScore - aScore;
  });
  return tagMatches.slice(0, count);
}

function getAllTags() {
  const tagSet = new Set();
  RACE_DATA.forEach(r => r.tags.forEach(t => tagSet.add(t)));
  return Array.from(tagSet).sort();
}

function getUniqueOrigins() {
  const origins = new Set();
  RACE_DATA.forEach(r => origins.add(r.origin));
  return Array.from(origins).sort();
}