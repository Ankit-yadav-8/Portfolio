/**
 * Complete Portfolio Registry for Ankit Kumar
 * Covers Opening, 4 Burn-Paper Hero Windows, Accolades, 6 Closed-Book Projects,
 * Experience Timeline, 3D Tilting Skills, About & Education, and Contact Details.
 */

export const PROFILE = {
  name: 'ANKIT KUMAR',
  displayName: 'Ankit Kumar',
  role: 'Full-Stack Developer | AI-Driven Analytics | Founder & CEO',
  tagline:
    'Full-stack engineer & founder shipping MERN web platforms serving 1,00,000+ users, REST APIs, real-time analytics dashboards & applied computer vision.',
  photo: 'assets/ankit_portrait_cutout.png',
  seriesTag: 'SEASON 02 • ORIGINAL SERIES',
  location: 'Indian Institute of Technology (IIT) Roorkee • B.Tech EE'
};

export const NAV_SECTIONS = [
  { id: 'hero', label: 'Home', tag: 'Premiere (4 Windows)' },
  { id: 'achievements', label: 'Accolades', tag: 'Socithon #1 & JEE AIR 4846' },
  { id: 'projects', label: 'Projects', tag: '6 Hardcover Volumes' },
  { id: 'experience', label: 'Experience', tag: 'Production Credits' },
  { id: 'skills', label: 'Skills', tag: 'Technical Arsenal' },
  { id: 'about', label: 'About', tag: 'Origin Story & IITR' },
  { id: 'resume', label: 'Resume', tag: 'Curriculum Vitae & PDF' },
  { id: 'terminal-section', label: 'Console', tag: 'Director Terminal' },
  { id: 'contact', label: 'Contact', tag: "Let's Talk" }
];

export const HERO_WINDOWS = [
  {
    id: 0,
    tabIndex: '01',
    tabName: 'Pilot • Ankit',
    episodeKicker: 'EPISODE 00 • FULL-STACK & AI DEVELOPER',
    title: 'Ankit Kumar',
    subtitle: 'Indian Institute of Technology (IIT) Roorkee',
    roleLine: 'Full-Stack Developer | AI-Driven Analytics | Founder & CEO, Campus Point',
    description:
      'Full-stack engineer & founder shipping production MERN web platforms serving 1,00,000+ users, REST APIs, real-time analytics dashboards, and applied AI / computer-vision systems. 1st Place, SOCIOTHON 2026 (200+ teams).'
  },
  {
    id: 1,
    tabIndex: '02',
    tabName: 'Campus Point',
    episodeKicker: 'EPISODE 01 • FOUNDER & CTO SPOTLIGHT',
    titlePrefix: 'Campus Point ',
    titleHighlight: '— Your Complete JEE Ecosystem',
    description:
      "An integrated JEE preparation ecosystem uniting 1-on-1 IITian mentorship, India's best structured JEE Main & Advanced test portal, real-time analytics, intelligent college prediction, and JoSAA counselling — ranked #1 on Google with 500+ students & 100+ mentors.",
    metrics: [
      { value: '100+ Mentors', label: '500+ Students' },
      { value: '#1 Google', label: '200K+ Impressions' },
      { value: 'Rs. 2,00,000+', label: 'Organic Revenue' }
    ],
    previewHeader: 'CAMPUSPOINT.IN • ECOSYSTEM',
    previewYear: 'SEP 2026 — PRESENT',
    previewTitle: 'From Preparation to Admission, All in One Place',
    previewBullets: [
      '1-on-1 IITian Mentorship & centralized backlog/progress tracking',
      "India's Best Structured JEE Test Portal & real-time performance analytics",
      'Intelligent IIT/NIT/IIIT College Prediction & MERN + JWT Architecture'
    ],
    previewStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT Auth', 'SEO'],
    projectKey: 'campuspoint',
    ctaLabel: '▶ Open Book Volume 02',
    secondaryHref: '#projects',
    secondaryLabel: 'All Volumes'
  },
  {
    id: 2,
    tabIndex: '03',
    tabName: 'EcoLoop #1',
    episodeKicker: 'EPISODE 02 • 1ST PLACE SOCIOTHON 2026 (200+ TEAMS)',
    titlePrefix: 'EcoLoop (LoopIIT) ',
    titleHighlight: '1st Position',
    description:
      'Secured 1st Place among 200+ teams at SOCIOTHON 2026 (NSS, IIT Roorkee) with a 4-role circular waste recovery ecosystem (Volunteer → Collector → Admin → Recycler), WebRTC + Canvas Computer Vision & EPR compliance.',
    metrics: [
      { value: '#1 / 200+', label: 'SOCIOTHON 2026' },
      { value: '4-Role Loop', label: 'MERN Ecosystem' },
      { value: 'WebRTC CV', label: 'Live Waste Vision' }
    ],
    previewHeader: 'THE CIRCULAR JOURNEY • NSS IITR',
    previewYear: 'OCTOBER 2026',
    previewTitle: 'From Waste to a Better Planet',
    previewBullets: [
      '4 Modules: Volunteer Handover → Collector → Admin → Recycling Co.',
      'Client-side Computer Vision (WebRTC + HTML5 Canvas) feature extraction',
      'B2B recycling material trading workflows & EPR compliance'
    ],
    previewStack: ['React.js', 'Node.js', 'MongoDB', 'WebRTC', 'Canvas CV'],
    projectKey: 'ewaste',
    ctaLabel: '▶ Open Book Volume 01',
    secondaryHref: '#achievements',
    secondaryLabel: 'View Accolades'
  },
  {
    id: 3,
    tabIndex: '04',
    tabName: '1L+ & AIR 4846',
    episodeKicker: 'EPISODE 03 • HIGH-SCALE SYSTEMS & IITR IMPACT',
    titlePrefix: '1,00,000+ Users ',
    titleHighlight: 'Zero Downtime',
    description:
      'Engineered Cognizance IIT Roorkee web platform for 1,00,000+ users using stateless JWT & load balancing, built Hostel Wellness & Appetizer systems, and earned JEE Advanced AIR 4846.',
    metrics: [
      { value: '1,00,000+', label: 'Cognizance Traffic' },
      { value: 'AIR 4846', label: 'JEE Adv 2024' },
      { value: '484 Residents', label: 'Wellness Portal' }
    ],
    previewHeader: 'PRODUCTION SCALABILITY',
    previewYear: 'IIT ROORKEE',
    previewTitle: 'Cognizance • 24KMedia • Appetizer',
    previewBullets: [
      'Stateless JWT & Load Balancing sustaining 1,00,000+ festival users',
      'Appetizer Smart Mess Rebate platform & 484-resident Wellness Portal',
      '24KMedia real-time creator analytics pipelines & AI KPI modules'
    ],
    previewStack: ['Load Balancing', 'JWT Auth', 'Data Pipelines', 'MERN'],
    projectKey: 'cognizance',
    ctaLabel: '▶ Open Book Volume 03',
    secondaryHref: '#experience',
    secondaryLabel: 'View Credits'
  }
];

