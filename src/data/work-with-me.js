export const CAL_BASE = "https://cal.com/mohammad-noor";
export const EMAIL = "moh.noor94@gmail.com";

export const roles = [
  { id: "founder", label: "a founder" },
  { id: "consultant", label: "a consultant" },
  { id: "engineer", label: "an engineer" },
  { id: "leader", label: "an engineering leader" },
  { id: "student", label: "a student" },
  { id: "hiring", label: "a hiring manager" },
];

export const needs = [
  { id: "website", label: "a website" },
  { id: "portfolio", label: "a portfolio" },
  { id: "app", label: "a web app" },
  { id: "ai", label: "an AI system" },
  { id: "advice", label: "a technical read" },
  { id: "workshop", label: "a workshop" },
  { id: "coaching", label: "coaching" },
  { id: "hire", label: "a senior or staff engineer" },
];

export const stages = [
  { id: "zero", label: "starting from nothing" },
  { id: "stuck", label: "halfway and stuck" },
  { id: "scale", label: "past the first version" },
  { id: "prep", label: "getting ready for a role" },
  { id: "hire", label: "hiring for a team" },
];

export const languages = [
  { id: "en", label: "English", note: "English" },
  { id: "ar", label: "العربية", note: "Arabic (العربية)", ar: true },
  { id: "both", label: "EN / AR", note: "Bilingual (English & Arabic)" },
];

export const DEFAULT_BRIEF = {
  roleId: "founder",
  needId: "website",
  stageId: "zero",
  langId: "en",
};

const LEARN_NEEDS = new Set(["coaching", "workshop", "advice"]);

const DEFAULT_STARTS = {
  zero: "We start by naming the user, the one job this has to do, and what stays out of v1.",
  stuck: "We start inside what you already have: what works, what blocks launch, and the shortest unblock.",
  scale: "We start with what breaks at the next order of magnitude, fixing structure before surface.",
  prep: "We start with the deadline or loop in front of you and work backward to the highest-leverage gaps.",
  hire: "We start by clarifying whether this is a scoped engagement or a full-time seat you need filled.",
};

