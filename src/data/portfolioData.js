/**
 * SINGLE SOURCE OF TRUTH — PORTFOLIO DATA FILE
 * All personal details, series episodes, hero windows, skills, projects, and contact info.
 */

export const PROFILE = {
  name: 'ANKIT KUMAR',
  displayName: 'Ankit Kumar',
  role: 'Full-Stack Developer & Founder, IIT Roorkee',
  tagline: 'Engineering resilient digital systems, 50K+ concurrency platforms, and cinematic web worlds.',
  photo: 'assets/ankit_portrait_cutout.png',
  seriesTag: 'SEASON 02 • ORIGINAL SERIES',
  location: 'IIT Roorkee • B.Tech Electrical Engineering',
  aboutStatements: [
    'Electrical Engineering undergraduate at IIT Roorkee (JEE Advanced 2024 — AIR 4846) building scalable systems from first principles.',
    'Founder & CTO of Campus Point and Senior Web Ops Executive at Cognizance, sustaining 50,000+ concurrent festival users with zero downtime.',
    '1st Position Grand Winner at National Socithon 2026 (IITR NSS × ElevenLabs) and Wellness Secretary serving 484 hostel residents.'
  ]
};

export const EPISODE_NAV = [
  { id: 'hero', ep: '01', label: 'Home' },
  { id: 'about', ep: '02', label: 'About' },
  { id: 'skills', ep: '03', label: 'Skills' },
  { id: 'projects', ep: '04', label: 'Projects' },
  { id: 'contact', ep: '05', label: 'Finale' }
];

export const HERO_WINDOWS = [
  {
    id: 'about',
    index: '01',
    title: 'ABOUT',
    kicker: 'EPISODE 02 • ORIGIN',
    headline: 'IIT Roorkee × Systems Builder',
    summary:
      'B.Tech Electrical Engineering student, JEE Advanced AIR 4846, and Ravindra Bhawan Wellness Secretary leading tech and welfare.',
    target: 'about'
  },
  {
    id: 'skills',
    index: '02',
    title: 'SKILLS',
    kicker: 'EPISODE 03 • ARSENAL',
    headline: 'React • Three.js • Node • C++',
    summary:
      'Full-stack architecture across JavaScript ES6+, Express.js, REST APIs, C++ DSA, and interactive WebGL worlds.',
    target: 'skills'
  },
  {
    id: 'projects',
    index: '03',
    title: 'PROJECTS',
    kicker: 'EPISODE 04 • FOUR DOORS',
    headline: 'Campus Point • Socithon #1',
    summary:
      'Production platforms serving thousands of JEE aspirants, 50,000+ Cognizance visitors, and AI voice e-waste logistics.',
    target: 'projects'
  },
  {
    id: 'contact',
    index: '04',
    title: 'CONTACT',
    kicker: 'EPISODE 05 • FINALE',
    headline: "Let's Build Together",
    summary:
      'Available for software engineering internships, full-stack architecture, and impactful product collaborations.',
    target: 'contact'
  }
];

export const SKILLS_TILES = [
  {
    name: 'React & Three.js',
    category: 'Frontend & 3D',
    desc: 'Interactive component systems, React Three Fiber scenes, GLSL shaders, and GSAP choreography.'
  },
  {
    name: 'Node.js & Express',
    category: 'Backend Systems',
    desc: 'High-concurrency APIs, caching layers, webhooks, and resilient servers built for 50,000+ users.'
  },
  {
    name: 'JavaScript (ES6+)',
    category: 'Core Language',
    desc: 'Asynchronous runtimes, event-driven architecture, modular state, and DOM precision.'
  },
  {
    name: 'C++ & DSA',
    category: 'Algorithms',
    desc: 'Object-oriented design, graph theory, dynamic programming, and memory-efficient problem solving.'
  },
  {
    name: 'REST APIs & Auth',
    category: 'Architecture',
    desc: 'Contract-first endpoints, JWT authentication, rate limiting, and Postman API validation.'
  },
  {
    name: 'Python & AI',
    category: 'Automation',
    desc: 'Data pipelines, ElevenLabs conversational voice integrations, and rapid scripting workflows.'
  }
];

