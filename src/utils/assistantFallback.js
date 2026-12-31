const WHATSAPP_URL = 'https://wa.me/923378034564?text=Hello%2C%20I%20visited%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20development%20project.';

const SKILLS = {
  Frontend: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap', 'React'],
  Backend: ['C#', 'ASP.NET Core', '.NET', 'PHP', 'Python'],
  Database: ['SQL Server', 'SSMS', 'MySQL'],
  'AI Development': ['AI Agents', 'Generative AI', 'Prompt Engineering', 'AI Automation', 'LLM Integration'],
};

const CONTACT = {
  email: 'syedmuhammadsaim.contact@gmail.com',
  github: 'https://github.com/syedmuhammadsaim',
  linkedin: 'https://www.linkedin.com/in/syed-muhammad-saim-dev/',
};

const PROJECTS = [
  {
    name: 'NGEOS',
    summary: 'NGO and welfare platform built with ASP.NET Core MVC (.NET 10), Entity Framework Core, and SQL Server. It has charity campaigns, a Zakat calculator, online donations with PDF receipts, Google OAuth sign-in, and an admin portal.',
    summaryRu: 'NGO aur welfare platform hai. Ye ASP.NET Core MVC (.NET 10), Entity Framework Core aur SQL Server se bana hai. Is me charity campaigns, Zakat calculator, online donation aur PDF receipt, Google sign-in aur admin portal hai.',
    tech: 'ASP.NET Core MVC (.NET 10), C#, Entity Framework Core, SQL Server, Python FastAPI, Groq, Gemini AI, SignalR, Bootstrap 5, Google OAuth',
    live: 'https://ngeos.runasp.net',
    github: 'https://github.com/syedmuhammadsaim/NGEOS',
  },
  {
    name: 'CODE-SCOPE',
    summary: 'ZIP and GitHub project analyzer built with Python and FastAPI. It counts files, lines of code and comments for 35+ languages, detects dependencies and hardcoded secrets, scores code quality, and exports PDF and JSON reports.',
    summaryRu: 'ZIP aur GitHub project analyzer hai. Ye Python aur FastAPI se bana hai. Is me 35 se zyada languages ke files, code lines aur comments ginte hain, dependencies aur chhupe secrets dhoonde jaate hain, code quality ka score milta hai aur PDF ya JSON report nikalti hai.',
    tech: 'Python 3.10+, FastAPI, Uvicorn, Jinja2, Chart.js, Docker, Railway',
    live: 'https://code-scope-production.up.railway.app/',
    github: 'https://github.com/syedmuhammadsaim/CODE-SCOPE',
  },
  {
    name: 'MAP-MIND',
    summary: 'AI diagram workspace built with React 19 and ASP.NET Core Web API (.NET 10). It generates six diagram types with Gemini AI, edits them on a canvas, works as an installable PWA, and exports PNG, SVG, PDF and JSON.',
    summaryRu: 'AI diagram workspace hai. Ye React 19 aur ASP.NET Core Web API (.NET 10) se bana hai. Is me Gemini AI se 6 tarah ke diagrams bante hain, un ko canvas par edit kiya jata hai, ye installable app ki tarah chalta hai aur PNG, SVG, PDF aur JSON me export hota hai.',
    tech: 'React 19, Vite, ASP.NET Core Web API (.NET 10), C#, Entity Framework Core, SQLite, SQL Server, Gemini AI, Docker, PWA',
    live: 'https://map-mind-production.up.railway.app/',
    github: 'https://github.com/syedmuhammadsaim/MAP-MIND',
  },
  {
    name: 'AIDEN',
    summary: 'Multi-provider AI chat assistant built with React 19 and Firebase. It uses Google Gemini first with automatic Groq and OpenRouter fallback, streaming replies, Google sign-in, and cloud-synced chat history with incognito mode.',
    summaryRu: 'Multi-provider AI chat assistant hai. Ye React 19 aur Firebase se bana hai. Is me pehle Google Gemini chalta hai, aur zarurat par Groq aur OpenRouter apne aap chal jaate hain. Replies streaming me aate hain, Google sign-in hai aur chat history cloud par save hoti hai. Incognito mode bhi hai.',
    tech: 'React 19, JavaScript, Firebase Hosting, Google Authentication, Firestore, Gemini AI, Groq, OpenRouter',
    live: 'https://aiden-76b0b.web.app',
    github: 'https://github.com/syedmuhammadsaim/AIDEN',
  },
  {
    name: 'RYDER-CALLIX',
    summary: 'Real-time voice assistant built with a React PWA frontend and FastAPI Python backend. It streams live microphone audio over WebSocket, answers with Gemini AI and Deepgram voices, and shows live captions.',
    summaryRu: 'Real-time voice assistant hai. Is ka frontend React PWA aur backend FastAPI Python hai. Ye microphone ki awaz WebSocket par live bhejta hai, Gemini AI se jawab deta hai, Deepgram ki awaz me bolta hai aur live captions dikhata hai.',
    tech: 'React, Vite PWA, FastAPI, Python, WebSocket, Deepgram, Gemini AI, SQLite/PostgreSQL, Docker',
    live: 'https://ryder-callix-942g8x.freebuff.site',
    github: 'https://github.com/syedmuhammadsaim/RYDER-CALLIX',
  },
];