export const offers = [
  {
    id: "website",
    kicker: "Build",
    badge: "Brief ready",
    title: "A website",
    summary: "A site with a point of view: positioning, copy, design, and a fast edge deploy you own.",
    gets: [
      "Clear reader positioning and the one action the page must earn",
      "Design and writing built together so voice matches layout",
      "Clean repository and edge deploy in your own name",
    ],
    starts: {
      zero: "We start by naming the reader and the action. Screens come after the story holds.",
      stuck: "We audit the live site first: what is true, what gets in the way, and what to cut.",
    },
    proof: [
      { label: "areej.io", href: "https://areej.io/", note: "Brand, copy, motion, and Cloudflare deploy" },
      { label: "HireFound", href: "https://mohnoor94.github.io/hire-found/", note: "Recruitment brand & WhatsApp-first flow" },
    ],
    bookLabel: "Book with this brief",
    subject: "A website",
    studentNote: "The courses below are free if you want to learn the craft first. If you want the site built together, the intro call is the same one.",
  },
  {
    id: "portfolio",
    kicker: "Build",
    badge: "Brief ready",
    title: "A portfolio",
    summary: "A proof-first page built to get you hired, readable in one sitting.",
    gets: [
      "A 5-second hiring-manager narrative with zero filler",
      "Your work framed as real outcomes, not a wall of badges",
      "Fast, accessible site with SEO and booking wired in",
    ],
    starts: {
      zero: "We start with the three proofs a stranger should believe and build the page around them.",
      stuck: "We start by cutting. Most portfolios say too much; we keep what earns the interview.",
      prep: "We start from the role you are targeting and order the page around their questions.",
    },
    proof: [
      { label: "This site", href: "#hero", note: "Proof-led layout you are standing in" },
      { label: "areej.io", href: "https://areej.io/", note: "Editorial personal brand & consulting" },
    ],
    bookLabel: "Book with this brief",
    subject: "A portfolio",
    studentNote: "Early in your career? Start with the free courses and prep kit below — a portfolio always starts with proof you have shipped.",
  },
  {
    id: "app",
    kicker: "Build",
    badge: "Brief ready",
    title: "A web app",
    summary: "A real product with a job: full-stack tools, dashboards, or bilingual platforms.",
    gets: [
      "Clear v1 cut line settled before the stack gets overbuilt",
      "Full-stack architecture across TypeScript, Python, APIs, and cloud",
      "Deployed production app with the repository in your name",
    ],
    starts: {
      zero: "We start with one user and the smallest shippable version of the job the app does.",
      stuck: "We inspect the repo first: what runs, what is brittle, and what blocks launch.",
    },
    proof: [
      { label: "Aura", href: "https://aura.bynoor.io", note: "Live AI financial intelligence terminal" },
      { label: "Nebula", href: "https://nebula.bynoor.io", note: "Bilingual EN/AR startup library on Cloudflare" },
    ],
    bookLabel: "Book with this brief",
    subject: "A web app",
    studentNote: "Student builds are scoped the same way: a short call, then a clear written plan. The free courses are right below if you want to build it solo.",
  },
  {
    id: "ai",
    kicker: "Build",
    badge: "Brief ready",
    title: "An AI system",
    summary: "Autonomous agents, MCP servers, and calibrated LLM pipelines with humans in control.",
    gets: [
      "Explicit boundaries for where models act and where they stop",
      "Chain-of-tools or MCP architecture that curbs hallucination",
      "Failure modes documented and tested before production traffic",
    ],
    starts: {
      zero: "We map the workflow as a person does it today and mark the steps worth automating.",
      stuck: "We audit your prototype: where it works, where it invents, and what guardrails it needs.",
    },
    proof: [
      { label: "EG Wizard", href: "#projects", note: "Internal Expedia platform · weeks → hours" },
      { label: "Aura", href: "https://aura.bynoor.io", note: "Claude extraction + calibrated signal scoring" },
    ],
    bookLabel: "Book with this brief",
    subject: "An AI system",
    studentNote: "Learning AI engineering? Start with the fundamentals below — good AI systems always start with the workflow, not the model.",
  },
  {
    id: "advice",
    kicker: "Advise",
    badge: "Brief ready",
    title: "A technical read",
    summary: "An honest second opinion on platform architecture, SDKs, AI strategy, or what to kill.",
    gets: [
      "The real bottleneck isolated before writing more code",
      "Clear recommendation with tradeoffs laid out plainly",
      "A concise written note you can share with your team",
    ],
    starts: {
      zero: "We start with the decision in front of you and the constraints that cannot move.",
      stuck: "We look at where the team is blocked and separate architecture debt from org friction.",
    },
    proof: [
      { label: "Proof ledger", href: "#highlights", note: "500M+ SDK requests, 0 incidents, 50+ weeks saved" },
      { label: "The journey", href: "#journey", note: "Platform engineering at Expedia Group & Amazon" },
    ],
    bookLabel: "Book with this brief",
    subject: "A technical read",
    studentNote: null,
  },
  {
    id: "workshop",
    kicker: "Teach",
    badge: "Brief ready",
    title: "A team workshop",
    summary: "Practical AI adoption and agentic workflows taught directly on your team's real codebase.",
    gets: [
      "Hands-on session tailored to your stack — never a recycled slide deck",
      "Live exercises on your real repos, prompts, and MCP/Copilot workflows",
      "Repeatable team habits that stick after the session ends",
    ],
    starts: {
      zero: "We start with who is in the room and what they should do differently on Monday.",
      stuck: "We look at the AI tools you already pay for and why engineers are not getting value yet.",
    },
    proof: [
      { label: "Expedia Group", href: "#highlights", note: "1st Copilot & AI Champion · 100s upskilled" },
      { label: "Code with Noor", href: "#teach", note: "13+ years teaching · 18.7K subscribers" },
    ],
    bookLabel: "Book with this brief",
    subject: "A team workshop",
    studentNote: null,
  },
  {
    id: "coaching",
    kicker: "Mentor",
    badge: "Brief ready",
    title: "Career & interview coaching",
    summary: "Mock loops, portfolio teardowns, and staff-level career guidance from a bar-raising interviewer.",
    gets: [
      "Practice calibrated to Amazon and Expedia Group hiring bars",
      "Honest teardown of your resume, system design, or leadership stories",
      "Focused prep plan paired with the free Interview Prep Kit",
    ],
    starts: {
      prep: "We start with the exact interview loop ahead and drill the round you feel least ready for.",
      scale: "We map the scope gap between where you are and the senior/staff level you want next.",
    },
    proof: [
      { label: "Interview Prep Kit", href: "/technical-interview-preparation-kit/", note: "Free DSA, Big O & SOLID reference" },
      { label: "Proof ledger", href: "#highlights", note: "Bar-raising interviewer at Amazon & Expedia" },
    ],
    bookLabel: "Book with this brief",
    subject: "Career & interview coaching",
    studentNote: null,
  },
  {
    id: "hire",
    kicker: "Role discovery",
    badge: "Fast-lane",
    title: "Let's talk about the role",
    summary: "Open to select Staff, Principal, SDE III/IV, and AI Platform leadership roles across Amman, GCC, Europe, Canada, Australia, or remote.",
    gets: [
      "Direct 30-minute conversation on team scope, scale, and impact",
      "Walkthrough of EG Wizard, high-volume SDK platforms, and Amazon scale",
      "Up-to-date resume PDF and immediate fit alignment",
    ],
    starts: "Bring the role and the hardest problem on your roadmap. I will bring the resume and straight answers.",
    proof: [
      { label: "View resume (PDF)", href: "/mohammad-noor-abu-khlaif-software-engineer-resume.pdf", note: "Concise career summary" },
      { label: "Proof ledger", href: "#highlights", note: "Verified outcomes at Expedia & Amazon" },
    ],
    bookLabel: "Book a conversation",
    subject: "Role conversation",
    studentNote: null,
  },
  {
    id: "learn",
    kicker: "Start free",
    badge: "Free first",
    title: "Start with what is free",
    summary: "The Arabic courses and Technical Interview Prep Kit are completely free. Use them first — book a call if you still want 1:1 guidance.",
    gets: [
      "Full Python (70 videos) & C++ tracks taught in Arabic from scratch",
      "Free Technical Interview Prep Kit you can drill on your own",
      "Optional 1:1 call once you know the exact blocker you want help with",
    ],
    starts: "Start with a playlist or the prep kit below. If you book a call, share what you have already tried.",
    proof: [
      { label: "Interview Prep Kit", href: "/technical-interview-preparation-kit/", note: "Free cheat sheets on this site" },
      { label: "Code with Noor", href: "#teach", note: "Free Python & C++ Arabic tracks" },
    ],
    bookLabel: "Book a conversation",
    subject: "Learning & mentorship",
    studentNote: null,
  },
];