export const PROJECTS_LIST = [
  {
    key: 'ewaste',
    domId: 'project-ewaste',
    volNum: 'VOL. 01',
    shortSpine: '01',
    category: 'winner fullstack',
    badgeType: 'burgundy',
    badgeText: '🥇 1st Place SOCIOTHON 2026',
    statusText: '200+ Teams Winner',
    title: 'EcoLoop (LoopIIT) — Digital Waste Recovery & Circular Recycling',
    snippet:
      '4-role circular waste ecosystem (Volunteer → Collector → Admin → Recycler) with WebRTC + HTML5 Canvas computer vision, MERN REST APIs & B2B EPR compliance.',
    stack: ['React.js', 'Node.js', 'MongoDB', 'WebRTC CV'],
    previewImage: 'assets/ecoloop_circular_preview.jpg',
    showCoverPhoto: true,
    liveUrl: 'https://ankit-yadav-8.github.io/Portfolio/#projects',
    githubUrl: 'https://github.com/Ankit-yadav-8',
    deepDive: {
      title: 'EcoLoop (LoopIIT) — Digital Waste Recovery & Recycling Platform',
      badge: '🥇 1st Place, SOCIOTHON 2026 (200+ Teams) • NSS, IIT Roorkee',
      lead: 'From Waste to a Better Planet — Built a full-stack multirole MERN platform (Volunteer, Collector, Admin, Recycling Company) with REST APIs, a client-side WebRTC + HTML5 Canvas computer-vision waste classifier, and a B2B EPR-compliant recycling marketplace.',
      problemTitle: 'THE CIRCULAR JOURNEY — 4-STAGE LIFECYCLE',
      problemDesc:
        'Stage 1 (Volunteer): Collects & submits segregated waste details with unique ID to earn rewards → Stage 2 (Collector): Verifies waste type & weight and notifies volunteers → Stage 3 (Admin): Reviews, verifies & transfers approved loads → Stage 4 (Recycling Company): Converts approved waste into reusable products & triggers confirmed rewards.',
      metrics: [
        { num: '#1 / 200+', lbl: 'SOCIOTHON 2026 Winner' },
        { num: '4 Modules', lbl: 'Volunteer · Collector · Admin · Recycler' },
        { num: 'WebRTC CV', lbl: 'Real-Time Vision Pipeline' }
      ],
      pillars: [
        {
          title: '01. Multirole MERN Ecosystem (Volunteer · Collector · Admin · Recycler)',
          desc: 'Architected 4 role-specific dashboards using React.js, Node.js, Express.js, and MongoDB covering Waste Handover, Data Verification, Transfer Approval, and Impact Confirmation.'
        },
        {
          title: '02. Client-Side Computer Vision Pipeline (WebRTC + Canvas)',
          desc: 'Engineered real-time camera capture and image feature extraction via WebRTC and HTML5 Canvas directly in the browser to classify and verify waste categories at handover.'
        },
        {
          title: '03. B2B Recycling Model & EPR Compliance Workflows',
          desc: 'Designed end-to-end REST APIs and database schemas linking waste generators, verified collectors, and industrial recyclers via compliant material trading and reward credits.'
        }
      ],
      fullStack: [
        'React.js',
        'Node.js',
        'Express.js',
        'MongoDB',
        'WebRTC',
        'HTML5 Canvas',
        'Computer Vision',
        'RESTful APIs',
        'Role-Based Architecture',
        'EPR Compliance'
      ]
    }
  },
  {
    key: 'campuspoint',
    domId: 'project-campuspoint',
    volNum: 'VOL. 02',
    shortSpine: '02',
    category: 'fullstack',
    badgeType: 'burgundy',
    badgeText: 'Founder & CEO • campuspoint.in',
    statusText: 'Live Platform',
    title: 'Campus Point — Complete JEE Ecosystem',
    snippet:
      "Fragmented JEE prep solved in one place: 1-on-1 IITian mentorship, India's best structured JEE test portal, analytics, backlog tracking & college prediction.",
    stack: ['React.js', 'Node.js', 'MongoDB', 'JWT & SEO'],
    previewImage: 'assets/campuspoint_preview.jpg',
    showCoverPhoto: true,
    websiteUrl: 'https://campuspoint.in',
    websiteLabel: 'campuspoint.in',
    liveUrl: 'https://campuspoint.in',
    deepDive: {
      title: 'Campus Point — Your Complete JEE Preparation Ecosystem',
      badge: 'Founder & CEO • Built by IITians · campuspoint.in',
      lead: "An integrated full-stack platform (MERN + Role-Based Architecture) combining personalized 1-on-1 JEE mentorship, India's best structured mock test portal, performance analytics, student progress management, college prediction, and data-driven counselling — scaling to 500+ students, 100+ mentors, Rs. 2,00,000+ organic revenue, and #1 Google ranking.",
      problemTitle: 'THE PROBLEM — A Fragmented JEE Preparation Ecosystem',
      problemDesc:
        'JEE aspirants face disconnected resources, limited personalized mentorship, poor preparation accountability, and difficulty making informed academic and counselling decisions — spending more time navigating the preparation process than focusing on what actually matters.',
      founderPerspective:
        "We didn't want to build just another educational website. We wanted to build an ecosystem that supports students throughout their JEE journey — from preparation and mentorship to college selection and counselling.",
      metrics: [
        { num: '100+ / 500+', lbl: 'Mentors / Enrolled Students' },
        { num: '#1 on Google', lbl: '200K+ Organic Impressions' },
        { num: 'Rs. 2,00,000+', lbl: 'Early Revenue (Zero Ads)' }
      ],
      pillars: [
        {
          title: '01. Personalized 1-on-1 JEE Mentorship & Accountability',
          desc: 'Onboarded 100+ vetted IITian mentors and 500+ students with personalized study plans, 24×7 doubt support, mentor-student matching, and Student + Mentor + Parent tracking.'
        },
        {
          title: '02. Intelligent College Prediction',
          desc: 'Rank-based college prediction helping aspirants explore potential IITs, NITs, and IIITs using multi-year JoSAA, CSAB, and category cutoff intelligence.'
        },
        {
          title: "03. India's Best Structured Mock Test Portal",
          desc: 'Organized JEE Main & Advanced practice examination workflows with real exam-interface fidelity, time-bound sections, and automated grading.'
        },
        {
          title: '04. Real-Time Performance Analytics',
          desc: 'Transforms mock test outputs into actionable accuracy breakdowns, subject-wise diagnostics, speed metrics, and longitudinal improvement curves.'
        },
        {
          title: '05. Student Progress & Backlog Management',
          desc: 'Brings preparation planning, backlog clearance tracking, and daily academic accountability into one centralized student workflow.'
        },
        {
          title: '06. Tech-Driven Counselling & MERN + JWT Architecture',
          desc: 'Architected with React.js, Node.js, Express.js, MongoDB, stateless JWT auth, role-based access, RESTful APIs, and SEO engineering (#1 organic search ranking).'
        }
      ],
      fullStack: [
        'React.js',
        'Node.js',
        'Express.js',
        'MongoDB',
        'JWT Authentication',
        'RESTful APIs',
        'Role-Based Architecture',
        'Performance Analytics',
        'SEO & Organic Growth',
        "India's Best Test Portal"
      ]
    }
  },
  {
    key: 'cognizance',
    domId: 'project-cognizance',
    volNum: 'VOL. 03',
    shortSpine: '03',
    category: 'campus fullstack',
    badgeType: 'silver',
    badgeText: '1,00,000+ Users • Zero Downtime',
    statusText: 'Oct 2025 – Present',
    title: 'Cognizance IIT Roorkee — Official Tech Fest Web Platform',
    snippet:
      "Production technical festival web architecture sustaining 1,00,000+ users at 0% downtime via React.js, REST APIs, stateless JWT auth, Redis caching & horizontal load balancing.",
    stack: ['React.js', 'REST APIs', 'JWT Auth', 'Load Balancing'],
    previewImage: 'assets/cognizance_preview.jpg',
    showCoverPhoto: true,
    liveUrl: 'https://ankit-yadav-8.github.io/Portfolio/#projects',
    githubUrl: 'https://github.com/Ankit-yadav-8',
    deepDive: {
      title: 'Cognizance — Official Annual Technical Fest Platform, IIT Roorkee',
      badge: 'Senior Executive, Web Development · 1,00,000+ Users · Zero Downtime',
      lead: "Architected, scaled, and operated IIT Roorkee's official annual technical festival portal serving 1,00,000+ visitors and 5,000+ event participants with 0.00% downtime — uniting interactive React.js event workflows, stateless JWT security, payment verification, and horizontally load-balanced Node.js APIs.",
      problemTitle: 'ENGINEERING CHALLENGE — EXTREME FESTIVAL CONCURRENCY',
      problemDesc:
        'Flagship technical festivals trigger sudden traffic spikes across waitlist signups, Campus Ambassador (CA) portals, workshop passes, and hackathon submissions — requiring stateless horizontal scaling, edge caching, and sub-second frontend rendering without server bottlenecks.',
      metrics: [
        { num: '1,00,000+', lbl: 'Active Visitors Handled' },
        { num: '5,000+', lbl: 'Registered Participants' },
        { num: '0.00%', lbl: 'Peak-Rush Downtime' }
      ],
      pillars: [
        {
          title: '01. Load-Balanced Horizontal Scaling & Edge Caching',
          desc: 'Distributed Node.js API workers behind a reverse-proxy load balancer paired with multi-layer response caching, eliminating single-node bottlenecks and maintaining instantaneous page loads during registration surges.'
        },
        {
          title: '02. Stateless JWT Auth & Atomic Registration Pipelines',
          desc: 'Implemented stateless JSON Web Token (JWT) session verification and idempotent REST endpoints securing student login, Campus Ambassador onboarding, waitlist funnels, and team registration webhooks.'
        },
        {
          title: '03. Dynamic Event CMS, Gallery & Live Festival Modules',
          desc: 'Engineered modular React.js workflows for event schedules, past-event showcases, automated participant pass generation, and real-time competition leaderboards updatable with zero downtime.'
        },
        {
          title: '04. Frontend Performance & Critical-Path Optimisation',
          desc: 'Optimised React bundle splitting, responsive WebGL/motion assets, image lazy-loading, and DOM hydration paths so visually rich festival pages load smoothly even across high-latency mobile networks.'
        }
      ],
      fullStack: [
        'React.js',
        'Node.js',
        'RESTful APIs',
        'Stateless JWT Auth',
        'Load Balancing',
        'Horizontal Scaling',
        'Response Caching',
        'Performance Optimisation'
      ]
    }
  },
  {
    key: 'thinkindia',
    domId: 'project-thinkindia',
    volNum: 'VOL. 04',
    shortSpine: '04',
    category: 'fullstack campus',
    badgeType: 'burgundy',
    badgeText: 'Web Development Manager',
    statusText: 'Deployed',
    title: 'Think India Club Official Portal',
    snippet:
      'Dynamic web ecosystem for Think India IIT Roorkee featuring live event schedules, directories, and student RSVPs.',
    stack: ['Node.js', 'Express', 'Responsive UI', 'CMS'],
    previewImage: 'assets/room_clean.jpg',
    liveUrl: 'https://ankit-yadav-8.github.io/Portfolio/#projects',
    githubUrl: 'https://github.com/Ankit-yadav-8',
    deepDive: {
      title: 'Think India Club Official Web Platform',
      badge: 'Web Development Manager • Concept to Deployment',
      lead: 'Dynamic digital front door for Think India IIT Roorkee, providing live campus event schedules, executive directories, and high-conversion registration pipelines.',
      metrics: [
        { num: '100%', lbl: 'Custom CMS' },
        { num: 'Zero-Lag', lbl: 'Responsive UI' },
        { num: 'Citation', lbl: 'Awarded Leadership' }
      ],
      pillars: [
        {
          title: 'Dynamic Content Management',
          desc: 'Custom headless publishing flow allowing non-technical club executives to push live event updates, press notes, and photo galleries without redeployment.'
        },
        {
          title: 'Smooth Registration Pipeline',
          desc: 'Single-click event signups integrated with IIT Roorkee student verification, lifting participant turnouts across campus symposiums.'
        },
        {
          title: 'Executive & Alumni Directory',
          desc: 'Interactive visual directory of current leadership councils and alumni mentors across national sectors.'
        }
      ],
      fullStack: ['Node.js', 'Express', 'Responsive UI', 'CMS Architecture', 'REST APIs']
    }
  },
  {
    key: '24kmedia',
    domId: 'project-24kmedia',
    volNum: 'VOL. 05',
    shortSpine: '05',
    category: 'fullstack',
    badgeType: 'silver',
    badgeText: 'AI & Data Pipelines • Jun 2026',
    statusText: 'Self-Initiated',
    title: '24KMedia — Creator Marketing & Analytics Platform',
    snippet:
      'End-to-end creator marketing & campaign analytics platform uniting multi-source data pipelines, live ROI dashboards & AI optimisation insights.',
    stack: ['AI Modules', 'Data Pipelines', 'Dashboards', 'MERN'],
    previewImage: 'assets/cinematic_hero_concept.jpg',
    liveUrl: 'https://ankit-yadav-8.github.io/Portfolio/#projects',
    githubUrl: 'https://github.com/Ankit-yadav-8',
    deepDive: {
      title: '24KMedia — Creator Marketing & Campaign Analytics Platform',
      badge: 'Self-Initiated Project • Jun 2026 – Present',
      lead: 'Built the end-to-end platform to manage creators, run brand campaigns, and report real-time results — owning architecture, roadmap, data pipelines, KPI dashboards, and AI insight modules.',
      metrics: [
        { num: 'Unified Layer', lbl: 'Data Pipelines' },
        { num: 'Real-Time', lbl: 'ROI & KPI Dashboards' },
        { num: 'Applied AI', lbl: 'Optimisation Insights' }
      ],
      pillars: [
        {
          title: 'Ingestion & Normalisation Data Pipelines',
          desc: 'Designed automated data pipelines to ingest, clean, and normalise creator and campaign telemetry (engagement, reach, conversions) into one analytics layer.'
        },
        {
          title: 'Real-Time Creator & ROI Dashboards',
          desc: 'Built live dashboards tracking creator performance, campaign ROI, and brand KPIs so brands and operations teams can decide faster during live campaigns.'
        },
        {
          title: 'AI Optimisation & Recommendation Modules',
          desc: 'Developing AI modules generating automated insights and recommendations on which creators and content formats maximise brand outcomes and creator earnings.'
        }
      ],
      fullStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Data Pipelines', 'AI Analytics', 'KPI Dashboards']
    }
  },
  {
    key: 'appetizer',
    domId: 'project-appetizer',
    volNum: 'VOL. 06',
    shortSpine: '06',
    category: 'campus fullstack',
    badgeType: 'burgundy',
    badgeText: 'Chief Developer • Hostel Council',
    statusText: 'Dec 2025 – Jul 2026',
    title: 'Appetizer — Smart Mess Rebate & Meal Management',
    snippet:
      'Digitised IIT Roorkee hostel mess rebate platform replacing manual paperwork with automated opt-out validation, approval pipelines & role-based access.',
    stack: ['React.js', 'Node.js', 'Role-Based Auth', 'Workflows'],
    previewImage: 'assets/room_concept.jpg',
    liveUrl: 'https://ankit-yadav-8.github.io/Portfolio/#projects',
    githubUrl: 'https://github.com/Ankit-yadav-8',
    deepDive: {
      title: 'Appetizer — Smart Mess Rebate & Meal Management System',
      badge: 'Chief Developer · Hostel Council, IIT Roorkee (Dec 2025 – Jul 2026)',
      lead: 'Led end-to-end development from requirements to deployment to replace paper-based mess refund processes across IIT Roorkee with digital meal opt-out, eligibility validation, and multi-stage approval pipelines.',
      metrics: [
        { num: 'End-to-End', lbl: 'Paperless Rebates' },
        { num: 'Role-Based', lbl: 'Student + Admin Flow' },
        { num: 'Real-Time', lbl: 'Approval Tracking' }
      ],
      pillars: [
        {
          title: 'Automated Meal Opt-Out & Eligibility Engine',
          desc: 'Implemented instant meal opt-out submissions, automated rebate eligibility checks, and digital application generation without manual ledger delays.'
        },
        {
          title: 'Multi-Stage Tracking & Approval Pipelines',
          desc: 'Built transparent status tracking from initial student request submission through hostel administration audit and final rebate approval.'
        },
        {
          title: 'Role-Based Access & Coordination',
          desc: 'Streamlined workflows between students, mess managers, and hostel administration using structured role-based permissions and audit clarity.'
        }
      ],
      fullStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Role-Based Architecture', 'RESTful APIs']
    }
  }
];

