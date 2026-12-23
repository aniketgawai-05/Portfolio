// Centralized portfolio data for Aniket Gawai.
// Update links marked with `TODO` once you share your exact URLs.

const asset = (path) =>
  `${import.meta.env.BASE_URL}${encodeURI(path.replace(/^\/+/, ''))}`;

export const profile = {
  name: 'Aniket Arjun Gawai',
  shortName: 'Aniket Arjun Gawai',
  initials: 'AG',
  roles: [
    'Software Engineer',
    'Full Stack Developer',
    'MD at Aniket Sainik School',
    'Java & Spring Boot Dev',
    'Problem Solver (200+ LC)',
  ],
  headline:
    'B.Tech Computer Science student at VIT Bhopal & MD at Aniket Sainik School — building reliable backend systems, REST APIs, and AI-powered applications.',
  location: 'Bhopal, Madhya Pradesh, India',
  availability: 'Open to Internships & SWE Roles (On-site / Hybrid)',
  email: 'aniketgawai0502@gmail.com',
  phone: '9834031115',
  photo: asset('/assets/profile.jpg'),
  resumeUrl: asset('/assets/Aniket_Gawai_Resume.pdf'),
  socials: {
    github: 'https://github.com/aniketgawai-05',
    linkedin: 'https://linkedin.com/in/', // TODO: add exact LinkedIn username/URL
    leetcode: 'https://leetcode.com/u/', // TODO: add exact LeetCode username/URL
    email: 'mailto:aniketgawai0502@gmail.com',
  },
  about: [
    'I am a Computer Science undergraduate at Vellore Institute of Technology, Bhopal (CGPA 8.52/10), passionate about backend engineering, full-stack web development, and practical AI applications.',
    'From building Spring Boot REST APIs with MongoDB and Redis to designing AI healthcare assistants and Linux auditing scripts, I focus on clean architecture, measurable performance, and shipping software that solves real problems.',
    'Beyond code, I serve as Managing Director at Aniket Sainik School and hold Core Member roles in the Android Club and Marathi Club at VIT Bhopal—strengthening my leadership, teamwork, and event management skills.',
  ],
  stats: [
    { label: 'LeetCode Solved', value: '200+', numeric: 200, suffix: '+' },
    { label: 'CGPA at VIT Bhopal', value: '8.52', numeric: 8.52, decimals: 2, suffix: '' },
    { label: 'Certifications', value: '20', numeric: 20, suffix: '' },
    { label: 'Core Roles & Clubs', value: '3', numeric: 3, suffix: '' },
  ],
};

export const education = [
  {
    institution: 'Vellore Institute of Technology (VIT), Bhopal',
    location: 'Bhopal, Madhya Pradesh, India',
    degree: 'Bachelor of Technology in Computer Science',
    period: '2024 – Expected Sept. 2028',
    score: 'CGPA: 8.52 / 10',
    highlights: [
      'Core Member — Android Club (Event Management)',
      'Core Member — Marathi Club',
      'Strong foundation in DSA, OOPs, DBMS, CN, OS & Software Engineering',
    ],
  },
];

export const experiences = [
  {
    role: 'Virtual Intern — ServiceNow Program',
    org: 'ServiceNow University · SmartBridge · AICTE',
    period: 'Completed May 2026',
    location: 'Remote',
    type: 'Internship',
    points: [
      'Completed the AICTE-backed ServiceNow Virtual Internship covering Administration Fundamentals, Flows, Reports, and Automated Test Framework (ATF) Essentials.',
      'Explored Agentic AI concepts and completed CSA exam preparation.',
    ],
    badge: 'ID: SNU2024395',
    proofFile: asset('/assets/certs/service now.jpeg'),
  },
  {
    role: 'Virtual Intern',
    org: 'InternSpark',
    period: '2026',
    location: 'Remote',
    type: 'Internship',
    points: [
      'Completed a virtual internship focused on practical software development and industry-oriented technical skills.',
      'Delivered assigned tasks applying programming and problem-solving concepts in a collaborative environment.',
    ],
  },
  {
    role: 'Core Member — Event Management',
    org: 'Android Club · VIT Bhopal',
    period: 'Sep 2025 – Present',
    location: 'Bhopal, Madhya Pradesh',
    type: 'Leadership',
    points: [
      'Appointed to the Core Committee (Event Management department) for the 2025–26 tenure.',
      'Coordinate technical workshops, club events, and student engagement initiatives.',
    ],
    proofFile: asset('/assets/certs/Andriod Appiontment.jpeg'),
  },
  {
    role: 'Core Member',
    org: 'Marathi Club · VIT Bhopal',
    period: 'Sep 2026 – Present',
    location: 'Bhopal, Madhya Pradesh',
    type: 'Leadership',
    points: [
      'Contribute to planning and organizing cultural and community events across campus.',
    ],
  },
  {
    role: 'Managing Director',
    org: 'Aniket Sainik School',
    period: 'Apr 2025 – Present',
    location: 'Buldhana, Maharashtra, India',
    type: 'Leadership',
    points: [
      'Oversee operations, strategic planning, and organizational growth initiatives.',
      'Coordinate teams to maintain academic quality and institutional excellence.',
    ],
  },
];