export const paths = [
  { num: "01", offerId: "website", roleId: "founder", needId: "website", stageId: "zero" },
  { num: "02", offerId: "portfolio", roleId: "engineer", needId: "portfolio", stageId: "stuck" },
  { num: "03", offerId: "app", roleId: "founder", needId: "app", stageId: "zero" },
  { num: "04", offerId: "ai", roleId: "leader", needId: "ai", stageId: "stuck" },
  { num: "05", offerId: "advice", roleId: "leader", needId: "advice", stageId: "zero" },
  { num: "06", offerId: "workshop", roleId: "leader", needId: "workshop", stageId: "zero" },
  { num: "07", offerId: "coaching", roleId: "engineer", needId: "coaching", stageId: "prep" },
];

export const steps = [
  {
    num: "01",
    title: "Conversation",
    text: "Your sentence is the agenda. Thirty focused minutes directly with me.",
  },
  {
    num: "02",
    title: "Blueprint",
    text: "Scope, architecture, timeline, and what stays out — in writing before work starts.",
  },
  {
    num: "03",
    title: "Build in the open",
    text: "Working increments you can click and review every few days, never a big reveal.",
  },
  {
    num: "04",
    title: "Hand over the keys",
    text: "Clean repo, clear docs, deployed on your infra. Zero lock-in.",
  },
];

export const fit = {
  good: [
    "Founders and independents who want proof-led craft, not agency layers",
    "Teams adopting AI agents, MCP tooling, or modernizing slow platforms",
    "Leaders looking for candid architecture reviews or hands-on workshops",
    "Engineers and students serious about leveling up their craft or interviews",
  ],
  not: [
    "Rush 48-hour generic template jobs or lowest-bidder contests",
    "AI buzzword slide decks with no real engineering behind them",
    "A full agency bench covering growth marketing and ongoing support",
    "Coursework, take-home tests, or interviews done on someone's behalf",
  ],
};

export function findById(list, id) {
  return list.find((item) => item.id === id) || null;
}

export function resolveOfferId(roleId, needId) {
  if (needId === "hire") return "hire";
  if (roleId === "student" && LEARN_NEEDS.has(needId)) return "learn";
  return needId;
}

export function resolveStartText(offer, stageId) {
  if (typeof offer.starts === "string") return offer.starts;
  return offer.starts?.[stageId] || DEFAULT_STARTS[stageId] || DEFAULT_STARTS.zero;
}

export function computeBriefCode(roleId, needId, stageId, langId = "en") {
  const input = `${roleId}:${needId}:${stageId}:${langId}`;
  let hash = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return String(1000 + (Math.abs(hash) % 9000));
}

export function briefSentence(role, need, stage) {
  return `I'm ${role.label} and I need ${need.label}. Right now I'm ${stage.label}.`;
}

export function briefLinks(sentence, offer, langId = "en") {
  const lang = findById(languages, langId);
  const langLine = lang && lang.id !== "en" ? `\nLanguage: ${lang.note}.` : "";
  const notes = `${sentence}\n\nLooking at: ${offer.title}.${langLine}`;
  return {
    sentence,
    notes,
    cal: `${CAL_BASE}?notes=${encodeURIComponent(notes)}`,
    mailto: `mailto:${EMAIL}?subject=${encodeURIComponent(`${offer.subject} — from bynoor.io`)}&body=${encodeURIComponent(`${notes}\n\n`)}`,
  };
}