export const PROJECTS_DOORS = [
  {
    key: 'ewaste',
    doorNumber: '01',
    title: 'Socithon — Eco-Loop E-Waste',
    badge: '1st Place National Winner',
    description:
      'Circular economy digital platform integrating ElevenLabs multilingual voice AI, municipal reverse logistics routing, and tokenized carbon-offset green credits.',
    tools: ['Node.js', 'Express.js', 'ElevenLabs API', 'REST APIs'],
    image: 'assets/cinematic_hero_concept.jpg',
    liveUrl: 'https://ankit-yadav-8.github.io/Portfolio/#projects',
    githubUrl: 'https://github.com/Ankit-yadav-8',
    highlights: [
      '1st Position Grand Winner at National Socithon 2026 (IITR NSS × ElevenLabs × OSEN × Craftora).',
      'Voice-guided electronic scrap hazard classification and verified recycler dispatch.',
      'Automated green credit ledger tracking verified recycled weight.'
    ]
  },
  {
    key: 'campuspoint',
    doorNumber: '02',
    title: 'Campus Point — JEE Intelligence',
    badge: 'Founder & CTO',
    description:
      'Higher-education discovery and admission engine serving engineering aspirants with algorithmic JEE rank prediction, 5+ years of JoSAA/CSAB cutoffs, and live alerts.',
    tools: ['Node.js', 'MongoDB', 'Express.js', 'React'],
    image: 'assets/room_concept.jpg',
    liveUrl: 'https://ankit-yadav-8.github.io/Portfolio/#projects',
    githubUrl: 'https://github.com/Ankit-yadav-8',
    highlights: [
      'Indexed 100+ IITs, NITs, and IIITs with category and home-state quota filters.',
      'Interactive JoSAA & CSAB choice-filling decision simulator.',
      'Real-time push & SMS admission deadline notification pipeline.'
    ]
  },
  {
    key: 'cognizance',
    doorNumber: '03',
    title: 'Cognizance — 50K Festival Web Ops',
    badge: '50,000+ Concurrent Users',
    description:
      "Mission-critical web operations and registration architecture for Asia's 2nd largest technical festival at IIT Roorkee with 0.00% downtime.",
    tools: ['High Concurrency', 'Node.js', 'Caching', 'Payment Routing'],
    image: 'assets/cinematic_hero_clean_bg.jpg',
    liveUrl: 'https://ankit-yadav-8.github.io/Portfolio/#projects',
    githubUrl: 'https://github.com/Ankit-yadav-8',
    highlights: [
      'Handled 50,000+ active festival visitors and 5,000+ national participant logistics.',
      'Sub-second cached event rosters, workshop enrollment gateways, and payment webhooks.',
      'Awarded Best Core Executive / Certificate of Excellence at Cognizance.'
    ]
  },
  {
    key: 'thinkindia',
    doorNumber: '04',
    title: 'Think India — Dynamic Portal',
    badge: 'Web Development Manager',
    description:
      'Official web ecosystem for Think India Club, IIT Roorkee featuring a custom CMS, live campus event schedules, RSVPs, and executive directories.',
    tools: ['Node.js', 'Express.js', 'CMS Architecture', 'Responsive UI'],
    image: 'assets/room_clean.jpg',
    liveUrl: 'https://ankit-yadav-8.github.io/Portfolio/#projects',
    githubUrl: 'https://github.com/Ankit-yadav-8',
    highlights: [
      'Headless publishing workflow enabling instant updates for symposiums and directories.',
      'Single-click IIT Roorkee student verification and high-conversion RSVP flow.',
      'Received Faculty Advisor Citation for Outstanding Developer & Technical Leadership.'
    ]
  }
];

export const CONTACT_INFO = {
  headline: "LET'S BUILD",
  subline: 'Open to software engineering roles, architectural consulting, and ambitious builds.',
  email: 'ankityadav08022008@gmail.com',
  phone: '+91 8118826194',
  linkedin: 'https://www.linkedin.com/in/ankit-kumar-iitr/',
  github: 'https://github.com/Ankit-yadav-8'
};
