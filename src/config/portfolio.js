export const portfolioData = {
  personal: {
    name: 'Himanshu Nikam',
    title: 'Software Engineer',
    tagline: 'Final-year CSE student building full-stack and AI products.',
    summary: 'I am a 7th-semester Computer Science student at CMR Institute of Technology, Bengaluru. I build and ship full-stack web products and practical AI tools — from a live AI marketing product to a guarded checkout agent. Open to software engineering internships and new-graduate roles (remote, hybrid, or onsite).',
    bio: '7th-semester CSE undergraduate who builds full-stack products end to end and ships interactive tools people can actually use. Hacktoberfest 2026 Completionist++ — 1 of 503 out of 115,385 participants worldwide. Meta PyTorch OpenEnv Finalist — Top 800 of 31,000+ teams. III Place, DSA Hackathon. Open to remote, hybrid, and onsite software development roles.',
    email: 'himanshunikam1817@gmail.com',
    location: 'Bengaluru, Karnataka',
    // No resume PDF in repo yet. Owner: add public/resume.pdf, then set resumeUrl to '/resume.pdf'.
    // Null keeps every resume action hidden instead of linking to a 404.
    resumeUrl: null
  },
  socials: [
    { name: 'GitHub', url: 'https://github.com/neoquantx', icon: 'Github' },
    { name: 'LinkedIn', url: 'https://www.linkedin.com/in/himanshu-nikam-2aa40b247/', icon: 'Linkedin' },
    { name: 'LeetCode', url: 'https://leetcode.com/u/Himanshu_1817/', icon: 'Code2' },
    { name: 'Email', url: 'mailto:himanshunikam1817@gmail.com', icon: 'Mail' }
  ],
  projects: [
    {
      id: 1,
      title: 'SyncSocio',
      description: 'An autonomous AI marketing agency for every business — content planning, AI-generated creatives, auto-publishing to Instagram and Facebook, DM automation and lead generation with billing, all from one dashboard.',
      techStack: ['React + Vite', 'Node.js + Express', 'Python FastAPI', 'AI Agents', 'Auto-Publishing', 'Docker'],
      formula: 'Re·Nd·Py·AI·Pub·Dk',
      github: 'https://github.com/deltay-deltax/SyncSocio---Autonomous-Digital-Marketing-for-Every-Business',
      live: 'https://syncsocio.com',
      year: '2026',
      status: 'Live',
      featured: true,
      outcome: 'One dashboard replaces a small marketing team for local businesses.',
      problem: 'Small businesses cannot hire an agency, yet need consistent social content, replies and leads every week.',
      built: ['4-service system: React dashboard + admin, Express API, Python FastAPI agents', 'Agents plan content, generate creatives, schedule and auto-publish', 'DM automation + lead capture with billing wired in'],
      proof: ['Live product at syncsocio.com', 'Publishes to Instagram + Facebook from one queue', '2nd place, Think Build Showcase 2026 (CMRIT)'],
      simLabel: 'Try the campaign demo',
      preview: 'https://syncsocio.com',
      architecture: ['React dashboard + admin UI for planning and review', 'Express API for accounts, billing and the publishing queue', 'Python FastAPI agents that plan content, generate creatives and schedule posts', 'Publishing integrations for Instagram and Facebook; DM automation captures leads'],
      contribution: 'Team project (repo under deltay-deltax). My work: dashboard flows, Express API and agent service integration. Presented as Velocity-Agent at Think Build Showcase (2nd place).',
      category: 'ai agency'
    },
    {
      id: 2,
      title: 'Payment Checkout Agent',
      description: 'A bounded, explainable AI checkout agent with dynamic negotiation and hard guardrails. Every decision returns a human-readable reason, writes to an audit log first, and external agents can transact via MCP.',
      techStack: ['Python', 'Gemini 2.5', 'MCP Server', 'Guardrails', 'Audit Log', 'Agentic Commerce'],
      formula: 'Py·Ge·MCP·Grd·Log·Ag',
      github: 'https://github.com/neoquantx/Razorpay_buildathon',
      live: null,
      year: '2026',
      status: 'Open source',
      outcome: 'An AI seller that can negotiate — and can be stopped, audited and overruled.',
      problem: 'Checkout agents that can spend money need hard limits, reasons for every decision, and an instant off-switch.',
      built: ['Gemini agent loop with bounded tools — it never calls payments directly', 'Policy engine: Rs.2000 cap, negotiation floor, confirm band, revocation flag', 'MCP server so external agents (e.g. Claude Desktop) can browse and buy'],
      proof: ['Every decision writes a reason + audit line before payment', 'Price-tamper check blocks manipulated amounts', 'Try it: type faildemo in the demo to see graceful failure'],
      simLabel: 'Try the checkout demo',
      architecture: ['Gemini agent loop with bounded tools — the model never calls payments directly', 'Policy engine enforces the Rs.2000 cap, negotiation floor, confirm band and revocation flag', 'Audit log written before any payment decision takes effect', 'MCP server lets external agents browse and transact under the same guardrails'],
      contribution: 'Designed the guardrail policy and audit-first flow; built the agent loop and MCP server.',
      category: 'ai agents'
    },
    {
      id: 3,
      title: 'Simmer — Fridge to Recipe',
      description: 'Snap your fridge, get exactly 3 home-kitchen recipes ranked by fewest extra items to buy. One local model reads the photo and writes the recipes — photos never leave your machine. Try 3 meals free, then Rs.99/year.',
      techStack: ['React PWA', 'FastAPI', 'Ollama Gemma 3 4B', 'MongoDB Atlas', 'Camera API', 'Recipe Box'],
      formula: 'PWA·FAp·Ge·Mg·Cam·Bx',
      github: 'https://github.com/neoquantx/simmer',
      live: 'https://simmer-xi-three.vercel.app/',
      preview: 'https://simmer-xi-three.vercel.app/',
      year: '2026',
      status: 'Live',
      outcome: 'Dinner decided from what is already in the fridge — in one photo.',
      problem: 'The daily "what should we eat?" needs an answer based on actual ingredients, with almost no extra shopping.',
      built: ['React PWA + FastAPI; one local Gemma 3 4B model reads the photo and writes recipes', 'Exactly 3 recipes, ranked by fewest extra items to buy', 'Pantry memory, meal slots and a recipe box — no account needed'],
      proof: ['Fridge photos never go to a paid API (runs on Ollama)', 'Free trial counted server-side: 3 meals, then Rs.99/year', 'Photo check rejects non-food images instead of inventing groceries'],
      simLabel: 'Try the recipe demo',
      architecture: ['React PWA captures the fridge photo on-device', 'FastAPI service runs one local Gemma 3 4B model (Ollama) for vision + recipes', 'Recipes ranked by fewest extra items to buy; pantry and meal slots stored server-side', 'Free-trial count enforced server-side (3 meals, then Rs.99/year)'],
      contribution: 'Built the PWA, API and ranking logic; chose local inference so photos never leave the machine.',
      category: 'ai product'
    },
    {
      id: 4,
      title: 'RoastMyResume',
      description: 'Brutally honest AI career coach — Gen-Z roast, 4-second recruiter test, 0-100 rejection-risk score, JD match with missing-keyword gaps, one-click AI rewrite and interview-question prediction.',
      techStack: ['Python', 'Streamlit', 'Ollama Llama 3.2', 'ATS Parser', 'Plotly Charts', 'JD Match'],
      formula: 'Py·St·Ll·ATS·Pl·JD',
      github: 'https://github.com/neoquantx/RoastMyResume',
      live: null,
      year: '2026',
      status: 'Open source',
      outcome: 'The honest feedback a friend will not give — with the fix attached.',
      problem: 'Candidates get polite, useless resume feedback while recruiters decide in about 4 seconds.',
      built: ['Streamlit app on local Ollama Llama 3.2 — resumes stay on the machine', 'Roast, 4-second test, 0-100 rejection-risk score and JD keyword gaps', 'AI rewrite per section plus predicted interview questions'],
      proof: ['Section-by-section scores with Plotly charts', 'JD match shows the exact missing ATS keywords', 'Optional voice roast (ElevenLabs TTS)'],
      simLabel: 'Try the roast demo',
      architecture: ['Streamlit app parses the resume (ATS-style sections and keywords)', 'Local Ollama Llama 3.2 generates roast, rewrite and interview questions', 'Deterministic scoring combines section checks with JD keyword gaps', 'Plotly charts present section scores; optional ElevenLabs voice roast'],
      contribution: 'Built the parser, scoring and JD-match logic; resumes stay on the local machine by design.',
      category: 'ai tool'
    }
  ],
  skills: [
    // Frontend
    { name: 'HTML/CSS', category: 'Frontend' },
    { name: 'JavaScript', category: 'Frontend' },
    { name: 'React.js', category: 'Frontend' },
    { name: 'Tailwind CSS', category: 'Frontend' },

    // Backend
    { name: 'Node.js', category: 'Backend' },
    { name: 'Express.js', category: 'Backend' },
    { name: 'REST APIs', category: 'Backend' },

    // Machine Learning & AI
    { name: 'Python', category: 'ML & AI' },
    { name: 'PyTorch', category: 'ML & AI' },
    { name: 'Scikit-learn', category: 'ML & AI' },
    { name: 'Neural Networks', category: 'ML & AI' },
    { name: 'Computer Vision', category: 'ML & AI' },
    { name: 'Model Training', category: 'ML & AI' },

    // Mobile Development
    { name: 'React Native', category: 'Mobile' },
    { name: 'Expo', category: 'Mobile' },
    { name: 'Mobile UI/UX', category: 'Mobile' },

    // Databases & Cloud
    { name: 'MongoDB', category: 'Cloud & DB' },
    { name: 'Firebase', category: 'Cloud & DB' },
    { name: 'SQL', category: 'Cloud & DB' },
    { name: 'Supabase', category: 'Cloud & DB' },

    // DevOps & Deployment
    { name: 'Git/GitHub', category: 'DevOps' },
    { name: 'CI/CD Pipelines', category: 'DevOps' },
    { name: 'Docker', category: 'DevOps' },

    // Core Engineering
    { name: 'Java', category: 'Core' },
    { name: 'C', category: 'Core' },
    { name: 'DSA', category: 'Core' },
    { name: 'OS Concepts', category: 'Core' },
  ],
  timeline: [
    { year: '2026', event: 'Hacktoberfest 2026 Completionist++', description: '1 of 503 out of 115,385 participants, MLH x DEV (Oct 11, 2026) — 27 of 29 stickers', type: 'achievement' },
    { year: '2026', event: 'Hacktoberfest 2026 Completionist', description: 'Open-source completion, MLH x DEV (Oct 9, 2026)', type: 'achievement' },
    { year: '2026', event: 'Cognizant Technoverse Hackathon', description: 'Cognizant India Technoverse Hackathon 2026', type: 'achievement' },
    { year: '2026', event: 'Think Build Showcase — 2nd Place', description: 'Velocity-Agent mini-project exhibition, CMRIT (Apr 30, 2026)', type: 'achievement' },
    { year: '2026', event: 'MLOps End-to-End Workshop', description: '6-day hands-on workshop, CSE CMRIT (Apr 20–25, 2026)', type: 'certification' },
    { year: '2026', event: 'Meta PyTorch — Top 800 Finalist', description: 'Finalist card, 31,000+ teams, Meta OpenEnv x Scaler, Bengaluru (Apr 25–26, 2026)', type: 'achievement' },
    { year: '2026', event: 'Meta PyTorch — Round 1 Qualified', description: 'Qualified Round 1, Meta PyTorch OpenEnv x Scaler (Apr 25–26, 2026)', type: 'achievement' },
    { year: '2026', event: 'Codestorm 2026 AI Hackathon', description: 'AI hackathon by Unlox at CMRIT (Apr 1, 2026)', type: 'achievement' },
    { year: '2026', event: 'Mega Hackathon — BMSCE', description: 'Protocol Club x Team Codelocked, B.M.S. College (Mar 13–14, 2026)', type: 'achievement' },
    { year: '2026', event: 'SQL (Basic) — HackerRank', description: 'Passed HackerRank skill certification test (Feb 21, 2026)', type: 'certification' },
    { year: '2025', event: 'ML for All — Coursera', description: 'Machine Learning for All, University of London, Coursera (Oct 27, 2025)', type: 'certification' },
    { year: '2025', event: 'DSA Hackathon — III Place Win', description: '6-hour DSA Hackathon III Place, Team byte_X, CSE CMRIT (Sep 10, 2025)', type: 'achievement' },
    { year: '2025', event: 'Internal SIH-2025 — CMRIT', description: 'Internal SIH-2025 participation, CMRIT (Sep 24–25, 2025)', type: 'achievement' },
    { year: '2025', event: 'Foundation of AI and ML — Udemy', description: 'Foundation of AI and Machine Learning, Udemy (May 11, 2025)', type: 'certification' },
    { year: '2025', event: 'Lead Coordinator — Cultura', description: 'Led RARE Club Events at Annual Techno-Cultural Fest', type: 'leadership' },
    { year: '2024', event: 'Java Basics — MindLuster', description: 'Java Basics for Beginners, 75 hours, MindLuster (Dec 2, 2024)', type: 'certification' },
    { year: '2024', event: 'Internal SIH — Preliminary Round', description: 'Internal hackathon preliminary for SIH 2024, CMRIT (Sep 5, 2024)', type: 'achievement' },
    { year: '2024', event: 'RARE Club Technical Team', description: 'Technical Team Member at CMRIT', type: 'activity' },
    { year: '2023', event: 'Complete Python Developer — Udemy', description: 'Complete Python Developer 2023: Zero to Mastery, 31 hours, Udemy (Dec 27, 2023)', type: 'certification' },
    { year: '2023', event: 'Started B.E. in CSE', description: 'CMR Institute of Technology, Bengaluru — CGPA: 8.43', type: 'education' },
    { year: '2022', event: '12th Grade — 90.2%', description: 'Vanita Public School, Varanasi', type: 'education' },
  ],
  certifications: [
    { name: 'Hacktoberfest 2026 Completionist++', issuer: 'Hacktoberfest (MLH x DEV)', date: 'October 2026', file: '/certificates/hacktoberfest-2026-completionist-plus-plus-certificate-2026.png' },
    { name: 'Hacktoberfest 2026 Completionist', issuer: 'Hacktoberfest (MLH x DEV)', date: 'October 2026', file: '/certificates/hacktoberfest-2026-completionist-certificate-2026.png' },
    { name: 'SQL (Basic)', issuer: 'HackerRank', date: 'February 2026', file: '/certificates/HackerRank-SQL-Basic.png' },
    { name: 'Machine Learning for All', issuer: 'Coursera — University of London', date: 'October 2025', file: '/certificates/Coursera-ML-for-All.png' },
    { name: 'Foundation of AI and Machine Learning', issuer: 'Udemy', date: 'May 2025', file: '/certificates/Udemy-Foundation-AI-ML.png' },
    { name: 'Java Basics for Beginners', issuer: 'MindLuster', date: 'December 2024', file: '/certificates/Mindluster-Java-Basics.png' },
    { name: 'Complete Python Developer 2023: Zero to Mastery', issuer: 'Udemy', date: 'December 2023', file: '/certificates/Udemy-Complete-Python.png' }
  ],
  hackathons: [
    {
      id: 'hacktoberfest-2026-plus-plus',
      category: 'certificates',
      title: 'Hacktoberfest 2026 Completionist++',
      role: 'Completionist++',
      description: 'Top-tier open-source completion under MLH x DEV (DigitalOcean presenting partner). 1 of 503 Completionist++ out of 115,385 participants worldwide. Finished with 27 of 29 stickers.',
      tags: ['Open Source', 'MLH', 'DEV'],
      certificate_url: '/certificates/hacktoberfest-2026-completionist-plus-plus-certificate-2026.png',
      date: 'October 2026'
    },
    {
      id: 'hacktoberfest-2026-completionist',
      category: 'certificates',
      title: 'Hacktoberfest 2026 Completionist',
      role: 'Completionist',
      description: 'Open-source completion under MLH x DEV (DigitalOcean presenting partner) on October 9, 2026. Stepping stone to Completionist++ two days later.',
      tags: ['Open Source', 'MLH', 'DEV'],
      certificate_url: '/certificates/hacktoberfest-2026-completionist-certificate-2026.png',
      date: 'October 2026'
    },
    {
      id: 'hacktoberfest-2026-sticker-book',
      category: 'beyond',
      title: 'Hacktoberfest 2026 Sticker Book (27/29)',
      role: 'Collector',
      description: 'Hacktoberfest 26 sticker book showing 27 of 29 stickers earned. Visual proof of breadth across merged contributions.',
      tags: ['Open Source', 'MLH', 'DEV'],
      certificate_url: '/certificates/hacktoberfest-2026-sticker-book.png',
      date: 'October 2026'
    },
    {
      id: 'cognizant-technoverse-2026',
      category: 'hackathons',
      title: 'Cognizant Technoverse Hackathon 2026',
      role: 'Participant',
      description: 'Corporate hackathon by Cognizant India. MNC-backed problem solving under enterprise constraints.',
      tags: ['Enterprise', 'Problem Solving'],
      certificate_url: '/certificates/participation-cert-ce2f3837.png',
      date: '2026'
    },
    {
      id: 'showcase-2026',
      category: 'hackathons',
      title: 'Think Build Showcase 2026 — 2nd Place',
      role: '2nd Place',
      description: 'Second place in the VI Semester college mini-project exhibition at CMRIT (April 30, 2026). Presented "Velocity-Agent as a Service — Autonomous Digital Marketing for Every Business" under Ms Pooja Goud.',
      tags: ['2nd Place', 'Mini-Project', 'Innovation'],
      certificate_url: '/certificates/Second-Himanshu-Nikam-Showcase.png',
      date: 'April 2026'
    },
    {
      id: 'mlops-workshop-2026',
      category: 'workshops',
      title: 'MLOps End-to-End Workshop (6 Days, CMRIT)',
      role: 'Participant',
      description: '6-day hands-on workshop on MLOps workflow from model development to deployment. Organized by CSE, CMR Institute of Technology (April 20–25, 2026).',
      tags: ['MLOps', 'Deployment', 'Python'],
      certificate_url: '/certificates/Himanshu Nikam_Workshop.png',
      date: 'April 2026'
    },
    {
      id: 'meta-pytorch-finalist-2026',
      category: 'hackathons',
      title: 'Meta PyTorch OpenEnv — Top 800 Finalist',
      role: 'Finalist',
      description: 'Made it to the finale. Out of 31,000+ registered teams, team reached the top 800 finalists at Meta OpenEnv x Scaler, Bengaluru (April 25–26).',
      tags: ['PyTorch', 'Machine Learning', 'AI'],
      certificate_url: '/certificates/FinalistCard-Top800-Finalist.png',
      date: 'April 2026'
    },
    {
      id: 'meta-pytorch-round1-2026',
      category: 'hackathons',
      title: 'Meta PyTorch OpenEnv — Round 1 Qualified',
      role: 'Round 1 Qualified',
      description: 'Qualified Round 1 of the Meta PyTorch OpenEnv Hackathon x Scaler School of Technology (April 25–26, 2026) for strong technical proficiency.',
      tags: ['PyTorch', 'Machine Learning', 'AI'],
      certificate_url: '/certificates/FinalistCard_Himanshu Nikam.png',
      date: 'April 2026'
    },
    {
      id: 'codestorm-2026',
      category: 'hackathons',
      title: 'Codestorm 2026 — AI Hackathon (Unlox, CMRIT)',
      role: 'Participant',
      description: 'AI hackathon by Unlox at CMRIT (April 1, 2026). Practical exposure to AI-powered learning systems and professional work environments.',
      tags: ['AI', 'Problem Solving'],
      certificate_url: '/certificates/Himanshu Nikam-Codestorm.png',
      date: 'April 2026'
    },
    {
      id: 'mega-hackathon-2026',
      category: 'hackathons',
      title: 'Mega Hackathon 2026 — B.M.S. College (Protocol Club)',
      role: 'Participant',
      description: 'Two-day mega hackathon hosted by Protocol Club with Team Codelocked at B.M.S. College of Engineering, Bengaluru (March 13–14, 2026).',
      tags: ['Problem Solving', 'Teamwork'],
      certificate_url: '/certificates/Himanshu Nikam-Mega-Hackathon.png',
      date: 'March 2026'
    },
    {
      id: 'sql-basic-2026',
      category: 'certificates',
      title: 'SQL (Basic) — HackerRank',
      role: 'Certified',
      description: 'Passed the HackerRank SQL (Basic) skill certification test (February 21, 2026). ID: 920COC27EC05.',
      tags: ['SQL', 'HackerRank', 'Certification'],
      certificate_url: '/certificates/HackerRank-SQL-Basic.png',
      date: 'February 2026'
    },
    {
      id: 'coursera-ml-2025',
      category: 'certificates',
      title: 'Machine Learning for All — Coursera',
      role: 'Certified',
      description: 'Machine Learning for All, University of London via Coursera (October 27, 2025). Prof Marco Gillies.',
      tags: ['Machine Learning', 'Coursera', 'Certification'],
      certificate_url: '/certificates/Coursera-ML-for-All.png',
      date: 'October 2025'
    },
    {
      id: 'dsa-win-2025',
      category: 'hackathons',
      title: 'DSA Hackathon — III Place Win (CMRIT)',
      role: 'III Place',
      description: 'Won III Place in the 6-hour Data Structures and Algorithms Hackathon, CSE CMRIT (September 10, 2025). Team byte_X, USN 1CR23CS070, WIN03/0003.',
      tags: ['Algorithms', 'Data Structures', 'Win'],
      certificate_url: '/certificates/DSA-Hackathon-III-Place.png', // clean-path copy; original Screenshot file kept untouched on disk
      date: 'September 2025'
    },
    {
      id: 'udemy-ai-2025',
      category: 'certificates',
      title: 'Foundation of AI and Machine Learning — Udemy',
      role: 'Certified',
      description: 'Foundation of AI and Machine Learning, Udemy (May 11, 2025). Instructors Irlon Terblanche, Peter Alkema.',
      tags: ['AI', 'Machine Learning', 'Certification'],
      certificate_url: '/certificates/Udemy-Foundation-AI-ML.png',
      date: 'May 2025'
    },
    {
      id: 'vyuhatech-2025',
      category: 'hackathons',
      title: 'Vyuhatech Hackathon 2025',
      role: 'Participant',
      description: 'Intense technical hackathon focused on modern web and cloud technologies. Prototyped full-stack applications.',
      tags: ['Web Dev', 'Rapid Prototyping'],
      certificate_url: null,
      date: '2025'
    },
    {
      id: 'sih-2025',
      category: 'hackathons',
      title: 'Internal SIH-2025 — CMRIT',
      role: 'Participant',
      description: 'Internal SIH-2025 at CMRIT (September 24–25, 2025). 3rd year CSE, USN 1CR23CS070. Organized under MoE Innovation Cell / Smart India Hackathon 2025.',
      tags: ['Full Stack', 'System Design', 'SIH'],
      certificate_url: '/certificates/SIH-2025-Internal.png',
      date: 'September 2025'
    },
    {
      id: 'java-mindluster-2024',
      category: 'certificates',
      title: 'Java Basics for Beginners — MindLuster',
      role: 'Certified',
      description: 'Java Basics for Beginners, 75 hours, MindLuster (December 2, 2024). Certified No. 111b8452.',
      tags: ['Java', 'Certification', 'Backend'],
      certificate_url: '/certificates/Mindluster-Java-Basics.png',
      date: 'December 2024'
    },
    {
      id: 'sih-2024-internal',
      category: 'hackathons',
      title: 'Internal SIH 2024 — Preliminary Round (CMRIT)',
      role: 'Participant',
      description: 'Internal hackathon at CMRIT as the preliminary round for Smart India Hackathon 2024 (MoE Innovation Cell, September 5, 2024).',
      tags: ['Problem Solving', 'Teamwork', 'Innovation'],
      certificate_url: '/certificates/Internal SIH Certificates 2024.png',
      date: 'September 2024'
    },
    {
      id: 'python-udemy-2023',
      category: 'certificates',
      title: 'Complete Python Developer — Udemy',
      role: 'Certified',
      description: 'Complete Python Developer in 2023: Zero to Mastery, 31 hours, Udemy (December 27, 2023). Instructor Andrei Neagoie.',
      tags: ['Python', 'Certification', 'Programming'],
      certificate_url: '/certificates/Udemy-Complete-Python.png',
      date: 'December 2023'
    }
  ]
};
