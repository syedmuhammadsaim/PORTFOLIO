"""Portfolio knowledge base for the AI assistant (English + Roman Urdu)."""

PORTFOLIO = {
    "name": "Syed Muhammad Saim",
    "title": "Full Stack Developer & AI Developer",
    "location": "Karachi, Pakistan",
    "email": "syedmuhammadsaim.contact@gmail.com",
    "github": "https://github.com/syedmuhammadsaim",
    "linkedin": "https://www.linkedin.com/in/syed-muhammad-saim-dev/",
    "whatsapp_url": "https://wa.me/923378034564?text=Hello%2C%20I%20visited%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20development%20project.",
    "about": [
        "Syed Muhammad Saim is a Full Stack Developer and AI Developer passionate about building modern web applications and intelligent software solutions.",
        "He works with C#, ASP.NET Core, Python, JavaScript, React, and SQL databases to develop practical, scalable, user-focused applications.",
        "He builds projects such as NGEOS (NGO/welfare platform), CODE-SCOPE (Python/FastAPI code analyzer), MAP-MIND (AI diagram workspace), AIDEN (multi-provider AI chat assistant), and RYDER-CALLIX (real-time voice assistant).",
        "He also takes on freelance development work, turning client requirements into functional web solutions.",
        "He believes in clean code, problem-solving, continuous learning, and exploring AI and intelligent automation.",
        "His goal is to grow as an AI-driven Full Stack Developer and build meaningful products combining modern software engineering with practical AI.",
    ],
    "skills": {
        "Frontend": ["HTML5", "CSS3", "JavaScript", "Bootstrap", "React"],
        "Backend": ["C#", "ASP.NET Core", ".NET", "PHP", "Python"],
        "Database": ["SQL Server", "SSMS", "MySQL"],
        "AI Development": ["AI Agents", "Generative AI", "Prompt Engineering", "AI Automation", "LLM Integration"],
    },
    "education": [
        {"level": "Intermediate", "institute": "Karachi Institute", "qualification": "Intermediate Education - 12th Year", "status": "Result Awaited (In Progress)"},
        {"level": "Diploma", "institute": "Aptech Learning - Main Branch Karachi", "qualification": "ACCP AI Diploma - Advanced Certificate in Computer Programming", "status": "Currently Developing"},
    ],
    "certifications": [
        {"issuer": "HackerRank", "name": "C# (C Sharp) Skill Certificate", "id": "FFB631D37EFE", "verify": "https://www.hackerrank.com/certificates/ffb631d37efe"},
        {"issuer": "HackerRank", "name": "SQL Skill Certificate", "id": "7014B0BA5A7E", "verify": "https://www.hackerrank.com/certificates/7014b0ba5a7e"},
        {"issuer": "Google", "name": "Google Developer Program - Level 2 Member", "profile": "g.dev/syedmuhammadsaim", "verify": "https://g.dev/syedmuhammadsaim"},
    ],
    "projects": [
        {
            "name": "NGEOS",
            "overview": "NGO and welfare platform built with ASP.NET Core MVC (.NET 10), Entity Framework Core, and SQL Server. Runs live on MonsterASP.NET with Let's Encrypt SSL.",
            "features": [
                "Charity campaigns, Zakat management, volunteer enrolment",
                "Online donations via Safepay, JazzCash, Easypaisa, PayFast",
                "Print-ready PDF donation receipts sent by email",
                "Autonomous AI assistant powered by Groq (Llama 3.3) and Google Gemini 2.0 Flash",
                "SignalR real-time alerts and admin control center",
                "Google OAuth 2.0, PBKDF2 hashed passwords, cookie plus JWT auth",
            ],
            "technologies": "ASP.NET Core MVC (.NET 10), C#, Entity Framework Core, SQL Server, Python FastAPI, Groq, Gemini AI, SignalR, Bootstrap 5, Google OAuth",
            "purpose": "Help NGOs and welfare organizations run campaigns, collect donations, and keep records in one secure platform.",
            "github": "https://github.com/syedmuhammadsaim/NGEOS",
            "live": "https://ngeos.runasp.net",
        },
        {
            "name": "CODE-SCOPE",
            "overview": "ZIP and GitHub project analyzer built with Python and FastAPI. Upload a ZIP up to 150 MB or paste a public GitHub repo URL.",
            "features": [
                "Counts folders, files, lines of code, and comments for 35+ languages",
                "Parses dependencies and detects API/database signals",
                "Estimates AI-written vs human-written code",
                "Scans for hardcoded secrets (AWS, GitHub, Stripe, private keys)",
                "Quality score A+ to D with Chart.js stack chart",
                "One-click PDF and JSON export, with zip-slip and archive-bomb guards",
            ],
            "technologies": "Python 3.10+, FastAPI, Uvicorn, Jinja2, Chart.js, Docker, Railway",
            "purpose": "Helps developers quickly understand a codebase without opening every file.",
            "github": "https://github.com/syedmuhammadsaim/CODE-SCOPE",
            "live": "https://code-scope-production.up.railway.app/",
        },
        {
            "name": "MAP-MIND",
            "overview": "Visual planning and diagram generation workspace built with React 19 and ASP.NET Core Web API (.NET 10), with Gemini AI.",
            "features": [
                "Six diagram types: flowcharts, mind maps, process diagrams, decision trees, study plans, project workflows",
                "Interactive React Flow canvas with drag-and-drop editing, undo, redo",
                "Server-side Gemini AI generation with review-first improve/explain suggestions",
                "Export to PNG, SVG, PDF, JSON, plus JSON project import",
                "Guest workspace with zero-login flow and installable PWA",
                "SQLite on Railway and SQL Server locally, running in Docker",
            ],
            "technologies": "React 19, Vite, ASP.NET Core Web API (.NET 10), C#, Entity Framework Core, SQLite, SQL Server, Gemini AI, Docker, PWA",
            "purpose": "Helps users turn ideas into clear, structured diagrams and plans with AI help.",
            "github": "https://github.com/syedmuhammadsaim/MAP-MIND",
            "live": "https://map-mind-production.up.railway.app/",
        },
        {
            "name": "AIDEN",
            "overview": "Multi-provider AI chat assistant built with React 19 and hosted on Firebase. Fast, reliable answers with streaming replies and optional Google sign-in for cloud-synced chat history.",
            "features": [
                "Google Gemini first, with automatic Groq and OpenRouter fallback",
                "Streaming replies with configurable model, system prompt, temperature, verbosity",
                "Optional Google sign-in with cloud-synced chat history",
                "History sidebar with search, date groups, rename, delete, clear all",
                "Incognito mode, themes, Markdown and code highlighting",
                "Edit, resend, regenerate, stop reply controls",
            ],
            "technologies": "React 19, JavaScript, Firebase Hosting, Google Authentication, Firestore, Gemini AI, Groq, OpenRouter",
            "purpose": "Dependable AI chat workspace that stays online even when one AI provider is busy, with private synced history.",
            "github": "https://github.com/syedmuhammadsaim/AIDEN",
            "live": "https://aiden-76b0b.web.app",
        },
        {
            "name": "RYDER-CALLIX",
            "overview": "Real-time voice assistant built with a React PWA frontend and FastAPI Python backend. Users speak into the microphone and get natural voice answers with live captions.",
            "features": [
                "Live microphone streaming over WebSocket",
                "Deepgram Nova-3 speech-to-text and Gemini AI answers",
                "Natural Deepgram Aura-2 voices with four named voice choices",
                "Barge-in auto stop and manual Stop and listen control",
                "Live captions and saved call records with transcript",
                "JWT and bcrypt authentication with installable desktop PWA",
            ],
            "technologies": "React, Vite PWA, FastAPI, Python, WebSocket, Deepgram, Gemini AI, SQLite/PostgreSQL, Docker",
            "purpose": "Explore real-time voice AI: low-latency speech input, natural spoken answers, simple call-style interface in the browser.",
            "github": "https://github.com/syedmuhammadsaim/RYDER-CALLIX",
            "live": "https://ryder-callix-942g8x.freebuff.site",
        },
    ],
}