export const EXPERIENCE_ROLES = [
  {
    role: 'Founder & CEO',
    period: 'Sep 2026 — Present',
    dotClass: 'burgundy',
    org: 'Campus Point (campuspoint.in)',
    bullets: [
      {
        lead: 'Startup & Growth Ownership:',
        text: 'Founded and scaled a JEE mentorship & test portal startup from idea to launch — onboarding 100+ mentors, enrolling 500+ students, generating Rs. 2,00,000+ organic revenue (zero paid marketing), and ranking #1 on Google (200K+ impressions).'
      },
      {
        lead: 'MERN + JWT Architecture:',
        text: 'Architected full-stack React.js, Node.js, Express.js, and MongoDB platform with secure JWT authentication powering mentor-student matching, mock test analytics, and counselling workflows.'
      }
    ]
  },
  {
    role: 'Wellness Secretary',
    period: 'Sep 2026 — Present',
    dotClass: 'silver',
    org: 'Ravindra Bhawan, IIT Roorkee',
    bullets: [
      {
        lead: 'First-Ever Wellness Portal:',
        text: "Designed and launched the hostel's first responsive, user-centric web platform digitising resident welfare services for 484 hostel residents."
      },
      {
        lead: 'Resident Support & Engagement:',
        text: 'Addressed student concerns through structured issue tracking, feedback collection, engagement activities, and administration coordination.'
      }
    ]
  },
  {
    role: 'Chief Developer',
    period: 'Dec 2025 — Jul 2026',
    dotClass: 'burgundy',
    org: 'Hostel Council, IIT Roorkee (Appetizer)',
    bullets: [
      {
        lead: 'Smart Mess Rebate System:',
        text: 'Led end-to-end development of the Appetizer platform to digitise hostel mess rebate management, meal opt-outs, and eligibility validation.'
      },
      {
        lead: 'Role-Based Digital Workflows:',
        text: 'Built transparent application tracking from submission through administration approval, eliminating paper-based refund bottlenecks.'
      }
    ]
  },
  {
    role: 'Senior Executive, Web Development',
    period: 'Oct 2025 — Present',
    dotClass: 'silver',
    org: 'Cognizance, IIT Roorkee',
    bullets: [
      {
        lead: '1,00,000+ User Scale:',
        text: "Contributed to architecture, development, and day-to-day upkeep of Cognizance's high-traffic technical festival platform serving 1,00,000+ users with zero downtime."
      },
      {
        lead: 'Reliability & Security:',
        text: 'Implemented stateless JWT session handling, responsive React.js UI performance optimisation, and horizontal load balancing across peak traffic.'
      }
    ]
  },
  {
    role: 'Web Development Manager',
    period: 'Aug 2025 — Current',
    dotClass: 'burgundy',
    org: 'Think India Club, IIT Roorkee',
    bullets: [
      {
        lead: 'Dynamic Event CMS:',
        text: 'Developed real-time event updates, interactive registration pipelines, and content management workflows for campus initiatives while mentoring developers.'
      }
    ]
  },
  {
    role: 'NSS Innovator & Project Lead',
    period: 'Oct 2026',
    dotClass: 'silver',
    org: 'NSS, IIT Roorkee (SOCIOTHON 1st Place)',
    bullets: [
      {
        lead: 'EcoLoop (LoopIIT):',
        text: 'Secured 1st Place among 200+ teams by engineering a 4-role waste recovery MERN platform with WebRTC + Canvas computer vision and B2B EPR compliance.'
      }
    ]
  }
];