export const projects = [
  {
    id: 'arogya-sahayak',
    title: 'Arogya Sahayak (HealthBot)',
    subtitle: 'AI-Powered Healthcare Assistant',
    date: 'July 2025',
    category: 'AI / Full Stack',
    featured: true,
    summary:
      'An AI healthcare assistant built for fast symptom-based guidance with multilingual voice accessibility and emergency support.',
    highlights: [
      'Achieved 85–90% prediction accuracy on symptom-based datasets.',
      'Optimized backend APIs to deliver responses in under 3 seconds.',
      'Implemented multilingual speech-to-text & text-to-speech, emergency assistance, mental wellness support, and doctor recommendations.',
    ],
    tech: ['Python', 'AI / ML', 'REST API', 'Speech-to-Text', 'Full Stack'],
    github: 'https://github.com/aniketgawai-05/Arogya-Sahayak-HealthBot',
    demo: null, // TODO: add live demo URL if available
  },
  {
    id: 'online-course-ms',
    title: 'Online Course Management System',
    subtitle: 'Backend REST API & Documentation',
    date: 'June 2026',
    category: 'Backend',
    featured: true,
    summary:
      'Production-style course management backend built with Spring Boot and MongoDB following clean layered architecture.',
    highlights: [
      'Developed scalable REST APIs using Spring Boot and MongoDB.',
      'Implemented clean Controller–Service–Repository architecture.',
      'Integrated Swagger/OpenAPI for interactive API testing and documentation.',
    ],
    tech: ['Java', 'Spring Boot', 'MongoDB', 'REST API', 'Swagger / OpenAPI'],
    github: 'https://github.com/aniketgawai-05/online-course-management-system',
    demo: null, // TODO: add live demo URL if available
  },
  {
    id: 'open-source-audit',
    title: 'The Open Source Audit',
    subtitle: 'Linux & Bash Auditing Toolkit',
    date: 'Feb 2026',
    category: 'Systems & CLI',
    featured: true,
    summary:
      'A suite of automated Bash scripts for inspecting Linux system identity, packages, permissions, logs, and open-source compliance.',
    highlights: [
      'Built 5 Bash scripts covering system identity, packages, permissions, logs, and configuration audits.',
      'Implemented CLI monitoring and log analysis utilities.',
      'Documented Git workflows, GPL v2 licensing, and open-source principles.',
    ],
    tech: ['Bash', 'Linux', 'Git', 'Shell Scripting', 'Open Source'],
    github: 'https://github.com/aniketgawai-05/Oss',
    demo: null,
  },
  {
    id: 'lane-detector',
    title: 'Lane Detector',
    subtitle: 'Computer Vision Project',
    date: 'GitHub Repo',
    category: 'AI / Full Stack',
    featured: false,
    summary:
      'Road lane detection repository exploring image processing and computer vision techniques.',
    highlights: ['Source code and implementation details available on GitHub.'],
    tech: ['Computer Vision', 'Python'],
    github: 'https://github.com/aniketgawai-05/Lane-detector',
    demo: null,
  },
  {
    id: 'gramverse-ai',
    title: 'Gramverse AI',
    subtitle: 'Collaborative Project',
    date: 'GitHub Collab',
    category: 'AI / Full Stack',
    featured: false,
    summary:
      'Collaborative AI repository (vani2009/gramverse-ai) focused on intelligent digital solutions.',
    highlights: ['Explore the collaborative source code directly on GitHub.'],
    tech: ['AI', 'Collaboration'],
    github: 'https://github.com/vani2009/gramverse-ai',
    demo: null,
  },
  {
    id: 'uptoskill',
    title: 'UptoSkill',
    subtitle: 'GitHub Repository',
    date: 'GitHub Repo',
    category: 'Backend',
    featured: false,
    summary: 'Personal project repository hosted on GitHub under aniketgawai-05/UptoSkill.',
    highlights: ['Explore the source code directly on GitHub.'],
    tech: ['Web Dev', 'GitHub'],
    github: 'https://github.com/aniketgawai-05/UptoSkill',
    demo: null,
  },
  {
    id: 'svh-renewable',
    title: 'SVH Hybrid Renewable Energy',
    subtitle: 'Collaborative Project',
    date: 'GitHub Collab',
    category: 'Systems & CLI',
    featured: false,
    summary: 'Collaborative repository exploring hybrid renewable energy solutions.',
    highlights: ['Explore the repository on GitHub (udayraj-rgb/SVH-HYBRID-RENEWABLE-ENERGY-).'],
    tech: ['Collaboration', 'GitHub'],
    github: 'https://github.com/udayraj-rgb/SVH-HYBRID-RENEWABLE-ENERGY-',
    demo: null,
  },
];

