export const CAL_BASE = 'https://cal.com/mohammad-noor';
export const EMAIL = 'moh.noor94@gmail.com';
export const RESUME_HREF = '/mohammad-noor-abu-khlaif-software-engineer-resume.pdf';

export function buildTopicLinks(topicTitle, noteSummary) {
  return {
    cal: `${CAL_BASE}?notes=${encodeURIComponent(noteSummary)}`,
    mailto: `mailto:${EMAIL}?subject=${encodeURIComponent(`${topicTitle} — via bynoor.io`)}&body=${encodeURIComponent(`${noteSummary}\n\n`)}`,
  };
}

export const engagements = [
  {
    num: '01',
    kicker: 'Build',
    title: 'Websites & personal portfolios',
    summary: 'Positioning, copy, visual design, and a fast edge deploy in your own name — built to earn trust in one sitting.',
    examples: [
      { label: 'areej.io', href: 'https://areej.io/' },
      { label: 'HireFound', href: 'https://mohnoor94.github.io/hire-found/' },
    ],
    note: 'Interested in building a website or personal portfolio.',
  },
  {
    num: '02',
    kicker: 'Build',
    title: 'Web apps & AI systems',
    summary: 'Full-stack products, autonomous agents, and MCP or chain-of-tools pipelines with clear human-in-the-loop guardrails.',
    examples: [
      { label: 'EG Wizard', href: '#projects' },
      { label: 'Aura', href: 'https://aura.bynoor.io' },
      { label: 'Nebula', href: 'https://nebula.bynoor.io' },
    ],
    note: 'Interested in building a web app or AI system.',
  },
  {
    num: '03',
    kicker: 'Advise',
    title: 'Technical & AI advisory',
    summary: 'An honest second opinion on AI strategy, SDK and API platforms, migrations, or what to cut before your team burns quarters.',
    examples: [
      { label: 'Selected impact', href: '#highlights' },
      { label: 'The Journey', href: '#journey' },
    ],
    note: 'Interested in technical or AI architecture advisory.',
  },
  {
    num: '04',
    kicker: 'Workshop',
    title: 'Team AI workshops & upskilling',
    summary: "Hands-on agentic and Copilot sessions run directly on your team's real codebase — never a recycled slide deck.",
    examples: [
      { label: '1st AI Champion', href: '#highlights' },
      { label: 'Code with Noor', href: '#teach' },
    ],
    note: 'Interested in a hands-on team AI workshop.',
  },
  {
    num: '05',
    kicker: 'Mentor',
    title: 'Career & interview coaching',
    summary: 'Mock loops, system design drills, and resume or portfolio teardowns calibrated to Amazon and Expedia Group hiring bars.',
    examples: [
      { label: 'Interview Prep Kit', href: '/technical-interview-preparation-kit/' },
      { label: 'Free courses', href: '#teach' },
    ],
    note: 'Interested in career or technical interview coaching.',
  },
];

export const fullTimeRole = {
  eyebrow: 'Full-time · Fast-lane',
  title: 'Hiring for a Senior, Staff, or Principal role?',
  summary: 'Open to select Staff, Principal, SDE III/IV, and AI Platform leadership roles across Amman, GCC, Europe, Canada, Australia, or remote.',
  links: buildTopicLinks(
    'Senior / Staff / Principal role',
    'Interested in discussing a Senior / Staff / Principal engineering role.'
  ),
  resumeHref: RESUME_HREF,
};

export const directChannels = [
  {
    id: 'email',
    label: 'Email',
    handle: EMAIL,
    href: `mailto:${EMAIL}`,
    external: false,
    arrow: '↗',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    handle: 'in/mohnoor94',
    href: 'https://www.linkedin.com/in/mohnoor94',
    external: true,
    arrow: '↗',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    handle: '@bynoor.io',
    href: 'https://www.instagram.com/bynoor.io',
    external: true,
    arrow: '↗',
  },
  {
    id: 'connect',
    label: 'All connect ways',
    handle: 'YouTube, GitHub, X',
    href: '#links',
    external: false,
    arrow: '↓',
  },
];
