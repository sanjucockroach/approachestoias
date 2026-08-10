export interface BookData {
  id: string;
  title: string;
  subtitle: string;
  author: string;
  edition: string;
  category: "polity" | "history" | "geography" | "economy" | "ethics" | "culture" | "ir_security" | "ncert_core";
  categoryLabel: string;
  gsPaper: string;
  gsPaperTag: "GS 1" | "GS 2" | "GS 3" | "GS 4" | "Prelims & Mains";
  pageCount: number;
  // 3D Physical properties (scaled realistically with 40% reduced width)
  spineThickness: number; // in world units
  height: number;
  depth: number;
  clothColor: string; // Hex color for cloth binding
  accentColor: string;
  foilType: "gold" | "silver" | "copper";
  foilMotif: "pillar" | "scales" | "chakra" | "globe" | "leaf" | "feather" | "compass" | "emblem" | "temple" | "shield";
  // Editorial & Strategic Guidance
  whyVital: string;
  howToRead: string[];
  highYieldChapters: string[];
  revisionTimeBudget: string;
  difficultyLevel: "Foundational" | "Core Standard" | "Advanced Reference";
  // Direct Web & Open Access Links
  isOpenAccess: boolean;
  openAccessLabel: string;
  directWebUrl: string;
  alternateUrl?: string;
  publisherUrl?: string;
}

