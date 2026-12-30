/**
 * Complete Portfolio Registry for Ankit Kumar
 * Covers Opening, 4 Burn-Paper Hero Windows, Accolades, 6 Closed-Book Projects,
 * Experience Timeline, 3D Tilting Skills, About & Education, and Contact Details.
 */

export const PROFILE = {
  name: 'ANKIT KUMAR',
  displayName: 'Ankit Kumar',
  role: 'Full-Stack Developer & Founder, IIT Roorkee',
  tagline: 'Building scalable products, engineering innovative systems, and creating technology that makes an impact.',
  photo: 'assets/ankit_portrait_cutout.png',
  seriesTag: 'SEASON 02 • ORIGINAL SERIES',
  location: 'IIT Roorkee • B.Tech Electrical Engineering'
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
    episodeKicker: 'EPISODE 00 • PILOT PREMIERE',
    title: 'Ankit Kumar',
    subtitle: 'Electrical Engineering Student at IIT Roorkee',
    roleLine: 'Full-Stack Developer | Founder & CTO at Campus Point',
    description:
      'Building scalable products, engineering innovative systems, and creating technology that makes an impact — presented as an interactive 3D web series.'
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
    tabName: 'Socithon #1',
    episodeKicker: 'EPISODE 02 • NATIONAL HACKATHON CHAMPION',
    titlePrefix: 'Socithon ',
    titleHighlight: '1st Position',
    description:
      'Secured First Position nationwide at IIT Roorkee NSS × ElevenLabs × OSEN × Craftora Socithon 2026 by engineering an AI Voice-guided E-Waste Circular Economy Platform.',
    metrics: [
      { value: '#1', label: 'Grand Winner' },
      { value: 'AI Voice', label: 'ElevenLabs API' },
      { value: '100%', label: 'Demo Execution' }
    ],
    previewHeader: 'IITR NSS × ELEVENLABS',
    previewYear: 'WINNER 2026',
    previewTitle: 'Eco-Loop Circular Reverse Logistics',
    previewBullets: [
      'Multilingual conversational AI scrap classification',
      'Dynamic pickup routing to verified government recyclers',
      'Tokenized green carbon credits incentivization ledger'
    ],
    previewStack: ['Node.js', 'ElevenLabs', 'Reverse Logistics', 'REST'],
    projectKey: 'ewaste',
    ctaLabel: '▶ Open Book Volume 01',
    secondaryHref: '#achievements',
    secondaryLabel: 'View Accolades'
  },
  {
    id: 3,
    tabIndex: '04',
    tabName: '50K & AIR 4846',
    episodeKicker: 'EPISODE 03 • HIGH-CONCURRENCY & IITR EXCELLENCE',
    titlePrefix: '50,000+ Users ',
    titleHighlight: 'Zero Downtime',
    description:
      "Orchestrated web operations for Asia's 2nd largest tech fest (Cognizance, IIT Roorkee), secured JEE Advanced AIR 4846, and serve 484 hostel residents as Wellness Secretary.",
    metrics: [
      { value: '50,000+', label: 'Fest Traffic' },
      { value: 'AIR 4846', label: 'JEE Adv 2024' },
      { value: '97.6%', label: 'Class 12th' }
    ],
    previewHeader: 'SYSTEM RELIABILITY',
    previewYear: 'IIT ROORKEE',
    previewTitle: 'Cognizance • Think India • Hostel Welfare',
    previewBullets: [
      '50,000+ concurrent attendees & 5,000+ national participants',
      'Think India Club Web Manager & Faculty Citation',
      'Ravindra Bhawan Wellness Secretary for 484 residents'
    ],
    previewStack: ['High Concurrency', 'Caching', 'CMS', 'Leadership'],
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
    badgeText: '🥇 1st Place Socithon Winner',
    statusText: 'Production',
    title: 'E-Waste Management Platform & Eco-Loop',
    snippet:
      'Circular economy digital platform integrating ElevenLabs AI voice, dynamic pickup routing, and carbon-offset green credits.',
    stack: ['Node.js', 'Express', 'ElevenLabs API', 'REST'],
    previewImage: 'assets/cinematic_hero_concept.jpg',
    liveUrl: 'https://ankit-yadav-8.github.io/Portfolio/#projects',
    githubUrl: 'https://github.com/Ankit-yadav-8',
    deepDive: {
      title: 'Socithon — E-Waste Management & Circular Economy Platform',
      badge: '🥇 1st Position Grand Winner • National Socithon 2026',
      lead: 'End-to-end circular economy digital platform integrating ElevenLabs conversational AI voice, dynamic pickup routing, and carbon-offset rewards to systematically solve urban electronic waste disposal.',
      metrics: [
        { num: '#1 Winner', lbl: 'National Hackathon' },
        { num: 'ElevenLabs', lbl: 'AI Voice Partner' },
        { num: '100% Zero-Loss', lbl: 'Traceability Flow' }
      ],
      pillars: [
        {
          title: 'ElevenLabs AI Multilingual Voice Guidance',
          desc: 'Integrated ElevenLabs conversational voice agents allowing citizens from any linguistic background to voice-describe broken electronics and receive immediate classification, hazard ratings, and disposal procedures.'
        },
        {
          title: 'Algorithmic Reverse Logistics',
          desc: 'Clustering algorithms group nearby disposal requests to optimize municipal pickup paths, routing items directly to verified government recyclers and authorized dismantlers.'
        },
        {
          title: 'Tokenized Green Credits & Incentivization',
          desc: 'Gamified reward ledger calculating verified kilograms recycled into redeemable carbon credits, discounts on sustainable electronics, and certificates.'
        }
      ],
      fullStack: ['Node.js', 'Express.js', 'ElevenLabs API', 'Web Audio API', 'Reverse Logistics', 'REST APIs', 'Sustainability']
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
    category: 'campus',
    badgeType: 'silver',
    badgeText: '50,000+ Concurrent Visitors',
    statusText: 'Zero Downtime',
    title: 'Cognizance Official Festival Web Platform',
    snippet:
      "High-concurrency architecture serving 50,000+ attendees for Asia's 2nd largest tech festival with zero downtime.",
    stack: ['Web Ops', 'Caching', 'Payment Routing', 'Node.js'],
    previewImage: 'assets/cinematic_hero_clean_bg.jpg',
    liveUrl: 'https://ankit-yadav-8.github.io/Portfolio/#projects',
    githubUrl: 'https://github.com/Ankit-yadav-8',
    deepDive: {
      title: 'Cognizance Official Festival Web Platform',
      badge: '50,000+ Concurrent Visitors • Zero Downtime',
      lead: "Mission-critical web infrastructure built for Asia's 2nd largest technical festival at IIT Roorkee, handling heavy surges of registrations, workshop enrollments, and payment routing.",
      metrics: [
        { num: '50,000+', lbl: 'Users Handled' },
        { num: '5,000+', lbl: 'Participants Managed' },
        { num: '0.00%', lbl: 'Downtime Recorded' }
      ],
      pillars: [
        {
          title: 'High Concurrency Architecture',
          desc: 'Distributed Node.js microservices with Redis caching layers ensuring instantaneous page loads and zero server crashes during peak registration rush.'
        },
        {
          title: 'Secure Payment & Registration Pipelines',
          desc: 'Bulletproof payment webhook verification, automated participant ticket generation, and team registration management for 5,000+ participants.'
        },
        {
          title: 'Live Event Roster & Scoreboards',
          desc: 'Low-latency updates for hackathons, guest lectures, robotics competitions, and esports matches.'
        }
      ],
      fullStack: ['Web Architecture', 'High Concurrency', 'Node.js', 'Payment Routing', 'Caching', 'Scalability']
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
    badgeText: 'CTO & Web/AI Analytics',
    statusText: 'Enterprise',
    title: '24KMedia — Creator Intelligence Engine',
    snippet:
      'AI-driven performance analytics engine optimizing campaign workflows, ingestion pipelines, and ROI forecasting.',
    stack: ['AI Analytics', 'Pipelines', 'Node.js', 'REST APIs'],
    previewImage: 'assets/cinematic_hero_concept.jpg',
    liveUrl: 'https://ankit-yadav-8.github.io/Portfolio/#projects',
    githubUrl: 'https://github.com/Ankit-yadav-8',
    deepDive: {
      title: '24KMedia — Creator Intelligence & Performance Engine',
      badge: 'CTO & Web/AI Analytics Infrastructure',
      lead: 'Technical infrastructure and AI-driven performance analytics engine for 24KMedia, optimizing campaign workflows, ROI forecasting, and analytics for creators.',
      metrics: [
        { num: 'Real-Time', lbl: 'Data Ingestion' },
        { num: 'AI Insights', lbl: 'Predictive Models' },
        { num: 'Enterprise', lbl: 'Grade Dashboards' }
      ],
      pillars: [
        {
          title: 'Multi-Platform Data Ingestion',
          desc: 'Automated data connectors polling social metrics, engagement velocity, and retention trends across multiple digital channels.'
        },
        {
          title: 'AI Campaign ROI Forecasting',
          desc: 'Predictive modules correlating audience demographics with brand niches to maximize advertiser return-on-ad-spend.'
        },
        {
          title: 'Real-Time Creator Dashboards',
          desc: 'Clean, customizable data visualizers providing talent managers and creators with live insights.'
        }
      ],
      fullStack: ['AI Analytics', 'Data Pipelines', 'Node.js', 'REST APIs', 'Predictive Modeling']
    }
  },
  {
    key: 'appetizer',
    domId: 'project-appetizer',
    volNum: 'VOL. 06',
    shortSpine: '06',
    category: 'campus fullstack',
    badgeType: 'burgundy',
    badgeText: 'Chief Developer • IITR',
    statusText: 'Campus Deployed',
    title: 'Appetizer App — Campus Food Discovery',
    snippet:
      'Official campus food discovery and canteen management platform for IIT Roorkee with live stock sync and auth.',
    stack: ['Mobile-First', 'Node.js', 'Auth', 'Campus Tech'],
    previewImage: 'assets/room_concept.jpg',
    liveUrl: 'https://ankit-yadav-8.github.io/Portfolio/#projects',
    githubUrl: 'https://github.com/Ankit-yadav-8',
    deepDive: {
      title: 'Appetizer App — Campus Food Discovery Platform',
      badge: 'Chief Developer • Deployed at IIT Roorkee',
      lead: 'Official food discovery and canteen management platform architected for IIT Roorkee students and staff with real-time menu updates, vendor sync, and authentication.',
      metrics: [
        { num: 'Campus Deployed', lbl: 'IIT Roorkee' },
        { num: '<1.2s', lbl: 'Page Load' },
        { num: '100%', lbl: 'Mobile Optimized' }
      ],
      pillars: [
        {
          title: 'Live Menu & Inventory Sync',
          desc: 'Instant sync of daily canteen menus, out-of-stock indicators, and meal-hour schedules across multiple campus eateries.'
        },
        {
          title: 'Campus Authentication',
          desc: 'Lightweight login flow verified against campus student credentials for seamless order placement.'
        },
        {
          title: 'Mobile-First Performance',
          desc: 'Ultra-lightweight frontend assets designed for lightning-fast loads even on congested campus Wi-Fi networks.'
        }
      ],
      fullStack: ['Mobile-First', 'Node.js', 'Auth Pipelines', 'Campus Tech', 'REST APIs']
    }
  }
];

export const EXPERIENCE_ROLES = [
  {
    role: 'Founder & CTO',
    period: '2026',
    dotClass: 'burgundy',
    org: 'Campus Point',
    bullets: [
      {
        lead: 'Platform Leadership:',
        text: 'Founded Campus Point and took end-to-end ownership of technical roadmap, engineering architecture, and engineering team direction.'
      },
      {
        lead: 'Full-Stack Development:',
        text: 'Built scalable platform with college profiles, JEE rank-predictor algorithms, interactive counselling guides, and real-time admission notifications.'
      }
    ]
  },
  {
    role: 'Web Development Manager',
    period: 'Aug 2025 — Current',
    dotClass: 'silver',
    org: 'Think India Club, IIT Roorkee',
    bullets: [
      {
        lead: 'Dynamic Functionality:',
        text: 'Developed real-time event updates, interactive registration portals, and structured content management modules for campus initiatives.'
      },
      {
        lead: 'Collaboration & Mentorship:',
        text: 'Collaborated with design and editorial teams to align digital assets with club vision while mentoring junior web developers.'
      }
    ]
  },
  {
    role: 'Senior Executive (Web Operations)',
    period: 'Aug 2026 — Current',
    dotClass: 'burgundy',
    org: 'Cognizance, IIT Roorkee',
    bullets: [
      {
        lead: 'Event Management:',
        text: 'Coordinated logistics for over 5,000+ internal and external student participants during Cognizance, IIT Roorkee.'
      },
      {
        lead: 'Web Operations:',
        text: 'Led strategic planning and structural layout for official festival web infrastructure handling 50,000+ users with zero downtime.'
      }
    ]
  },
  {
    role: 'Wellness Secretary',
    period: 'Oct 2026 — Current',
    dotClass: 'silver',
    org: 'Ravindra Bhawan, IIT Roorkee',
    bullets: [
      {
        lead: 'Resident Welfare:',
        text: 'Led wellness and mental health initiatives for 484 hostel residents, fostering a supportive environment and promptly addressing resident concerns.'
      },
      {
        lead: 'Event Logistics:',
        text: 'Planned and executed hostel community events coordinating logistics and maximizing resident engagement.'
      }
    ]
  },
  {
    role: 'Executive Member',
    period: 'Sep 2026 — Current',
    dotClass: 'silver',
    org: 'SMP Club, IIT Roorkee',
    bullets: [
      {
        lead: '',
        text: 'Contributed to the planning, strategic outreach, and seamless execution of club activities and mentorship sessions as an executive member.'
      }
    ]
  },
  {
    role: 'NSS Member',
    period: 'Jul 2026 — Current',
    dotClass: 'burgundy',
    org: 'National Service Scheme (NSS), IIT Roorkee',
    bullets: [
      {
        lead: '',
        text: 'Participated in social volunteering, rural outreach, and sustainability campaigns. Co-engineered the 1st-prize-winning E-Waste Socithon initiative.'
      }
    ]
  }
];

export const SKILLS_CATEGORIES = [
  {
    icon: '⚡',
    title: 'Languages',
    items: [
      {
        name: 'JavaScript (ES6+)',
        desc: 'Modern asynchronous programming, event-driven paradigms, DOM architecture, and full-stack runtime mechanics.'
      },
      {
        name: 'C++',
        desc: 'Object-oriented programming, data structures & algorithms, memory efficiency, pointers, and problem solving.'
      },
      {
        name: 'Python',
        desc: 'Backend utility scripts, data pipelines, automation workflows, and rapid algorithmic prototyping.'
      }
    ]
  },
  {
    icon: '🛠️',
    title: 'Backend',
    items: [
      {
        name: 'Node.js',
        desc: 'Asynchronous event loops, microservices, and high-concurrency architectures serving 50,000+ users with zero downtime.'
      },
      {
        name: 'Express.js',
        desc: 'Modular REST routing, middleware pipelines, request validation, error-handling architectures, and API gateways.'
      },
      {
        name: 'REST APIs',
        desc: 'Contract-first API development, JSON serialization, JWT authentication, rate limiting, and third-party integrations.'
      }
    ]
  },
  {
    icon: '🎨',
    title: 'Frontend',
    items: [
      {
        name: 'React.js',
        desc: 'Component hierarchies, hooks, reactive state management, Three.js WebGL integration, and responsive client interfaces.'
      },
      {
        name: 'HTML5 & CSS3',
        desc: 'Semantic markup, Flexbox & CSS Grid layouts, 3D glassmorphism transforms, and mobile-first responsiveness.'
      },
      {
        name: 'EJS',
        desc: 'Dynamic server-side template rendering, view partials, and data-driven page composition for web portals.'
      }
    ]
  },
  {
    icon: '🧠',
    title: 'Tools & Methods',
    items: [
      {
        name: 'Postman',
        desc: 'Automated endpoint validation, environment variable management, API testing suites, and contract verification.'
      },
      {
        name: 'Data Structures & Algorithms',
        desc: 'Time and space complexity optimization, graph algorithms, dynamic programming, and scalable problem solving.'
      },
      {
        name: 'Git & Linux',
        desc: 'Version control workflows, collaborative branching, CI/CD hygiene, pull requests, and terminal environments.'
      }
    ]
  }
];

export const CORE_STRENGTHS = [
  '⚡ Full-Stack Development',
  '🧩 Data Structures & Algorithms',
  '💡 Complex Problem Solving',
  '👥 Engineering Team Leadership',
  '🚀 Product Thinking'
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