/* ---------- ROMAN URDU DETECTION ---------- */

const ROMAN_STRONG = new Set([
  'kya', 'kia', 'hai', 'hain', 'mujhe', 'mera', 'meri', 'mere', 'aap', 'ap', 'apka', 'apki', 'apke',
  'apna', 'apni', 'apne', 'batao', 'bata', 'bataye', 'batade', 'batado', 'kaise', 'kaisa', 'kese',
  'karo', 'kro', 'karna', 'karte', 'karta', 'karti', 'kar', 'nahi', 'nahin', 'nai', 'hoon', 'hun',
  'raha', 'rahi', 'rahe', 'rha', 'rhi', 'kaun', 'kon', 'kyun', 'kyu', 'suno', 'baat', 'salam',
  'assalam', 'theek', 'thik', 'acha', 'achha', 'chahiye', 'chahie', 'banwana', 'banwani', 'banao',
  'banana', 'banade', 'banado', 'hunar', 'parhai', 'padhai', 'taleem', 'tajurba', 'rabta', 'taaruf',
  'kaam', 'kahan', 'kitna', 'kitne', 'hoga', 'hogi', 'wala', 'wali', 'wale', 'tum', 'tera', 'teri',
  'mai', 'ho', 'hu', 'kr', 'kuch', 'sab', 'bhi', 'yaar', 'bhai', 'shukriya', 'bataen', 'batao',
]);

const ROMAN_WEAK = new Set([
  'ka', 'ki', 'ke', 'ko', 'se', 'me', 'mein', 'par', 'to', 'na', 'aur', 'ye', 'yeh', 'wo', 'woh',
  'is', 'us', 'kisi', 'kise', 'matlab', 'abhi', 'phir', 'hy', 'hu', 'kr', 'rha', 'kro', 'ap', 'plz',
]);

export function isRomanUrdu(text) {
  const words = String(text || '').toLowerCase().replace(/[^a-z0-9\s]/g, ' ').split(/\s+/).filter(Boolean);
  let strong = 0;
  let weak = 0;
  for (const w of words) {
    if (ROMAN_STRONG.has(w)) strong += 1;
    else if (ROMAN_WEAK.has(w)) weak += 1;
  }
  return strong >= 1 || weak >= 2;
}

/* ---------- INTENT DETECTION ---------- */

function has(t, list) {
  return list.some((k) => t.includes(k));
}

export function isProjectInquiry(text) {
  const t = ' ' + String(text || '').toLowerCase().replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ') + ' ';
  const direct = [
    'work for me', 'hire you', 'hire saim', 'freelance', 'kaam chahiye', 'kaam karwana',
    'banwana', 'banwani', 'bana do', 'banade', 'banado', 'banwa do', 'develop karo',
    'make me', 'build me', 'create me', 'need a website', 'need a app', 'website chahiye',
    'app chahiye', 'chatbot chahiye', 'software chahiye', 'bana sakte', 'bana sakta', 'bana den',
    'banwana hai', 'banwani hai', 'banwana chahta', 'banwana chahti',
  ];
  if (has(t, direct)) return true;
  const service = ['website', 'web site', 'app', 'application', 'chatbot', 'chat bot', 'ai agent', 'software', 'project', 'game'];
  const intent = ['develop', 'development', 'build', 'create', 'make', 'hire', 'banwana', 'banwani', 'banao', 'banade', 'banado', 'banana', 'bana', 'chahiye', 'chahie', 'karwana', 'karwani'];
  const hasService = service.some((s) => new RegExp(`(^|\\s)${s}(\\s|$)`).test(t.trim()));
  return hasService && has(t, intent);
}