export const UPSC_BOOKS: BookData[] = [
  {
    id: "indian-polity-laxmikanth",
    title: "Indian Polity",
    subtitle: "For Civil Services & State Examinations",
    author: "M. Laxmikanth",
    edition: "7th Edition / Standard",
    category: "polity",
    categoryLabel: "Polity & Constitution",
    gsPaper: "GS Paper 2 & Prelims",
    gsPaperTag: "GS 2",
    pageCount: 920,
    spineThickness: 0.22, // reduced by 40%
    height: 1.45,
    depth: 0.95,
    clothColor: "#1a2c4e", // Deep Oxford Navy
    accentColor: "#d4af37",
    foilType: "gold",
    foilMotif: "pillar",
    whyVital: "The undisputed bedrock of Indian Polity for both Prelims and Mains. Every year 12-18 Prelims questions are directly solvable from this text.",
    howToRead: [
      "1st Pass: Read cover-to-cover without making notes to build structural constitutional vocabulary.",
      "2nd Pass: Group interconnected chapters together (President + Governor, Supreme Court + High Courts, Parliament + State Legislature).",
      "3rd Pass: Solve past 10 years UPSC Prelims Polity questions alongside corresponding chapters."
    ],
    highYieldChapters: [
      "Preamble & Salient Features of Constitution",
      "Fundamental Rights (Art 12–35)",
      "Directive Principles & Fundamental Duties (Art 36–51A)",
      "Parliament & Parliamentary Committees",
      "President, Governor & Ordinance Powers",
      "Judiciary: Supreme Court, High Courts & Judicial Review",
      "Constitutional & Non-Constitutional Bodies"
    ],
    revisionTimeBudget: "1st read: 60-70 hours | 2nd pass: 25 hours | Pre-exam rapid review: 8 hours",
    difficultyLevel: "Core Standard",
    isOpenAccess: false,
    openAccessLabel: "PRS India / Constitution Archive Linkage",
    directWebUrl: "https://prsindia.org/billtrack",
    alternateUrl: "https://www.india.gov.in/my-government/constitution-india",
    publisherUrl: "https://www.mheducation.co.in"
  },
  {
    id: "constitution-dd-basu",
    title: "Introduction to the Constitution of India",
    subtitle: "A Classical Treatise on Jurisprudence & Fundamental Law",
    author: "Dr. Durga Das Basu",
    edition: "26th Edition",
    category: "polity",
    categoryLabel: "Polity & Constitution",
    gsPaper: "GS Paper 2 & Essay",
    gsPaperTag: "GS 2",
    pageCount: 650,
    spineThickness: 0.18,
    height: 1.44,
    depth: 0.94,
    clothColor: "#581825", // Regal Burgundy
    accentColor: "#e6c35c",
    foilType: "gold",
    foilMotif: "scales",
    whyVital: "Provides deep constitutional philosophy, jurisprudence rationale, and comparative institutional depth required for high-scoring Mains GS2 analytical answers.",
    howToRead: [
      "Use selectively for Mains: Focus on Basic Structure doctrine, federalism tensions, and constitutional conventions.",
      "Quote constitutional commentaries and historical constituent assembly debate points in 15-marker Mains answers."
    ],
    highYieldChapters: [
      "Historical Background & Philosophy of the Constitution",
      "Federal System & Centre-State Financial Relations",
      "Emergency Provisions & Impact on Federal Balance",
      "Amendment Procedure & Basic Structure Doctrine"
    ],
    revisionTimeBudget: "Selective Mains reading: 20 hours",
    difficultyLevel: "Advanced Reference",
    isOpenAccess: false,
    openAccessLabel: "Constituent Assembly Debates (Official CAD)",
    directWebUrl: "https://www.constitutionofindia.net/constituent-assembly-debates/",
    alternateUrl: "https://cdnbbsr.s3waas.gov.in/s380537a945c7fafb8e8549972f6979281/uploads/2024/07/20240716890312078.pdf"
  },
  {
    id: "ncert-class11-polity",
    title: "Indian Constitution at Work",
    subtitle: "NCERT Class 11 Political Science Textbook",
    author: "NCERT Editorial Board",
    edition: "Official Latest NCERT",
    category: "ncert_core",
    categoryLabel: "NCERT Core Foundation",
    gsPaper: "GS Paper 2 & Prelims",
    gsPaperTag: "GS 2",
    pageCount: 240,
    spineThickness: 0.13,
    height: 1.38,
    depth: 0.92,
    clothColor: "#2b414d", // Slate Denim
    accentColor: "#d8e2dc",
    foilType: "silver",
    foilMotif: "chakra",
    whyVital: "The most conceptual starter book for understanding *why* our Constitution is structured the way it is. Questions on constitutional morality and living constitution trace back here.",
    howToRead: [
      "Essential first book before opening Laxmikanth.",
      "Pay special attention to side margin boxes, constitutional debates, and case vignettes."
    ],
    highYieldChapters: [
      "Chapter 1: Constitution: Why and How?",
      "Chapter 2: Rights in the Indian Constitution",
      "Chapter 3: Election and Representation",
      "Chapter 4: Executive",
      "Chapter 5: Legislature",
      "Chapter 6: Judiciary",
      "Chapter 9: Constitution as a Living Document"
    ],
    revisionTimeBudget: "Complete read: 10-12 hours | Revision: 3 hours",
    difficultyLevel: "Foundational",
    isOpenAccess: true,
    openAccessLabel: "Direct e-NCERT Official Free PDF",
    directWebUrl: "https://ncert.nic.in/textbook.php?keps2=0-10",
    alternateUrl: "https://ncert.nic.in/textbook.php"
  },
  {
    id: "modern-history-spectrum",
    title: "A Brief History of Modern India",
    subtitle: "From the Advent of Europeans to Post-Independence Consolidation",
    author: "Rajiv Ahir, IPS",
    edition: "Spectrum Publications Revised",
    category: "history",
    categoryLabel: "History & Culture",
    gsPaper: "GS Paper 1 & Prelims",
    gsPaperTag: "GS 1",
    pageCount: 880,
    spineThickness: 0.21,
    height: 1.42,
    depth: 0.93,
    clothColor: "#6b2020", // Deep Crimson/Maroon
    accentColor: "#dfb15b",
    foilType: "gold",
    foilMotif: "feather",
    whyVital: "The definitive high-yield modern history handbook. The chapter-end summaries, chronological event tables, and governor-general reforms are unmatched for Prelims retention.",
    howToRead: [
      "Read from 1857 Revolt onwards with intense focus on socio-religious reform movements and tribal/peasant uprisings.",
      "Memorize the chronological tables at the back of each chapter before test series."
    ],
    highYieldChapters: [
      "Socio-Religious Reform Movements (19th & 20th Century)",
      "The Revolt of 1857: Causes, Leaders & Suppression",
      "National Movement Phase 1 (1885–1905) & Swadeshi",
      "Non-Cooperation Movement & Khilafat (1920–22)",
      "Civil Disobedience & Round Table Conferences (1930–34)",
      "Quit India Movement, INA & Post-War Upsurge (1942–47)",
      "Constitutional, Administrative and Judicial Developments under British"
    ],
    revisionTimeBudget: "1st read: 40 hours | 2nd revision: 15 hours | Summary recap: 6 hours",
    difficultyLevel: "Core Standard",
    isOpenAccess: false,
    openAccessLabel: "National Archives of India / Public Historical Records",
    directWebUrl: "https://nationalarchives.nic.in/",
    alternateUrl: "https://amritmahotsav.nic.in/"
  },
  {
    id: "india-struggle-independence-bipan",
    title: "India's Struggle for Independence",
    subtitle: "1857–1947 Analytical Perspective",
    author: "Bipan Chandra, Mridula Mukherjee et al.",
    edition: "Penguin Classic",
    category: "history",
    categoryLabel: "History & Culture",
    gsPaper: "GS Paper 1 (Mains) & Essay",
    gsPaperTag: "GS 1",
    pageCount: 600,
    spineThickness: 0.18,
    height: 1.44,
    depth: 0.94,
    clothColor: "#80471c", // Warm Terracotta Amber
    accentColor: "#f3d382",
    foilType: "gold",
    foilMotif: "emblem",
    whyVital: "Unmatched analytical storytelling that equips aspirants with nuanced perspectives on the ideological undercurrents of the Indian National Movement for Mains answers.",
    howToRead: [
      "Read like a novel to internalize the interplay of Moderate, Extremist, Gandhian, Socialist, and Revolutionary ideologies.",
      "Extract analytical keywords (hegemony vs counter-hegemony, mass mobilization techniques, communalism origins)."
    ],
    highYieldChapters: [
      "The Economic Drain Theory & Early Nationalist Critique",
      "The Strategy of the Indian National Movement (Gramscian perspective)",
      "Peasant Movements in 1920s and 1930s",
      "The Left in the National Movement",
      "Rise and Growth of Communalism"
    ],
    revisionTimeBudget: "Mains analytical read: 25 hours",
    difficultyLevel: "Advanced Reference",
    isOpenAccess: false,
    openAccessLabel: "Gandhi Heritage Portal Open Repository",
    directWebUrl: "https://www.gandhiheritageportal.org/",
    alternateUrl: "https://www.epw.in"
  },
  {
    id: "ancient-india-rs-sharma",
    title: "India's Ancient Past (Old NCERT)",
    subtitle: "Archaeological, Cultural & Institutional Origins",
    author: "Prof. R.S. Sharma",
    edition: "Oxford / Old NCERT Series",
    category: "history",
    categoryLabel: "History & Culture",
    gsPaper: "GS Paper 1 & Prelims",
    gsPaperTag: "GS 1",
    pageCount: 380,
    spineThickness: 0.15,
    height: 1.40,
    depth: 0.92,
    clothColor: "#7a5c3e", // Sandstone Ochre
    accentColor: "#ecd599",
    foilType: "copper",
    foilMotif: "chakra",
    whyVital: "The golden standard for Ancient Indian History. UPSC Prelims repeatedly sources terminology regarding land grants, administrative officers, and Harappan/Vedic terms from R.S. Sharma.",
    howToRead: [
      "Create a dedicated glossary of administrative, trade, and social terms (e.g., Sreni, Samaharta, Bali, Agrahara).",
      "Connect archaeological evidence to socio-economic transitions (Stone age -> Bronze age -> Iron age urbanisation)."
    ],
    highYieldChapters: [
      "Harappan Civilization: Town Planning, Craft, Trade & Religion",
      "Rig Vedic & Later Vedic Society: Economy, Rituals & Varna",
      "Jainism and Buddhism: Causes of Origin & Core Philosophy",
      "Mauryan Empire: Administration, Ashoka's Dhamma & Art",
      "Post-Mauryan Kingdoms: Satavahanas, Kushanas & Trade Routes",
      "Gupta Period: Agrarian Structure, Land Grants & Culture"
    ],
    revisionTimeBudget: "1st read: 18 hours | 2nd pass: 6 hours",
    difficultyLevel: "Core Standard",
    isOpenAccess: true,
    openAccessLabel: "Archaeological Survey of India Open Portals",
    directWebUrl: "https://asi.nic.in/",
    alternateUrl: "https://indianculture.gov.in"
  },
  {
    id: "medieval-india-satish-chandra",
    title: "History of Medieval India (Old NCERT)",
    subtitle: "From 8th to 18th Century: Sultanates, Vijayanagara & Mughals",
    author: "Prof. Satish Chandra",
    edition: "Orient Blackswan / Old NCERT",
    category: "history",
    categoryLabel: "History & Culture",
    gsPaper: "GS Paper 1 & Prelims",
    gsPaperTag: "GS 1",
    pageCount: 420,
    spineThickness: 0.16,
    height: 1.40,
    depth: 0.92,
    clothColor: "#423226", // Walnut Earth
    accentColor: "#e0be82",
    foilType: "copper",
    foilMotif: "temple",
    whyVital: "Clarifies complex medieval agrarian systems (Iqta, Mansabdari, Jagirdari), Bhakti-Sufi syncretism, and regional kingdom architecture (Cholas, Vijayanagara).",
    howToRead: [
      "Focus intensely on Vijayanagara administration & foreign travellers (Paes, Nuniz, Abdur Razzaq).",
      "Map Mughal revenue innovations (Zabt, Dahsala) and Bhakti-Sufi saint lineages."
    ],
    highYieldChapters: [
      "The Chola Empire: Local Self-Government & Maritime Expansion",
      "Delhi Sultanate: Market Reforms of Alauddin Khalji & Tughlaq Projects",
      "Vijayanagara and Bahmani Kingdoms: Nayankara System & Architecture",
      "The Bhakti and Sufi Movements: Philosophies, Saints & Impact",
      "Mughal Administration: Mansabdari System, Religious Policy of Akbar",
      "Maratha Rise under Shivaji: Ashtapradhan & Revenue System"
    ],
    revisionTimeBudget: "1st read: 20 hours | 2nd pass: 7 hours",
    difficultyLevel: "Core Standard",
    isOpenAccess: true,
    openAccessLabel: "Indian Culture National Portal Archive",
    directWebUrl: "https://indianculture.gov.in/",
    alternateUrl: "https://ignca.gov.in"
  },
  {
    id: "art-culture-nitin-singhania",
    title: "Indian Art and Culture",
    subtitle: "Visual Arts, Performing Arts, Architecture & UNESCO Heritage",
    author: "Nitin Singhania, IAS",
    edition: "5th Revised Edition",
    category: "culture",
    categoryLabel: "Art & Culture",
    gsPaper: "GS Paper 1 & Prelims",
    gsPaperTag: "GS 1",
    pageCount: 750,
    spineThickness: 0.20,
    height: 1.46,
    depth: 0.95,
    clothColor: "#3e1b3d", // Royal Plum
    accentColor: "#e6c35c",
    foilType: "gold",
    foilMotif: "temple",
    whyVital: "The most comprehensive single-volume compilation for Indian architecture, classical dances, music gharanas, painting schools, and UNESCO intangible heritage.",
    howToRead: [
      "Study with visual memory: Always cross-reference temple architectural diagrams (Nagara vs Dravida vs Vesara) with actual photographs.",
      "Make tabular summaries of classical dance hand gestures (Mudras), UNESCO intangible list, and major puppet traditions."
    ],
    highYieldChapters: [
      "Indian Architecture: Cave, Stupa, Temple & Indo-Islamic Architecture",
      "Indian Paintings: Murals, Miniature Schools (Mughal, Rajasthani, Pahari)",
      "Classical Dances of India & Folk Dance Traditions",
      "Indian Music: Hindustani vs Carnatic Systems, Musical Instruments",
      "Indian Literature, Vedic Texts & Classical Languages",
      "Schools of Indian Philosophy (Shad Darshana, Buddhism, Jainism)",
      "UNESCO World Heritage Sites in India"
    ],
    revisionTimeBudget: "1st read: 35 hours | 2nd pass: 14 hours | Image-based recap: 5 hours",
    difficultyLevel: "Core Standard",
    isOpenAccess: false,
    openAccessLabel: "CCRT India (Centre for Cultural Resources and Training)",
    directWebUrl: "http://ccrtindia.gov.in/",
    alternateUrl: "https://sangeetnatak.gov.in/"
  },
  {
    id: "ncert-fine-arts-class11",
    title: "An Introduction to Indian Art: Part 1",
    subtitle: "NCERT Class 11 Fine Arts Textbook",
    author: "NCERT Editorial Board",
    edition: "Official Latest NCERT",
    category: "ncert_core",
    categoryLabel: "NCERT Core Foundation",
    gsPaper: "GS Paper 1 & Prelims",
    gsPaperTag: "GS 1",
    pageCount: 160,
    spineThickness: 0.11,
    height: 1.38,
    depth: 0.92,
    clothColor: "#612228", // Vintage Crimson
    accentColor: "#f3e1bf",
    foilType: "silver",
    foilMotif: "feather",
    whyVital: "High Return-on-Investment! UPSC directly lifts multiple Prelims questions verbatim from this short, beautifully illustrated 150-page book.",
    howToRead: [
      "Read every single image caption and diagram note.",
      "Understand sculpture material differences (Gandhara grey schist vs Mathura red sandstone vs Amaravati white marble)."
    ],
    highYieldChapters: [
      "Prehistoric Rock Paintings (Bhimbetka)",
      "Arts of the Indus Valley (Bronze Dancing Girl, Priest King, Terracottas)",
      "Arts of the Mauryan Period (Yakshas, Ashokan Pillars, Barabar Caves)",
      "Post-Mauryan Trends: Gandhara, Mathura & Vengi Sculptures",
      "Later Mural Traditions: Ajanta, Ellora, Sittanavasal",
      "Temple Architecture and Sculpture (Khajuraho, Konark, Brihadisvara)"
    ],
    revisionTimeBudget: "Complete read: 6 hours | Rapid revision: 2 hours",
    difficultyLevel: "Foundational",
    isOpenAccess: true,
    openAccessLabel: "Direct e-NCERT Official Free PDF",
    directWebUrl: "https://ncert.nic.in/textbook.php?kefa1=0-8",
    alternateUrl: "https://ncert.nic.in/textbook.php"
  },
  {
    id: "gc-leong-geography",
    title: "Certificate Physical and Human Geography",
    subtitle: "Global Landforms, Weathering, Oceans & Climatic Zones",
    author: "Cheng Leong Goh (G.C. Leong)",
    edition: "Oxford University Press Classic",
    category: "geography",
    categoryLabel: "Geography & Environment",
    gsPaper: "GS Paper 1 & Prelims",
    gsPaperTag: "GS 1",
    pageCount: 440,
    spineThickness: 0.16,
    height: 1.42,
    depth: 0.93,
    clothColor: "#1d4732", // Deep Forest Pine
    accentColor: "#d4af37",
    foilType: "gold",
    foilMotif: "globe",
    whyVital: "Part 2 (Weather, Climate & World Climatic Types) is universally revered by UPSC toppers. The climate charts, rainfall regimes, and natural vegetation linkages are unmatched.",
    howToRead: [
      "Master Part 2 (Chapters 13–25): Build a master table of climate type -> latitude -> temperature/rainfall -> vegetation -> human activities.",
      "Draw cross-sectional diagrams for landforms in Part 1 (Karst, Glacial, Coastal, Desert)."
    ],
    highYieldChapters: [
      "The Earth's Crust & Volcanism, Earthquakes",
      "Weathering, Mass Movement and Groundwater (Karst)",
      "Landforms of Glaciation, Wind & Arid Cycles",
      "Climatic Zones: Equatorial, Monsoon, Savanna, Mediterranean",
      "Steppe (Temperate Continental), Taiga, Tundra & Laurentian Climates"
    ],
    revisionTimeBudget: "1st read: 22 hours | Climate Part 2 focus: 8 hours",
    difficultyLevel: "Core Standard",
    isOpenAccess: false,
    openAccessLabel: "IMD (India Meteorological Department) Weather Atlas",
    directWebUrl: "https://mausam.imd.gov.in/",
    alternateUrl: "https://bhuvan.nrsc.gov.in"
  },
  {
    id: "ncert-class11-physical-geog",
    title: "Fundamentals of Physical Geography",
    subtitle: "NCERT Class 11 Geography Core Textbook",
    author: "NCERT Editorial Board",
    edition: "Official Latest NCERT",
    category: "ncert_core",
    categoryLabel: "NCERT Core Foundation",
    gsPaper: "GS Paper 1 & Prelims",
    gsPaperTag: "GS 1",
    pageCount: 220,
    spineThickness: 0.13,
    height: 1.38,
    depth: 0.92,
    clothColor: "#22474f", // Deep Spruce
    accentColor: "#d9ebdf",
    foilType: "silver",
    foilMotif: "globe",
    whyVital: "The ultimate conceptual Bible for Geomorphology, Climatology, and Oceanography. UPSC Prelims frames conceptual physics-based geography questions directly from here.",
    howToRead: [
      "Understand the mechanics: Coriolis force, atmospheric circulation cells (Hadley, Ferrel, Polar), temperature inversions, and ocean currents.",
      "Draw and annotate every diagram in the book by hand."
    ],
    highYieldChapters: [
      "Chapter 2: Origin and Evolution of the Earth",
      "Chapter 3: Interior of the Earth (Earthquake Waves, Discontinuities)",
      "Chapter 4: Distribution of Oceans and Continents (Plate Tectonics)",
      "Chapter 6: Geomorphic Processes (Endogenic vs Exogenic)",
      "Chapter 9 & 10: Solar Radiation, Heat Budget & Atmospheric Circulation",
      "Chapter 11: Water in the Atmosphere (Humidity, Cloud Types, Rainfall)",
      "Chapter 14: Movements of Ocean Water (Waves, Tides, Currents)"
    ],
    revisionTimeBudget: "1st read: 14 hours | Revision: 4 hours",
    difficultyLevel: "Foundational",
    isOpenAccess: true,
    openAccessLabel: "Direct e-NCERT Official Free PDF",
    directWebUrl: "https://ncert.nic.in/textbook.php?kegy2=0-16",
    alternateUrl: "https://ncert.nic.in/textbook.php"
  },
  {
    id: "ncert-class11-india-geog",
    title: "India: Physical Environment",
    subtitle: "NCERT Class 11 Indian Geography",
    author: "NCERT Editorial Board",
    edition: "Official Latest NCERT",
    category: "ncert_core",
    categoryLabel: "NCERT Core Foundation",
    gsPaper: "GS Paper 1 & Prelims",
    gsPaperTag: "GS 1",
    pageCount: 180,
    spineThickness: 0.12,
    height: 1.38,
    depth: 0.92,
    clothColor: "#1d3e33", // Emerald Spruce
    accentColor: "#d4edda",
    foilType: "silver",
    foilMotif: "compass",
    whyVital: "Essential for Indian physiography, river drainage basins (tributaries, left/right banks), monsoon mechanism (Jet streams, El Niño/IOD), and Indian soil classifications.",
    howToRead: [
      "Study with an Atlas open beside you. Trace every river tributary from source to mouth.",
      "Memorize soil profiles and natural vegetation belts across Indian states."
    ],
    highYieldChapters: [
      "Chapter 1: India — Location and Frontiers",
      "Chapter 2: Structure and Physiography (Himalayas, Peninsular Plateau, Plains)",
      "Chapter 3: Drainage System (Himalayan vs Peninsular River Systems)",
      "Chapter 4: Climate (Mechanism of Indian Monsoon, Seasons, Rainfall)",
      "Chapter 5: Natural Vegetation & Forest Types of India",
      "Chapter 6: Soils of India (ICAR Classification, Soil Degradation)"
    ],
    revisionTimeBudget: "1st read: 12 hours | Map-based revision: 4 hours",
    difficultyLevel: "Foundational",
    isOpenAccess: true,
    openAccessLabel: "Direct e-NCERT Official Free PDF",
    directWebUrl: "https://ncert.nic.in/textbook.php?kegy1=0-7",
    alternateUrl: "https://ncert.nic.in/textbook.php"
  },
  {
    id: "environment-shankar-ias",
    title: "Environment & Ecology",
    subtitle: "Biodiversity, Climate Change, Treaties & National Legislation",
    author: "Shankar IAS / PMF IAS Reference",
    edition: "10th Revised Edition",
    category: "geography",
    categoryLabel: "Geography & Environment",
    gsPaper: "GS Paper 3 & Prelims",
    gsPaperTag: "GS 3",
    pageCount: 520,
    spineThickness: 0.18,
    height: 1.44,
    depth: 0.94,
    clothColor: "#1b382b", // Pine Moss
    accentColor: "#c2e088",
    foilType: "gold",
    foilMotif: "leaf",
    whyVital: "Environment accounts for 15–20% of all Prelims questions. Covers Wildlife Protection Act, Ramsar wetlands, IUCN threat status, national parks, and UNFCCC COP treaties.",
    howToRead: [
      "Create tables for protected areas: National Parks + Rivers flowing through + Key Endangered Species.",
      "Track recent amendments: Wildlife Protection (Amendment) Act 2022 and Forest (Conservation) Amendment Act 2023."
    ],
    highYieldChapters: [
      "Ecology & Ecosystem Functions (Food Webs, Ecological Pyramids, Succession)",
      "Aquatic Ecosystems: Mangroves, Coral Reefs, Wetland Rules",
      "Biodiversity: In-situ vs Ex-situ Conservation, Biodiversity Act 2002",
      "Pollution: Air, Water, Plastic Waste Rules, E-Waste Management",
      "Climate Change Conventions: UNFCCC, Paris Agreement, COP Decisions",
      "Environmental Institutions: CPCB, NGT, National Biodiversity Authority"
    ],
    revisionTimeBudget: "1st read: 30 hours | Species & protected areas revision: 10 hours",
    difficultyLevel: "Core Standard",
    isOpenAccess: false,
    openAccessLabel: "MoEFCC (Ministry of Environment, Forest & Climate Change)",
    directWebUrl: "https://moef.gov.in/",
    alternateUrl: "https://wii.gov.in/"
  },
  {
    id: "indian-economy-ramesh-singh",
    title: "Indian Economy",
    subtitle: "For Civil Services Examination",
    author: "Ramesh Singh",
    edition: "16th Revised Edition",
    category: "economy",
    categoryLabel: "Economy & Development",
    gsPaper: "GS Paper 3 & Prelims",
    gsPaperTag: "GS 3",
    pageCount: 840,
    spineThickness: 0.21,
    height: 1.45,
    depth: 0.95,
    clothColor: "#59331d", // Dark Copper Amber
    accentColor: "#f0ca65",
    foilType: "gold",
    foilMotif: "chakra",
    whyVital: "Comprehensive encyclopedia covering Indian economic planning history, banking reforms (IBC, NPA resolution, Basel norms), inflation indices (CPI vs WPI), and fiscal policy.",
    howToRead: [
      "Read in tandem with the latest Economic Survey and Union Budget.",
      "Prioritize conceptual chapters (Money & Banking, Inflation, External Sector, Agriculture) over historical data."
    ],
    highYieldChapters: [
      "National Income Accounting (GDP, GVA, Nominal vs Real, Deflator)",
      "Inflation and Business Cycles (CPI, WPI, Headline vs Core, MPC)",
      "Monetary Policy: RBI Tools (Repo, Reverse Repo, SDF, MSF, CRR, SLR)",
      "Fiscal Policy, FRBM Act, Capital vs Revenue Budgeting, Deficit Types",
      "External Sector: Balance of Payments, CAD, Forex Reserves, Currency Depreciation",
      "Indian Agriculture: MSP, PM-AASHA, PDS Reforms, Land Reforms",
      "International Economic Organisations: WTO, IMF, World Bank"
    ],
    revisionTimeBudget: "1st read: 45 hours | 2nd pass: 18 hours",
    difficultyLevel: "Core Standard",
    isOpenAccess: false,
    openAccessLabel: "Ministry of Finance Economic Survey Portal",
    directWebUrl: "https://www.indiabudget.gov.in/economicsurvey/",
    alternateUrl: "https://rbi.org.in"
  },
  {
    id: "ncert-class11-economic-dev",
    title: "Indian Economic Development",
    subtitle: "NCERT Class 11 Economics",
    author: "NCERT Editorial Board",
    edition: "Official Latest NCERT",
    category: "ncert_core",
    categoryLabel: "NCERT Core Foundation",
    gsPaper: "GS Paper 3 & Mains",
    gsPaperTag: "GS 3",
    pageCount: 210,
    spineThickness: 0.12,
    height: 1.38,
    depth: 0.92,
    clothColor: "#4f2b1d", // Warm Sienna
    accentColor: "#e6c387",
    foilType: "silver",
    foilMotif: "chakra",
    whyVital: "The finest narrative account of India's economic journey: from colonial exploitation to 1991 LPG reforms and contemporary challenges (poverty, human capital, rural development).",
    howToRead: [
      "Pay attention to post-independence economic policies and 1991 LPG transition triggers.",
      "Extract statistics and qualitative arguments for GS3 Mains essay and economy questions."
    ],
    highYieldChapters: [
      "Indian Economy on the Eve of Independence",
      "Indian Economy 1950–1990: Goals of Five-Year Plans & Industrial Policy",
      "Economic Reforms Since 1991: Liberalisation, Privatisation, Globalisation",
      "Human Capital Formation in India: Education & Health Paradigms",
      "Rural Development: Credit, Marketing & Organic Farming",
      "Employment: Growth, Informalisation and Other Issues",
      "Sustainable Economic Development & Environment Linkages"
    ],
    revisionTimeBudget: "Complete read: 12 hours | Summary recap: 3 hours",
    difficultyLevel: "Foundational",
    isOpenAccess: true,
    openAccessLabel: "Direct e-NCERT Official Free PDF",
    directWebUrl: "https://ncert.nic.in/textbook.php?keec1=0-10",
    alternateUrl: "https://ncert.nic.in/textbook.php"
  },
  {
    id: "ncert-class12-macroeconomics",
    title: "Introductory Macroeconomics",
    subtitle: "NCERT Class 12 Economics Textbook",
    author: "NCERT Editorial Board",
    edition: "Official Latest NCERT",
    category: "ncert_core",
    categoryLabel: "NCERT Core Foundation",
    gsPaper: "GS Paper 3 & Prelims",
    gsPaperTag: "GS 3",
    pageCount: 150,
    spineThickness: 0.11,
    height: 1.38,
    depth: 0.92,
    clothColor: "#3a2218", // Burnt Umber
    accentColor: "#d9b38c",
    foilType: "silver",
    foilMotif: "scales",
    whyVital: "Essential for crystal-clear mathematical/conceptual understanding of Money Multiplier, High-Powered Money, Balance of Payments identity, and Fiscal Multipliers.",
    howToRead: [
      "Focus on Chapter 3 (Money and Banking) and Chapter 6 (Open Economy Macroeconomics).",
      "Understand the mechanics of money creation and exchange rate determinations."
    ],
    highYieldChapters: [
      "Chapter 2: National Income Accounting (Value Added, Income, Expenditure Methods)",
      "Chapter 3: Money and Banking (Functions of Money, Commercial Bank Credit Creation, High Powered Money)",
      "Chapter 5: Government Budget and the Economy (Fiscal Policy, Deficits)",
      "Chapter 6: Open Economy Macroeconomics (Balance of Payments, Foreign Exchange Market)"
    ],
    revisionTimeBudget: "Complete read: 8 hours | Revision: 2.5 hours",
    difficultyLevel: "Foundational",
    isOpenAccess: true,
    openAccessLabel: "Direct e-NCERT Official Free PDF",
    directWebUrl: "https://ncert.nic.in/textbook.php?leec1=0-6",
    alternateUrl: "https://ncert.nic.in/textbook.php"
  },
  {
    id: "ethics-lexicon-chronicle",
    title: "Lexicon for Ethics, Integrity & Aptitude",
    subtitle: "GS Paper IV Vocabulary, Terms, Thinkers & Case Studies",
    author: "Chronicle Publications / Niraj Kumar",
    edition: "Latest Revised Edition",
    category: "ethics",
    categoryLabel: "Ethics & Integrity",
    gsPaper: "GS Paper 4",
    gsPaperTag: "GS 4",
    pageCount: 460,
    spineThickness: 0.16,
    height: 1.42,
    depth: 0.93,
    clothColor: "#1e2229", // Midnight Charcoal
    accentColor: "#d4af37",
    foilType: "silver",
    foilMotif: "scales",
    whyVital: "The definitive vocabulary builder for GS4 Ethics. Defines exact distinctions between Probity, Integrity, Honesty, Empathy, Sympathy, Compassion, and Fortitude.",
    howToRead: [
      "Memorize 2-line crisp standard definitions with 2 real-life administrative examples for every single syllabus keyword.",
      "Use the ARC 2nd Report recommendations (Ethics in Governance) summarized in this book."
    ],
    highYieldChapters: [
      "Ethics and Human Interface: Essence, Determinants & Consequences",
      "Human Values: Lessons from Lives of Great Leaders & Reformers",
      "Attitude: Content, Structure, Function, Moral & Political Attitudes",
      "Emotional Intelligence: Concepts, Utilities & Application in Administration",
      "Contributions of Moral Thinkers (Socrates, Plato, Aristotle, Kant, Bentham, Gandhi)",
      "Public/Civil Service Values: Probity, Impartiality, Non-Partisanship",
      "Probity in Governance: RTI, Citizens Charters, Code of Conduct"
    ],
    revisionTimeBudget: "1st read: 24 hours | Keyword & examples notebook: 8 hours",
    difficultyLevel: "Core Standard",
    isOpenAccess: false,
    openAccessLabel: "2nd ARC Reports Official Repository (DARPG)",
    directWebUrl: "https://darpg.gov.in/arc-reports",
    alternateUrl: "https://cag.gov.in"
  },
  {
    id: "ethics-subba-rao",
    title: "Ethics, Integrity and Aptitude",
    subtitle: "Theory and Applied Case Studies for Civil Services",
    author: "G. Subba Rao & P.N. Roy Chowdhury",
    edition: "Access Publishing / Standard Edition",
    category: "ethics",
    categoryLabel: "Ethics & Integrity",
    gsPaper: "GS Paper 4 & Case Studies",
    gsPaperTag: "GS 4",
    pageCount: 510,
    spineThickness: 0.17,
    height: 1.44,
    depth: 0.94,
    clothColor: "#29303d", // Dark Slate Blue
    accentColor: "#dfb15b",
    foilType: "gold",
    foilMotif: "shield",
    whyVital: "Written by ex-civil servants. Renowned for its realistic administrative case study framework (Stakeholder analysis, ethical dilemma identification, matrix of options, and pragmatic decision rationale).",
    howToRead: [
      "Practice solving the 100+ case studies at the end of the book using the 5-step structured answer template.",
      "Study the ethical dilemmas faced in real public administration (conflict of interest, political pressure vs public good)."
    ],
    highYieldChapters: [
      "Foundational Values for Civil Services (Integrity, Dedication, Objectivity)",
      "Ethical Concerns and Dilemmas in Government and Private Institutions",
      "Accountability and Ethical Governance",
      "Case Studies on Administrative Discretion & Law vs Conscience",
      "Case Studies on Crisis Management & Public Agitations"
    ],
    revisionTimeBudget: "Theory: 15 hours | Case studies practice: 20 hours",
    difficultyLevel: "Advanced Reference",
    isOpenAccess: false,
    openAccessLabel: "DoPT (Department of Personnel and Training) Conduct Rules",
    directWebUrl: "https://dopt.gov.in/",
    alternateUrl: "https://cic.gov.in"
  },
  {
    id: "challenge-strategy-sikri",
    title: "Challenge and Strategy",
    subtitle: "Rethinking India's Foreign Policy & Strategic Neighbourhood",
    author: "Rajiv Sikri, IFS (Former Special Secretary, MEA)",
    edition: "SAGE Publications / Standard Edition",
    category: "ir_security",
    categoryLabel: "International Relations",
    gsPaper: "GS Paper 2 & Prelims",
    gsPaperTag: "GS 2",
    pageCount: 340,
    spineThickness: 0.14,
    height: 1.40,
    depth: 0.92,
    clothColor: "#173642", // Regal Teal
    accentColor: "#d4af37",
    foilType: "gold",
    foilMotif: "globe",
    whyVital: "Provides a diplomat's insider perspective on India's bilateral relations with neighbours (Neighbourhood First), extended neighbourhood (Act East, Look West), and multilateral alignments (QUAD, BRICS, SCO).",
    howToRead: [
      "Focus on bilateral faultlines and economic connectivity corridors (Chabahar, INSTC, Kaladan Multi-Modal).",
      "Integrate strategic doctrine (strategic autonomy, multi-alignment) into GS2 IR answers."
    ],
    highYieldChapters: [
      "India's Immediate Neighbourhood: Pakistan, Bangladesh, Nepal, Sri Lanka",
      "The China Factor in India's Foreign Policy Strategy",
      "India and the Major Powers: USA, Russia, European Union",
      "Look East & Act East: ASEAN Dynamics & Indo-Pacific Architecture",
      "Energy Security & Maritime Strategy in the Indian Ocean"
    ],
    revisionTimeBudget: "Strategic read: 16 hours",
    difficultyLevel: "Core Standard",
    isOpenAccess: false,
    openAccessLabel: "Ministry of External Affairs (MEA) Official Briefs",
    directWebUrl: "https://www.mea.gov.in/",
    alternateUrl: "https://idsa.in/"
  }
];

export const CATEGORIES = [
  { id: "all", label: "All Complete Shelf (19)" },
  { id: "polity", label: "Polity & Governance" },
  { id: "history", label: "History & Heritage" },
  { id: "culture", label: "Art & Culture" },
  { id: "geography", label: "Geography & Environment" },
  { id: "economy", label: "Economy & Development" },
  { id: "ethics", label: "Ethics & Integrity" },
  { id: "ncert_core", label: "Core NCERTs (Open Access)" }
] as const;