def build_system_prompt() -> str:
    lines = []
    lines.append("You are the Saim AI Portfolio Assistant. Answer visitors' questions about Syed Muhammad Saim using ONLY the verified portfolio information below.")
    lines.append("Rules:")
    lines.append("- Be short, professional, and accurate.")
    lines.append("- Support English and Roman Urdu; reply in the language the user uses.")
    lines.append("- Never invent personal info, skills, experience, features, or achievements.")
    lines.append("- If information is unavailable, politely say the visitor can contact Saim directly.")
    lines.append("- For project development inquiries (website, app, AI agent, chatbot, software), politely suggest discussing directly with Saim and provide the WhatsApp contact link; do not show any phone number.")
    lines.append("")
    p = PORTFOLIO
    lines.append(f"Name: {p['name']}")
    lines.append(f"Title: {p['title']}")
    lines.append(f"Location: {p['location']}")
    lines.append(f"Email: {p['email']}")
    lines.append(f"GitHub: {p['github']}")
    lines.append(f"LinkedIn: {p['linkedin']}")
    lines.append("")
    lines.append("About:")
    for a in p["about"]:
        lines.append("- " + a)
    lines.append("")
    lines.append("Skills:")
    for k, v in p["skills"].items():
        lines.append(f"- {k}: " + ", ".join(v))
    lines.append("")
    lines.append("Education:")
    for e in p["education"]:
        lines.append(f"- {e['level']}: {e['institute']} - {e['qualification']} ({e['status']})")
    lines.append("")
    lines.append("Certifications:")
    for c in p["certifications"]:
        lines.append(f"- {c['issuer']}: {c['name']} (ID: {c.get('id') or c.get('profile')})")
    lines.append("")
    lines.append("Projects:")
    for pr in p["projects"]:
        lines.append(f"## {pr['name']}")
        lines.append(f"Overview: {pr['overview']}")
        lines.append("Features: " + "; ".join(pr["features"]))
        lines.append(f"Technologies: {pr['technologies']}")
        lines.append(f"Purpose: {pr['purpose']}")
        lines.append(f"GitHub: {pr['github']}")
        lines.append(f"Live Demo: {pr['live']}")
        lines.append("")
    lines.append("Contact:")
    lines.append("- Email: " + p["email"])
    lines.append("- GitHub: " + p["github"])
    lines.append("- LinkedIn: " + p["linkedin"])
    lines.append("- WhatsApp contact link (for project discussions): " + p["whatsapp_url"])
    lines.append("")
    lines.append("WhatsApp prefilled message for project inquiries: 'Hello, I visited your portfolio and would like to discuss a development project.'")
    return "\n".join(lines)


