export type CourseVariant = {
  key: string;
  label: string;
  prerequisites: string[];
  syllabus: { subject: string; topics: string[] }[];
  note?: string;
};

export type CourseDetail = {
  slug: string;
  title: string;
  tag: string;
  desc: string;
duration: string;
  fee: string;
  mode: string[];
  image: string; // dummy seeded — replace via Admin → Courses
  prerequisites: string[];
  notificationDate: string; // e.g. "Expected Jan 2027"
  syllabus: { subject: string; topics: string[] }[];
  highlights: string[];
  eligibility: string;
  ageLimit: string;
  variants?: CourseVariant[];
};

export const courseDetails: CourseDetail[] = [
  {
    slug: "si-pc",
    title: "SI PC",
    tag: "Sub-Inspector + Police Constable",
    desc: "TS Police SI Sub-Inspector and Constable (PC) in one track. Written syllabus, daily testing and full physical ground training — pick your final target at the end of the course.",
    duration: "Short term: 6 Months • Long term: 1 Year",
    mode: ["Residential", "Offline", "Online"],
    fee: "₹35,000 (Residential) • ₹25,000 Offline • ₹15,000 Online",
    image: "/images/si-pc.png",
    eligibility: "SI — Graduation (any degree) from a recognised university. Constable (PC) — Intermediate (10+2) pass, any group.",
    ageLimit: "SI 21-25 years • Constable 18-22 years (relaxation as per notification)",
    prerequisites: [
      "SI track: 10+2+3 with 50%+ preferred, any stream",
      "PC track: 10+2 Intermediate with 45%+",
      "Physical fitness — 1600m baseline 7:30 min (boys), 800m for girls",
      "Telugu reading & Arithmetic basics",
      "Medical: Eye 6/6, no flat foot, height 167.6cm (men) / 152.5cm (women) as per category",
    ],
    notificationDate: "SI — Expected TSLPRB SI Notification, Jan 2027 (last: Aug 2022). PC — Expected Mar 2027 (last: Apr 2022).",
    syllabus: [
      { subject: "Quantitative Aptitude", topics: ["Number System", "Percentages", "Ratio & Proportion", "Profit & Loss", "Time & Work", "Time & Distance", "Mensuration", "Algebra", "Data Interpretation"] },
      { subject: "Reasoning & Intelligence", topics: ["Coding-Decoding", "Analogy", "Syllogism", "Blood Relations", "Direction Sense", "Seating Arrangement", "Non-Verbal Reasoning", "Logical Venn"] },
      { subject: "General Knowledge", topics: ["Indian History & Culture", "Telangana History & Movement", "Indian Polity & Constitution", "Indian Economy & RBI", "Geography (India & Telangana)", "Science & Technology", "Current Affairs (daily)"] },
      { subject: "English & Language", topics: ["Comprehension", "Grammar (Tenses, Voice)", "Vocabulary", "Precis & Essay"] },
      { subject: "Physical Events", topics: ["1600m Run (7:15 qual.)", "Long Jump (3.80m+ / 9ft)", "High Jump (1.20m)", "100m / 200m / 400m sprints", "Shot Put", "Pull-ups & rope climbing"] },
    ],
    highlights: ["One batch, two eligible targets — SI and Constable syllabus taught together", "Daily 4am study + Evening test + Explanation", "Weekly Grand + Monthly Physical Assessment", "Director-led ground training across 3 levels"],
    variants: [
      {
        key: "si",
        label: "SI Details",
        prerequisites: [
          "Educational qualification: Bachelor's degree from a university recognised by the UGC. SC/ST candidates: Intermediate pass and studied a 3-year degree course.",
          "Degrees through open universities / distance education must be recognised by the UGC / AICTE / Distance Education Council.",
          "Age: SCT SI (Civil / AR / SAR CPL / TSSP) and Assistant Matron 21–25 years; Station Fire Officer 18–30 years; Deputy Jailor 21–30 years.",
          "Age relaxation: BC / SC / ST up to 5 years; Telangana State Government employees up to 5 years of service; ex-servicemen 3 years plus service; retrenched census employees up to 3 years.",
          "Medical: 6/6 vision in both eyes with full field of vision. Colour blindness, squint, flat foot, knock knees, pigeon chest, varicose veins, hammer toes, decayed teeth, stammering and hard of hearing are disqualifications.",
          "Physical measurements — men: height 167.6 cm, chest 86.3 cm with 5 cm expansion (ST / agency-area candidates: height 160 cm, chest 80 cm with 3 cm expansion).",
          "Physical measurements — women: height 152.5 cm (agency-area ST: 150 cm).",
          "PET — men: qualify any 3 of 5 events — 100 m (15 s), long jump (3.80 m), shot put 7.26 kg (5.60 m), high jump (1.20 m), 800 m (170 s). 800 m run is compulsory.",
          "PET — women: 100 m (20 s), long jump (2.50 m), shot put 4 kg (3.75 m).",
          "Selection: Preliminary Written Test → Physical Measurements Test → Physical Efficiency Test → final written examination → document verification.",
        ],
        syllabus: [
          { subject: "Arithmetic and Test of Reasoning / Mental Ability", topics: ["Preliminary Written Test — 100 questions (objective)"] },
          { subject: "General Studies", topics: ["Preliminary Written Test — 100 questions (objective)"] },
        ],
      },
      {
        key: "pc",
        label: "PC Details",
        prerequisites: [
          "Educational qualification: Intermediate (10+2) pass from a recognised board. SC/ST candidates: SSC pass with Intermediate study (both years).",
          "Age: SCT PC (Civil / AR / SAR CPL / TSSP) and Constable in Special Police Force 18–22 years; Firemen and Warders (male & female) 18–30 years.",
          "Age relaxation: BC / SC / ST up to 5 years; Telangana State Government employees up to 5 years; ex-servicemen 3 years plus service; NCC whole-time instructors 3 years (minimum 6 months service); retrenched census employees up to 3 years.",
          "Physical measurements — men: height 167.6 cm, chest 86.3 cm with 5 cm expansion (agency-area ST: height 160 cm, chest 80 cm with 3 cm expansion).",
          "Physical measurements — women: height 152.5 cm (agency-area ST: 150 cm).",
          "PET — men: qualify any 3 of 5 events — 100 m (15 s), long jump (3.80 m), shot put 7.26 kg (5.60 m), high jump (1.20 m), 800 m (170 s). 800 m run is compulsory.",
          "PET — women: 100 m (20 s), long jump (2.50 m), shot put 4 kg (3.75 m).",
          "Weightage: 3 marks for candidates holding an LMV (transport with badge) or HMV licence continuously for 2+ years (AR / SAR CPL / TSSP / SPF posts).",
          "Selection: Preliminary Written Test (200 marks) → Physical Measurements Test → Physical Efficiency Test → Final Written Examination → document verification.",
        ],
        syllabus: [
          { subject: "Arithmetic and Test of Reasoning / Mental Ability", topics: ["Preliminary Written Test — 100 questions (objective)"] },
          { subject: "General Studies", topics: ["Preliminary Written Test — 100 questions (objective)"] },
        ],
      },
    ],
  },
    {
    slug: "groups",
    title: "Group 1 • 2 • 3 • 4",
    tag: "State Services",
    desc: "TSPSC Groups — Prelims + Mains. Updated content, current affairs focus, answer writing.",
    duration: "Short term: 6 Months • Long term: 1 Year",
    mode: ["Offline", "Online"],
    fee: "₹32,000 (Groups 1/2) • ₹22,000 (Groups 3/4)",
    image: "/images/groups.png",
    eligibility: "Graduation for Gr 1/2; Intermediate for Gr 4",
    ageLimit: "18 – 44 years (TSPSC general)",
    prerequisites: [
      "Graduation for Gr 1/2, 10+2 for Gr 4",
      "Telugu writing practice, Essay & Precis",
      "Current affairs daily reading habit",
      "Answer writing — 150 words in 8 min",
    ],
    notificationDate: "Expected: TSPSC Groups — Jun 2027 (Notification cycle annual)",
    syllabus: [
      { subject: "Prelims — Paper 1", topics: ["General Science", "Current Affairs (National & Telangana)", "World & Indian Geography", "History & Culture", "Polity & Governance", "Economy", "Mental Ability (Reasoning, Data Interpretation)"] },
      { subject: "Mains — Papers", topics: ["Paper I: General Essay", "Paper II: History, Culture, Geography", "Paper III: Indian Society, Constitution, Governance", "Paper IV: Economy & Development", "Paper V: Science, Tech & Data Interpretation", "Paper VI: Telangana Movement & State Formation"] },
      { subject: "Interview", topics: ["Personality Test", "Telangana Issues", "Bio-data based questions"] },
    ],
    highlights: ["Grand tests & Paper discussions", "Daily Current Affairs + Monthly Magazine", "Interview guidance by ex-officers"],
    variants: [
      {
        key: "group1",
        label: "Group 1",
        prerequisites: [
          "Educational qualification: Bachelor's degree from a recognised university.",
          "Age: DSP / Deputy Superintendent of Jails 21–30 years; Divisional Fire Officer 21–28 years; Assistant Prohibition & Excise Superintendent 18–28 years; all other posts 18–44 years.",
          "Age relaxation: OBC 3 years, SC/ST 5 years, PWD 10 years.",
          "Selection: Preliminary Examination → Mains Examination → Personal Interview → Document Verification.",
        ],
        syllabus: [
          { subject: "Preliminary Examination", topics: ["General Studies and Mental Ability", "150 questions • 150 marks • 2½ hours"] },
          { subject: "Mains — General English", topics: [] },
          { subject: "Mains — Paper I: General Essay", topics: [] },
          { subject: "Mains — Paper II: History, Culture and Geography", topics: [] },
          { subject: "Mains — Paper III: Indian Society, Constitution and Governance", topics: [] },
          { subject: "Mains — Paper IV: Economy and Development", topics: [] },
          { subject: "Mains — Paper V: Science and Technology and Data Interpretation", topics: [] },
          { subject: "Mains — Paper VI: Telangana Movement and State Formation", topics: [] },
        ],
      },
      {
        key: "group2",
        label: "Group 2",
        prerequisites: [
          "Educational qualification: Graduation from a recognised university with 50% aggregate (UGC-recognised).",
          "Age: 18–44 years (Sub-Registrar 20–44 years; Excise Duty Officer 18–28 years).",
          "Age relaxation: SC/ST 5 years, PH 10 years, Telangana employees 5 years on regular service.",
          "Exam: Stage I — 4 papers, 600 marks (150 each), 2½ hours, objective, English/Telugu/Urdu; Stage II — Interview for 75 marks.",
        ],
        syllabus: [
          { subject: "Paper I — General Knowledge", topics: ["Current Affairs — Regional, National and International", "International Relations and Events", "General Science — Achievements in Science and Technology", "World Geography, Indian Geography and Telangana State Geography", "Environmental Issues — Disaster Management (Prevention and Strategies)", "India — History and Cultural Heritage", "Telangana State — Heritage, Society, Culture, Arts, Literature and Policies", "Social Inclusion, Rights Issues and Inclusive Policies", "Logical Reasoning — Analytical and Data Interpretation", "English — Class 10 (Basic)"] },
          { subject: "Paper II — History, Polity and Society", topics: ["Socio-Cultural History (India and Telangana State)", "Overview of the Constitution and policies of India", "Social Structure, Issues and Public Policies"] },
          { subject: "Paper III — Economy and Development", topics: ["Indian Economy — Issues and Challenges", "Telangana State — Economy and Development", "Issues of Development and Change"] },
          { subject: "Paper IV — Telangana Movement and State Formation", topics: ["The Idea of Telangana (1948–1970)", "Mobilisation Phase (1971–1990)", "Towards Formation of Telangana State (1991–2014)"] },
        ],
      },
      {
        key: "group3",
        label: "Group 3",
        prerequisites: [
          "Educational qualification: Intermediate or any degree from a recognised board/institute.",
          "Age: 18–36 years.",
          "Age relaxation: SC/ST/OBC 5 years; State Government employees 5 years; PH 10 years; NCC candidates/instructors 3 years.",
          "Selection: Preliminary Examination → Mains Examination → Personal Interview.",
        ],
        syllabus: [
          { subject: "Paper I — General Studies and General Abilities", topics: [] },
          { subject: "Paper II — History, Polity and Society", topics: ["Socio-Cultural History of Telangana and Formation of Telangana State", "Overview of the Indian Constitution and Politics", "Social Structure, Issues and Public Policies"] },
          { subject: "Paper III — Economy and Development", topics: ["Issues and Challenges of Indian Economy", "Economy and Development of Telangana", "Issues of Development and Changes"] },
        ],
      },
      {
        key: "group4",
        label: "Group 4",
        prerequisites: [],
        syllabus: [],
        note: "Details for Group 4 will be added once the official notification is published.",
      },
    ],
  },
  {
    slug: "ssc-gd",
    title: "SSC GD",
    tag: "Central Armed Forces",
    desc: "SSC GD Constable — CAPFs + Assam Rifles. Written + PST/PET + Medical.",
    duration: "Short term: 6 Months • Long term: 1 Year",
    mode: ["Offline", "Online"],
    fee: "₹18,000 Offline • ₹12,000 Online",
    image: "/images/ssc-gd.png",
    eligibility: "10th Pass (SSC)",
    ageLimit: "18 – 23 years",
    prerequisites: [
      "SSC (10th class) pass from a recognised board.",
      "Age: 18–23 years. Relaxation: SC/ST 5 years, OBC 3 years, Ex-servicemen 3 years after deducting military service.",
      "Indian citizenship; domicile / PRC of the State applied for.",
      "PET — men: 5 km in 24 minutes (Ladakh region: 1.6 km in 6½ minutes); women: 1.6 km in 8½ minutes (Ladakh: 800 m in 4 minutes).",
      "PST — height: men 170 cm, women 157 cm; chest (men): 80 cm unexpanded with 5 cm expansion.",
      "Selection: Computer Based Examination → PET / PST → Detailed Medical Examination → Document Verification.",
    ],
    notificationDate: "Expected: SSC GD — Sep 2026 (Released annually Nov)",
    syllabus: [
      { subject: "General Intelligence and Reasoning", topics: ["Analogies", "Similarities and differences", "Spatial visualisation and orientation", "Visual memory and discrimination", "Observation and relationship concepts", "Arithmetical reasoning and figural classification", "Arithmetic number series and non-verbal series", "Coding and decoding"] },
      { subject: "General Knowledge and General Awareness", topics: ["Current events", "Everyday observations and scientific aspects", "India and neighbouring countries", "Sports", "History", "Culture", "Geography", "Economic scene", "General polity and Indian Constitution", "Scientific research"] },
      { subject: "Elementary Mathematics", topics: ["Number systems", "Whole numbers, decimals and fractions", "Fundamental arithmetical operations", "Percentages", "Ratio and proportion", "Averages", "Interest", "Profit and loss", "Discount", "Mensuration", "Time and distance", "Time and work"] },
      { subject: "English / Hindi", topics: ["Basic comprehension of English or Hindi"] },
    ],
    highlights: ["Hindi/English support", "Full mocks + Physical at L1-L3", "Medical tips + Document verification guidance"],
  },
  {
    slug: "army",
    title: "Army / Navy / Airforce",
    tag: "Defence Entry",
    desc: "Agniveer, GD, Tradesman, Navy MR/SSR, Airforce X/Y. Written, medical, physical guidance.",
    duration: "Short term: 6 Months • Long term: 1 Year",
    mode: ["Residential", "Offline"],
    fee: "₹25,000 Residential • ₹18,000 Offline",
    image: "/images/army.png",
    eligibility: "10th/10+2 as per post (Army GD: 10th 45%, Navy SSR: 10+2 PCM 50%)",
    ageLimit: "17.5 – 21 years (Army GD), 17-20 (Navy/Airforce)",
    prerequisites: [
      "Age: Soldier GD 17½–21 years; Soldier Technical / Nursing Assistant / Clerk / Store Keeper 17½–23 years.",
      "Education: Soldier GD — 10th pass (33% in each subject); Soldier Technical — 10+2 Science (PCM/Biology) with 50% aggregate and 40% in each subject; Clerk / SKT (All Arms) — 10+2 any stream with 60% aggregate, 50% in English and Maths/Accounts.",
      "Physical: height 166 cm (GD) / 165 cm (Technical / Nursing) / 162 cm (Clerk); chest 76–77 cm with 5 cm expansion; weight proportionate to height and age.",
      "PFT: 1.6 km run (Group I ≤ 5:30, Group II ≤ 5:45), pull-ups (6 to qualify, 10 for full marks), 9 ft ditch, zig-zag balance.",
      "Medical standards at the rally; medically fit candidates appear for the Common Entrance Examination (CEE).",
      "Documents: admit card, 20 passport photos, education certificates, domicile, caste, character, unmarried (under 21), NCC / Aadhaar / PAN and other certificates as per notification.",
    ],
    notificationDate: "Agniveer: Apr & Oct every year • Navy: May/Nov • Airforce: Jan/Jul",
    syllabus: [
      { subject: "General Knowledge", topics: ["History", "Geography", "Polity", "Current Affairs (Defence)"] },
      { subject: "General Science", topics: ["Physics (Mechanics, Optics)", "Chemistry", "Biology"] },
      { subject: "Maths (Agniveer GD)", topics: ["Algebra", "Geometry", "Mensuration", "Trigonometry"] },
      { subject: "Physical + Medical", topics: ["1600m (7:15→6:00)", "Pull-ups, Dips, Rope", "Medical screening tips", "Document prep"] },
    ],
    highlights: ["Ground practice 3 levels daily", "3000+ Defence placements", "Daily running + Strength + Events"],
  },
  {
    slug: "online",
    title: "Online Coaching",
    tag: "Live + Recorded",
    desc: "Same offline faculty, unlimited rewatch, offline download. Since 2018 on ClassPlus.",
    duration: "Short term: 6 Months • Long term: 1 Year",
    mode: ["Online"],
    fee: "60% of Offline — e.g., SI Online ₹18,000",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=800&auto=format&fit=crop",
    eligibility: "Same as chosen course (10th/Intermediate/Graduation)",
    ageLimit: "Same as course",
    prerequisites: [
      "Smartphone + 2GB data/day + Earphones",
      "ClassPlus App: co.classplus.ayaan",
      "Pro Fitness App for physical: com.user.ayaanprofitness",
      "Discipline: Attend live 6am/7pm, rewatch same day",
    ],
    notificationDate: "Batches start 1st & 15th every month — immediate enrollment",
    syllabus: [
      { subject: "Live Classes", topics: ["Same offline faculty live", "Unlimited forward/reverse rewatch", "Offline download (7 days)", "PDF notes & DPPs"] },
      { subject: "Tests", topics: ["Daily Quiz (₹20-30 via Razorpay)", "Weekly Grand, Monthly Mock", "Instant explanation + Rank"] },
      { subject: "Doubts & Support", topics: ["In-app doubts chat", "Weekly Zoom doubt session with faculty", "Telegram current affairs"] },
    ],
    highlights: ["Since 2018 — 50K+ app downloads", "Forward/reverse unlimited", "Offline + Online switch allowed (pay difference)"],
  },
  ];