export const SKILLS_CATEGORIES = [
  {
    icon: '⚡',
    title: 'Languages & Core CS',
    items: [
      {
        name: 'C++, Python & JavaScript (ES6+)',
        desc: 'Production MERN JavaScript, high-efficiency C++ algorithmic problem solving, and Python automation & AI data workflows.'
      },
      {
        name: 'SQL, HTML5 & CSS3',
        desc: 'Relational querying alongside semantic HTML5, HTML5 Canvas graphics pipelines, and responsive CSS3 UI architecture.'
      },
      {
        name: 'DSA, OOP & DBMS',
        desc: 'Strong foundation in Data Structures & Algorithms, Object-Oriented Programming, and database schema modelling.'
      }
    ]
  },
  {
    icon: '🎨',
    title: 'Frontend & Real-Time',
    items: [
      {
        name: 'React.js',
        desc: 'Modular component design, hooks, state management, interactive dashboards, and Three.js / WebGL interfaces.'
      },
      {
        name: 'WebRTC & HTML5 Canvas',
        desc: 'Real-time live video/image capture and client-side frame processing built for applied computer-vision features.'
      },
      {
        name: 'Performance & Responsive UI',
        desc: 'Frontend performance optimisation, clean mobile-first interfaces, and smooth UX under 1,00,000+ user loads.'
      }
    ]
  },
  {
    icon: '🛠️',
    title: 'Backend, APIs & DBs',
    items: [
      {
        name: 'Node.js, Express.js & REST APIs',
        desc: 'Scalable RESTful API design, role-based access architecture, validation middleware, and API testing with Postman.'
      },
      {
        name: 'JWT Auth & Load Balancing',
        desc: 'Stateless JWT authentication, horizontal scaling strategies, and high-availability traffic distribution.'
      },
      {
        name: 'MongoDB, MySQL & PostgreSQL',
        desc: 'NoSQL schema design in MongoDB and relational data modelling & optimised queries in MySQL and PostgreSQL.'
      }
    ]
  },
  {
    icon: '🧠',
    title: 'AI, Data & Growth',
    items: [
      {
        name: 'Computer Vision & Image Proc.',
        desc: 'Real-time waste image capture, visual feature extraction pipelines, and client-side AI evaluation workflows.'
      },
      {
        name: 'Data Pipelines & KPI Dashboards',
        desc: 'Ingesting, cleaning, and normalising campaign/user metrics into live ROI and performance analytics dashboards.'
      },
      {
        name: 'SEO, Product & Operations',
        desc: 'Organic SEO scaling (#1 Google ranking, 200K+ impressions), user acquisition, product strategy & team leadership.'
      }
    ]
  }
];