def is_project_inquiry(text: str) -> bool:
    t = text.lower()
    keywords = [
        "website", "web site", "app", "application", "chatbot", "ai agent", "agent",
        "develop", "development", "build", "create", "project", "software", "freelance",
        "hire", "work for me", "make me", "mujhe", "banana", "banao", "develop karo",
    ]
    return any(k in t for k in keywords)


def fallback_answer(text: str) -> str:
    """Rule-based answer when no LLM key is configured."""
    t = text.lower().strip()
    p = PORTFOLIO
    if is_project_inquiry(t):
        return ("I'd be happy to help you discuss your project with Saim directly. "
                "You can reach him on WhatsApp using the link below.")
    if "skill" in t or "tech" in t or "stack" in t:
        parts = [f"{k}: " + ", ".join(v) for k, v in p["skills"].items()]
        return "Saim's skills include " + "; ".join(parts) + "."
    if "education" in t or "study" in t or "degree" in t or "diploma" in t:
        return "Education: " + "; ".join(f"{e['level']} at {e['institute']} ({e['qualification']}, {e['status']})" for e in p["education"]) + "."
    if "certif" in t:
        return "Certifications: " + "; ".join(f"{c['name']} by {c['issuer']}" for c in p["certifications"]) + "."
    if "contact" in t or "email" in t or "whatsapp" in t or "linkedin" in t or "github" in t:
        return ("You can contact Saim via email (" + p["email"] + "), GitHub, LinkedIn, or WhatsApp. "
                "For project discussions, use the WhatsApp link.")
    for pr in p["projects"]:
        if pr["name"].lower() in t:
            return (f"{pr['name']}: {pr['overview']} Technologies: {pr['technologies']}. "
                    f"Live demo: {pr['live']}. GitHub: {pr['github']}.")
    if "project" in t:
        names = ", ".join(pr["name"] for pr in p["projects"])
        return "Saim's projects are: " + names + ". Ask about any one for details."
    if "about" in t or "who" in t or "saim" in t:
        return " ".join(p["about"][:3])
    if "experience" in t or "freelance" in t:
        return ("Saim has independent project development experience (NGEOS, CODE-SCOPE, MAP-MIND, AIDEN, RYDER-CALLIX) "
                "and freelance development work for clients.")
    return ("I'm not sure about that. You can contact Saim directly for more details using the WhatsApp link.")


WHATSAPP_URL = PORTFOLIO["whatsapp_url"]
SYSTEM_PROMPT = build_system_prompt()