export const skillGroups = [
  {
    category: 'Languages',
    skills: ['Java', 'C++', 'Python', 'JavaScript', 'Bash'],
  },
  {
    category: 'Backend & APIs',
    skills: ['Spring Boot', 'REST APIs', 'Node.js', 'Swagger / OpenAPI'],
  },
  {
    category: 'Frontend',
    skills: ['HTML5', 'CSS3', 'JavaScript', 'React JS', 'Tailwind CSS'],
  },
  {
    category: 'Databases',
    skills: ['MongoDB', 'MySQL', 'PostgreSQL', 'Redis'],
  },
  {
    category: 'Cloud & DevOps',
    skills: ['AWS (EC2, S3, IAM)', 'Docker', 'GitHub Actions', 'Maven'],
  },
  {
    category: 'Tools & Fundamentals',
    skills: [
      'Git & GitHub',
      'Linux',
      'IntelliJ IDEA',
      'VS Code',
      'DSA',
      'OOPs',
      'DBMS',
      'CN & OS',
    ],
  },
];

export const certifications = [
  {
    title: 'Oracle Certified Foundations Associate — Java',
    issuer: 'Oracle University',
    date: 'July 2026',
    category: 'Core',
    credentialId: '103490261JAVA8OJA',
    badge: 'Certified',
    file: asset('/assets/certs/Oracle Certificate.pdf'),
  },
  {
    title: 'MongoDB Associate Database Administrator',
    issuer: 'FACE Prep · Certification Course',
    date: 'May–June 2026 (Issued July 2026)',
    category: 'Core',
    score: '77 / 100',
    badge: 'Certified',
    file: asset('/assets/certs/mongodb-associate-dba.pdf'),
  },
  {
    title: 'ServiceNow Certified System Administrator (CSA)',
    issuer: 'ServiceNow',
    date: 'Listed on Resume',
    category: 'Core',
    badge: 'Certified',
    file: null, // TODO: share file if you want preview
  },
  {
    title: 'Introduction to Internet of Things',
    issuer: 'NPTEL · IIT Kharagpur',
    date: 'Jul–Oct 2026',
    category: 'Cloud & Systems',
    score: '79% · Elite + Silver',
    credentialId: 'NPTEL26CS161MANUAL0015138',
    badge: 'Elite + Silver',
    file: asset('/assets/certs/IOT Nptel.jpeg'),
  },
  {
    title: 'Marketing Analytics',
    issuer: 'NPTEL · IIT Kharagpur',
    date: 'Jan–Apr 2026',
    category: 'AI & Data',
    score: '81% · Elite + Silver',
    credentialId: 'NPTEL26MG33S952401608',
    badge: 'Elite + Silver',
    file: asset('/assets/certs/Marketing Nptel.jpeg'),
  },
  {
    title: 'Cloud Computing',
    issuer: 'NPTEL · IIT Kharagpur',
    date: 'Jan–Apr 2025',
    category: 'Cloud & Systems',
    score: '64% · Elite',
    credentialId: 'NPTEL25CS11S941500120',
    badge: 'Elite',
    file: asset('/assets/certs/Cloud Computing Certificate.pdf'),
  },
  {
    title: 'The Bits and Bytes of Computer Networking',
    issuer: 'Google · Coursera',
    date: 'Nov 2025',
    category: 'Cloud & Systems',
    credentialId: 'INKDCIMD587Y',
    verifyUrl: 'https://coursera.org/verify/INKDCIMD587Y',
    file: asset('/assets/certs/Coursera Certificate.pdf'),
  },
  {
    title: 'AWS Solutions Architecture Job Simulation',
    issuer: 'AWS · Forage',
    date: 'Jan 2026',
    category: 'Cloud & Systems',
    credentialId: 'Fj5YG4twB5BNATLPx',
    file: asset('/assets/certs/Fodrage completion_certificate.pdf'),
  },
  {
    title: 'ServiceNow Virtual Internship Program',
    issuer: 'ServiceNow · SmartBridge · AICTE',
    date: 'May 2026',
    category: 'Core',
    credentialId: 'SNU2024395',
    file: asset('/assets/certs/service now.jpeg'),
  },
  {
    title: 'Programming in Java',
    issuer: 'Vityarthi · VIT Bhopal',
    date: 'Nov 2025',
    category: 'Core',
    credentialId: 'X4HW9PgaYOBs',
    file: asset('/assets/certs/Java Vityarthi certificate.png'),
  },
  {
    title: 'Fundamentals of AI and ML',
    issuer: 'Vityarthi · VIT Bhopal',
    date: 'Apr 2025',
    category: 'AI & Data',
    file: asset('/assets/certs/vityarthi-ai-ml.jpg'),
  },
  {
    title: 'Python Essentials',
    issuer: 'Vityarthi · VIT Bhopal',
    date: 'Dec 2024',
    category: 'Core',
    file: asset('/assets/certs/vityarthi-python.jpg'),
  },
  {
    title: 'Bring AI to Work Workshop',
    issuer: 'Google Workspace',
    date: 'June 2025',
    category: 'AI & Data',
    file: asset('/assets/certs/google workspace certificate.pdf'),
  },
  {
    title: 'Get Started with Databricks for Generative AI',
    issuer: 'Simplilearn SkillUP',
    date: 'July 2025',
    category: 'AI & Data',
    credentialId: '8560797',
    file: asset('/assets/certs/Databricks Certificate.pdf'),
  },
  {
    title: 'Prompt Engineering with GitHub Copilot',
    issuer: 'Simplilearn SkillUP',
    date: 'July 2025',
    category: 'AI & Data',
    credentialId: '8588006',
    file: asset('/assets/certs/Github certificte.pdf'),
  },
  {
    title: 'Basics of Data Structures and Algorithms',
    issuer: 'Simplilearn SkillUP',
    date: 'Sept 2025',
    category: 'Core',
    credentialId: '9017793',
    file: asset('/assets/certs/DSA Certificate.pdf'),
  },
  {
    title: 'Introduction to Cyber Security',
    issuer: 'Simplilearn SkillUP',
    date: 'July 2025',
    category: 'Cloud & Systems',
    credentialId: '8593773',
    file: asset('/assets/certs/cyber security certificate.pdf'),
  },
  {
    title: 'MATLAB Onramp (100% Completed)',
    issuer: 'MathWorks Training Services',
    date: 'Aug 2024',
    category: 'AI & Data',
    file: asset('/assets/certs/MATLAB..pdf'),
  },
  {
    title: 'CTRL+LOL — Meme Competition (AdVITya 2026)',
    issuer: 'Stats-O-Locked Club · VIT Bhopal',
    date: '2026',
    category: 'Campus & Events',
    badge: 'Participation',
    file: asset('/assets/certs/ctrl-lol-advitya-2026.jpg'),
  },
  {
    title: 'MATLAB Verse: Nextwave Hackathon',
    issuer: 'Linpack Club · VIT Bhopal',
    date: 'Dec 2024',
    category: 'Campus & Events',
    badge: 'Participation',
    file: asset('/assets/certs/matlab-verse-hackathon.jpg'),
  },
];

export const achievements = [
  {
    title: '200+ LeetCode Problems',
    detail: 'Consistent problem solving across Data Structures & Algorithms.',
    tag: 'DSA',
  },
  {
    title: 'Flipkart GRID 8.0 — Round 1 Cleared',
    detail: 'Shortlisted after Screening Round (Candidate ID: 633063).',
    tag: 'Competition',
    proofFile: asset('/assets/certs/FlipKart grid.jpeg'),
  },
  {
    title: 'JEE Advanced 2024 Merit Award',
    detail: 'Recognized by Narayana for success in JEE Advanced 2024.',
    tag: 'Academic',
    proofFile: asset('/assets/certs/jee-merit-award.jpg'),
  },
  {
    title: 'MATLAB Verse: Nextwave Hackathon',
    detail: 'Participated in the 2-day hackathon organized by Linpack Club, VIT Bhopal (Dec 2024).',
    tag: 'Hackathon',
    proofFile: asset('/assets/certs/matlab-verse-hackathon.jpg'),
  },
];