const GREETINGS = ['hello', 'hi ', 'hi!', 'hey', 'salam', 'assalam', 'good morning', 'good evening', 'good afternoon', 'kaise ho', 'kesi ho', 'kese ho', 'kaisa hai', 'kya haal', 'kya chal raha', 'how are you'];
const THANKS = ['thank', 'thanks', 'shukriya', 'jazak', 'thnx', 'thanx'];

function detectTopic(raw) {
  const t = String(raw || '').toLowerCase().trim();
  const padded = ` ${t} `;

  if (has(padded, THANKS)) return 'thanks';
  if (has(padded, GREETINGS) && t.split(/\s+/).length <= 6) return 'greeting';
  if (isProjectInquiry(t)) return 'hire';

  for (const pr of PROJECTS) {
    if (t.includes(pr.name.toLowerCase())) return { project: pr };
  }

  if (has(t, ['skill', 'tech', 'stack', 'hunar', 'kya aata', 'kya janta', 'kya jaanta', 'kya aati'])) return 'skills';
  if (has(t, ['education', 'study', 'degree', 'diploma', 'taleem', 'parhai', 'padhai', 'school', 'college', 'university', 'kahan se padha', 'kya parha'])) return 'education';
  if (has(t, ['certif', 'certificate'])) return 'certifications';
  if (has(t, ['contact', 'email', 'whatsapp', 'linkedin', 'github', 'rabta', 'reach', 'phone', 'mobile', 'number'])) return 'contact';
  if (has(t, ['project'])) return 'projects';
  if (has(t, ['experience', 'freelance', 'tajurba', 'internship', 'job', 'kaam karte'])) return 'experience';
  if (has(t, ['are you ai', 'are you a bot', 'are you a robot', 'who are you', 'who made you', 'ai ho', 'bot ho', 'robot ho', 'kaun ho', 'kon ho', 'kaun ho', 'kisne banaya', 'kis ne banaya', 'tum kya ho', 'aap kya ho', 'tum kaun', 'aap kaun', 'tumhe kisne', 'kaun banaya', 'kon banaya', 'kis ne banaya'])) return 'bot';
  if (has(t, ['about', 'who', 'saim', 'kaun', 'kon', 'taaruf', 'naam', 'name', 'intro', 'tum', 'aap', 'apne bare', 'khud'])) return 'about';
  return 'unknown';
}

/* ---------- ANSWERS ---------- */

function skillLines() {
  return Object.entries(SKILLS).map(([k, v]) => `- **${k}:** ${v.join(', ')}`).join('\n');
}

function contactBlock(ru) {
  const intro = ru ? 'Aap Saim se in tareeqon se rabta kar sakte hain:' : 'You can contact Saim in these ways:';
  const wa = ru ? 'Project ki baat ke liye WhatsApp par message karein' : 'For project discussions, message on WhatsApp';
  return `${intro}\n\n- **Email:** ${CONTACT.email}\n- **GitHub:** ${CONTACT.github}\n- **LinkedIn:** ${CONTACT.linkedin}\n- **WhatsApp:** [${wa}](${WHATSAPP_URL})`;
}

