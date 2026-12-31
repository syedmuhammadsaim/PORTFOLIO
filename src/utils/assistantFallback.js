const WHATSAPP_URL = 'https://wa.me/923378034564?text=Hello%2C%20I%20visited%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20development%20project.';

const SKILLS = {
  Frontend: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap', 'React'],
  Backend: ['C#', 'ASP.NET Core', '.NET', 'PHP', 'Python'],
  Database: ['SQL Server', 'SSMS', 'MySQL'],
  'AI Development': ['AI Agents', 'Generative AI', 'Prompt Engineering', 'AI Automation', 'LLM Integration'],
};

const EDUCATION = [
  'Intermediate at Karachi Institute (Intermediate Education - 12th Year, Result Awaited, In Progress)',
  'Diploma at Aptech Learning - Main Branch Karachi (ACCP AI Diploma - Advanced Certificate in Computer Programming, Currently Developing)',
];

const CERTIFICATIONS = [
  'C# (C Sharp) Skill Certificate by HackerRank',
  'SQL Skill Certificate by HackerRank',
  'Google Developer Program - Level 2 Member by Google',
];

const PROJECTS = [
  {
    name: 'NGEOS',
    summary: 'NGO and welfare platform built with ASP.NET Core MVC (.NET 10), Entity Framework Core, and SQL Server. It has charity campaigns, a Zakat calculator, online donations with PDF receipts, Google OAuth sign-in, and an admin portal.',
    tech: 'ASP.NET Core MVC (.NET 10), C#, Entity Framework Core, SQL Server, Python FastAPI, Groq, Gemini AI, SignalR, Bootstrap 5, Google OAuth',
    live: 'https://ngeos.runasp.net',
    github: 'https://github.com/syedmuhammadsaim/NGEOS',
  },
  {
    name: 'CODE-SCOPE',
    summary: 'ZIP and GitHub project analyzer built with Python and FastAPI. It counts files, lines of code and comments for 35+ languages, detects dependencies and hardcoded secrets, scores code quality, and exports PDF and JSON reports.',
    tech: 'Python 3.10+, FastAPI, Uvicorn, Jinja2, Chart.js, Docker, Railway',
    live: 'https://code-scope-production.up.railway.app/',
    github: 'https://github.com/syedmuhammadsaim/CODE-SCOPE',
  },
  {
    name: 'MAP-MIND',
    summary: 'AI diagram workspace built with React 19 and ASP.NET Core Web API (.NET 10). It generates six diagram types with Gemini AI, edits them on a canvas, works as an installable PWA, and exports PNG, SVG, PDF and JSON.',
    tech: 'React 19, Vite, ASP.NET Core Web API (.NET 10), C#, Entity Framework Core, SQLite, SQL Server, Gemini AI, Docker, PWA',
    live: 'https://map-mind-production.up.railway.app/',
    github: 'https://github.com/syedmuhammadsaim/MAP-MIND',
  },
  {
    name: 'AIDEN',
    summary: 'Multi-provider AI chat assistant built with React 19 and Firebase. It uses Google Gemini first with automatic Groq and OpenRouter fallback, streaming replies, Google sign-in, and cloud-synced chat history with incognito mode.',
    tech: 'React 19, JavaScript, Firebase Hosting, Google Authentication, Firestore, Gemini AI, Groq, OpenRouter',
    live: 'https://aiden-76b0b.web.app',
    github: 'https://github.com/syedmuhammadsaim/AIDEN',
  },
  {
    name: 'RYDER-CALLIX',
    summary: 'Real-time voice assistant built with a React PWA frontend and FastAPI Python backend. It streams live microphone audio over WebSocket, answers with Gemini AI and Deepgram voices, and shows live captions.',
    tech: 'React, Vite PWA, FastAPI, Python, WebSocket, Deepgram, Gemini AI, SQLite/PostgreSQL, Docker',
    live: 'https://ryder-callix-942g8x.freebuff.site',
    github: 'https://github.com/syedmuhammadsaim/RYDER-CALLIX',
  },
];

export function isProjectInquiry(text) {
  const t = text.toLowerCase();
  const keywords = [
    'website', 'web site', 'app', 'application', 'chatbot', 'ai agent', 'agent',
    'develop', 'development', 'build', 'create', 'project', 'software', 'freelance',
    'hire', 'work for me', 'make me', 'mujhe', 'banana', 'banao', 'develop karo',
    'banwana', 'banwani', 'bana do', 'kama', 'kaam chahiye',
  ];
  return keywords.some((k) => t.includes(k));
}

/* Rule-based answer from portfolio data. Used only when the AI backend is not reachable. */
export function localAnswer(text) {
  const t = text.toLowerCase().trim();

  if (isProjectInquiry(t)) {
    if (t.includes('project') && !t.includes('website') && !t.includes('app') && !t.includes('hire') && !t.includes('banwana') && !t.includes('banwani')) {
      /* fall through to project list below */
    } else {
      return "I'd be happy to help you discuss your project with Saim directly. You can reach him on WhatsApp using the link below.";
    }
  }

  if (t.includes('skill') || t.includes('tech') || t.includes('stack') || t.includes('hunar')) {
    const parts = Object.entries(SKILLS).map(([k, v]) => `${k}: ${v.join(', ')}`);
    return "Saim's skills include " + parts.join('; ') + '.';
  }

  if (t.includes('education') || t.includes('study') || t.includes('degree') || t.includes('diploma') || t.includes('taleem') || t.includes('parhai')) {
    return 'Education: ' + EDUCATION.join('; ') + '.';
  }

  if (t.includes('certif')) {
    return 'Certifications: ' + CERTIFICATIONS.join('; ') + '.';
  }

  if (t.includes('contact') || t.includes('email') || t.includes('whatsapp') || t.includes('linkedin') || t.includes('github') || t.includes('rabta') || t.includes('reach')) {
    return 'You can contact Saim via email (syedmuhammadsaim.contact@gmail.com), GitHub, LinkedIn, or WhatsApp. For project discussions, use the WhatsApp link.';
  }

  for (const pr of PROJECTS) {
    if (t.includes(pr.name.toLowerCase())) {
      return `${pr.name}: ${pr.summary} Technologies: ${pr.tech}. Live demo: ${pr.live}. GitHub: ${pr.github}.`;
    }
  }

  if (t.includes('project')) {
    return "Saim's projects are: " + PROJECTS.map((p) => p.name).join(', ') + '. Ask about any one for details.';
  }

  if (t.includes('experience') || t.includes('freelance') || t.includes('tajurba') || t.includes('kaam')) {
    return 'Saim has independent project development experience (NGEOS, CODE-SCOPE, MAP-MIND, AIDEN, RYDER-CALLIX) and freelance development work for clients.';
  }

  if (t.includes('about') || t.includes('who') || t.includes('saim') || t.includes('kaun') || t.includes('kon') || t.includes('taaruf')) {
    return 'Syed Muhammad Saim is a Full Stack Developer and AI Developer passionate about building modern web applications and intelligent software solutions. He works with C#, ASP.NET Core, Python, JavaScript, React, and SQL databases.';
  }

  return "I'm not sure about that. You can contact Saim directly for more details using the WhatsApp link.";
}

export { WHATSAPP_URL };