export const CORE_STRENGTHS = [
  '⚡ Full-Stack MERN (1,00,000+ Users)',
  '🧠 Applied AI & Computer Vision',
  '📊 Data Pipelines & KPI Dashboards',
  '📈 #1 Google SEO & Product Ownership',
  '👥 IITR Tech & Hostel Leadership'
];

export const RESUME_DATA = {
  pdfPath: 'assets/Ankit_Kumar_Resume.pdf',
  pdfFilename: 'Ankit_Kumar_Resume.pdf',
  name: 'Ankit Kumar',
  institution: 'Indian Institute of Technology (IIT) Roorkee',
  headline: 'Full-Stack Developer | AI-Driven Analytics | Founder',
  contactLine: '+91 8118826194 | ankit_k1@ee.iitr.ac.in | Roorkee, Uttarakhand',
  summary:
    'Full-stack engineer and founder who builds and ships production web platforms on the MERN stack, including systems serving 1,00,000+ users. Experienced in REST API design, data pipelines, real-time analytics dashboards and applied AI / computer-vision features, with product ownership from architecture to user acquisition. 1st place, SOCIOTHON 2026 (200+ teams). Seeking SDE, Full-Stack and AI/ML roles.',
  technicalSkills: [
    { label: 'Languages', value: 'C++, Python, JavaScript (ES6+), SQL, HTML5, CSS3' },
    { label: 'Frontend', value: 'React.js, Responsive Web Design, HTML5 Canvas, WebRTC, Frontend Performance Optimisation' },
    {
      label: 'Backend & APIs',
      value: 'Node.js, Express.js, RESTful APIs, JWT Authentication, Load Balancing, Horizontal Scaling, Role-Based Architecture'
    },
    { label: 'Databases', value: 'MongoDB (NoSQL, schema design), MySQL, PostgreSQL (relational modelling, queries)' },
    {
      label: 'AI & Data',
      value: 'Computer Vision (real-time image capture, feature extraction), Image Processing, AI-Driven Analytics, Data Pipelines, Dashboards'
    },
    { label: 'Tools', value: 'Git, GitHub, Postman (API testing)' },
    { label: 'Core CS', value: 'Data Structures & Algorithms, Object-Oriented Programming, DBMS' },
    { label: 'Product & Growth', value: 'SEO, Product Strategy, User Acquisition, Operations & Team Coordination' }
  ],
  experience: [
    {
      title: 'Founder & CEO | Campus Point',
      period: 'Sep 2026 – Present',
      bullets: [
        'Founded and scaled an EdTech startup delivering personalized JEE mentorship, owning the product from idea to launch.',
        'Onboarded and managed 100+ mentors and enrolled 500+ students, handling mentor-student matching, coordination and day-to-day operations.',
        'Generated Rs. 2,00,000+ in early revenue with zero paid marketing, driven entirely by SEO and organic growth.',
        'Ranked #1 on Google in the JEE mentorship niche, with 200K+ organic impressions.',
        'Architected the full-stack platform using React, Node.js, Express.js and MongoDB, with secure JWT authentication and a scalable backend powering mentor-student workflows and user management.'
      ]
    }
  ],
  projects: [
    {
      title: 'EcoLoop (LoopIIT) – Digital Waste Recovery & Recycling Platform | NSS, IIT Roorkee',
      period: 'October 2026',
      bullets: [
        'Built a multirole platform with four modules (Volunteer, Collector, Admin, Recycler) using React.js, Node.js, Express.js and MongoDB.',
        'Designed REST APIs and database workflows to manage the waste-collection and recycling lifecycle.',
        'Engineered a client-side computer-vision pipeline using WebRTC and HTML5 Canvas to capture live waste images and extract visual features.',
        'Designed a B2B recycling model linking waste generators, collectors and recyclers via material trading and EPR compliance.'
      ]
    },
    {
      title: '24KMedia – Creator Marketing & Campaign Analytics Platform | Self-Initiated Project',
      period: 'Jun 2026 – Present',
      bullets: [
        'Built the end-to-end platform to manage creators, run brand campaigns and report results, owning architecture, roadmap and delivery.',
        'Designed data pipelines to ingest, clean and normalise creator and campaign data (engagement, reach, conversions) into one analytics layer.',
        'Built real-time dashboards tracking creator performance, campaign ROI and KPIs, so brands and our team can decide faster during live campaigns.',
        'Developing AI modules that generate automated insights and optimisation recommendations, such as which creators and formats to invest in.',
        'Prioritise features from creator and campaign data, focusing on what improves brand outcomes and creator earnings.'
      ]
    },
    {
      title: 'Cognizance Web Platform – High-Traffic Technical Fest Website | Senior Executive, Web Development, IIT Roorkee',
      period: 'Oct 2025',
      bullets: [
        'Developed the official tech fest website serving 1,00,000+ users with zero downtime using React.js, REST APIs and responsive design.',
        'Built event pages, registration workflows and dynamic content management; worked on architecture and frontend performance optimisation.',
        'Implemented stateless JWT authentication for secure session handling in registration and login flows.',
        'Applied load balancing to distribute peak traffic across servers for horizontal scalability and high availability.'
      ]
    },
    {
      title: 'Appetizer – Smart Mess Rebate & Meal Management System',
      period: 'Dec 2025 – Jul 2026',
      bullets: [
        'Led end-to-end development of a digital rebate platform, from requirements to deployment, replacing manual paperwork for meal refunds.',
        'Implemented meal opt-out requests, rebate eligibility validation, automated application workflows, request tracking and approval pipelines.',
        'Streamlined student-administration coordination through role-based access and automation, improving efficiency and transparency.'
      ]
    }
  ],
  responsibilities: [
    {
      title: 'Wellness Secretary | Ravindra Bhawan, IIT Roorkee',
      period: 'Sep 2026 – Present',
      bullets: [
        "Designed and launched the hostel's first-ever Wellness Portal, a responsive, user-centric web platform digitising resident welfare services.",
        'Addressed concerns of 484 hostel residents through structured coordination, feedback collection and issue tracking.',
        'Organised engagement activities and strengthened student-administration communication through stakeholder management.'
      ]
    },
    {
      title: 'Chief Developer | Hostel Council, IIT Roorkee',
      period: 'Dec 2025 – Jul 2026',
      bullets: [
        'Led development of the Appetizer platform to digitise hostel mess rebate management and replace manual, paper-based processes.',
        'Built digital workflows for meal opt-outs, rebate requests and student application tracking, from submission through to approval.',
        'Streamlined coordination between students and hostel administration through technology and role-based digital workflows.'
      ]
    },
    {
      title: 'Senior Executive, Web Development | Cognizance, IIT Roorkee',
      period: 'Oct 2025 – Present',
      bullets: [
        "Contributed to the development, maintenance and day-to-day upkeep of Cognizance's official technical festival website at IIT Roorkee.",
        'Worked on website architecture and frontend optimisation to keep the festival site fast, responsive and reliable for all visitors.',
        "Supported day-to-day web operations for the festival's high-traffic, zero-downtime platform, ensuring a smooth experience for users."
      ]
    }
  ],
  achievements: [
    'All India Rank 4846, JEE Advanced – Ranked among the top performers in India’s most competitive engineering entrance exam.',
    '1st Place, SOCIOTHON 2026 (NSS, IIT Roorkee) – Secured 1st position among 200+ participating teams by developing EcoLoop; recognised for technical innovation, practical implementation and sustainable impact.'
  ],
  education: [
    { school: 'SVN Senior Secondary School – Intermediate (Class XII)', right: '2024 | 97.60%' },
    { school: 'SVN Senior Secondary School – Matriculation (Class X)', right: '2022 | 93.67%' }
  ]
};