function buildAnswer(topic, ru) {
  if (typeof topic === 'object' && topic.project) {
    const pr = topic.project;
    const head = ru ? `**${pr.name}**` : `**${pr.name}**`;
    const body = ru ? pr.summaryRu : pr.summary;
    const labels = ru
      ? { tech: 'Technologies', live: 'Live demo', gh: 'GitHub' }
      : { tech: 'Technologies', live: 'Live demo', gh: 'GitHub' };
    return `${head}\n\n${body}\n\n**${labels.tech}:** ${pr.tech}\n\n**${labels.live}:** ${pr.live}\n\n**${labels.gh}:** ${pr.github}`;
  }

  switch (topic) {
    case 'greeting':
      return ru
        ? "Wa alaikum salam! Main theek hoon, shukriya. Main Saim AI Portfolio Assistant hoon. Aap Saim ki skills, projects ya tajurba ke baare me pooch sakte hain."
        : "Hello! I am fine, thank you. I am the Saim AI Portfolio Assistant. Ask me about Saim's skills, projects or experience.";
    case 'thanks':
      return ru
        ? 'Koi baat nahi! Agar aap ka koi aur sawal ho to zaroor poochein.'
        : 'You are welcome! If you have any other question, feel free to ask.';
    case 'hire':
      return ru
        ? 'Zaroor! Saim aap ke project par baat karna chahenge. Aap neeche diye gaye WhatsApp link se un se seedha rabta kar sakte hain.'
        : "I'd be happy to help you discuss your project with Saim directly. You can reach him on WhatsApp using the link below.";
    case 'skills':
      return ru
        ? `**Saim ki skills**\n\n${skillLines()}`
        : `**Saim's skills**\n\n${skillLines()}`;
    case 'education':
      return ru
        ? '**Taleem**\n\n- **Intermediate:** Karachi Institute — Intermediate Education (12th Year). Result ka intezar hai (abhi jaari hai).\n- **Diploma:** Aptech Learning, Main Branch Karachi — ACCP AI Diploma (Advanced Certificate in Computer Programming). Abhi jaari hai.'
        : '**Education**\n\n- **Intermediate:** Karachi Institute — Intermediate Education (12th Year), Result Awaited (In Progress).\n- **Diploma:** Aptech Learning, Main Branch Karachi — ACCP AI Diploma (Advanced Certificate in Computer Programming), Currently Developing.';
    case 'certifications':
      return ru
        ? '**Certificates**\n\n- **HackerRank:** C# (C Sharp) Skill Certificate\n- **HackerRank:** SQL Skill Certificate\n- **Google:** Google Developer Program, Level 2 Member'
        : '**Certifications**\n\n- **HackerRank:** C# (C Sharp) Skill Certificate\n- **HackerRank:** SQL Skill Certificate\n- **Google:** Google Developer Program, Level 2 Member';
    case 'contact':
      return contactBlock(ru);
    case 'projects': {
      const names = PROJECTS.map((p) => p.name).join(', ');
      return ru
        ? `**Saim ke projects**\n\n${names}\n\nKisi bhi project ka naam likhein, main us ki tafseel bata dunga.`
        : `**Saim's projects**\n\n${names}\n\nAsk about any one for details.`;
    }
    case 'experience':
      return ru
        ? 'Saim ne NGEOS, CODE-SCOPE, MAP-MIND, AIDEN aur RYDER-CALLIX jaise projects khud banaye hain. Saim freelance development bhi karte hain aur client ki zarurat ke mutabiq web solutions banate hain.'
        : 'Saim has independent project development experience (NGEOS, CODE-SCOPE, MAP-MIND, AIDEN, RYDER-CALLIX) and freelance development work for clients.';
    case 'bot':
      return ru
        ? 'Main Saim AI Portfolio Assistant hoon. Main Saim ke portfolio ke baare me sawalon ka jawab deta hoon. Aap un ki skills, projects, taleem ya rabte ke baare me pooch sakte hain.'
        : "I am the Saim AI Portfolio Assistant. I answer questions about Saim's portfolio. Ask me about his skills, projects, education or contact details.";
    case 'about':
      return ru
        ? 'Syed Muhammad Saim ek Full Stack Developer aur AI Developer hain. Wo modern web applications aur AI solutions banate hain. Wo C#, ASP.NET Core, Python, JavaScript, React aur SQL databases ke sath kaam karte hain.'
        : 'Syed Muhammad Saim is a Full Stack Developer and AI Developer passionate about building modern web applications and intelligent software solutions. He works with C#, ASP.NET Core, Python, JavaScript, React, and SQL databases.';
    default:
      return ru
        ? 'Ji bataiye! Main Saim ke baare me in cheezon ki maloomat de sakta hoon:\n\n- Skills aur technologies\n- Projects (NGEOS, CODE-SCOPE, MAP-MIND, AIDEN, RYDER-CALLIX)\n- Taleem aur certificates\n- Tajurba aur freelance kaam\n- Rabte ka tareeqa\n\nAap koi bhi sawal poochein. Ya Saim se seedha WhatsApp par baat karein.'
        : "I can help with these topics about Saim:\n\n- Skills and technologies\n- Projects (NGEOS, CODE-SCOPE, MAP-MIND, AIDEN, RYDER-CALLIX)\n- Education and certifications\n- Experience and freelance work\n- Contact details\n\nAsk any question, or contact Saim directly on WhatsApp.";
  }
}

/* Rule-based answer from portfolio data. Used only when the AI backend is not reachable. */
export function localAnswer(text) {
  const ru = isRomanUrdu(text);
  return buildAnswer(detectTopic(text), ru);
}

export { WHATSAPP_URL };
