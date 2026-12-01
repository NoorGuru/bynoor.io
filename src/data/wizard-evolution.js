export const wizardMeta = {
  eyebrow: 'Flagship · AI Developer Platform · Creator & Lead Architect',
  title: 'The Wizard',
  badge: 'Internal Platform',
  thesis:
    'The prompt was never the lasting part. Models improved every few months; what kept its value was the data, the guardrails, the honest report — and knowing what to delete.',
  description:
    'Invented to automate major Java service upgrades across Dropwizard and Spring Boot — turning weeks-long migrations into deterministic hours. Over 16 months, five major versions, and ~2,000 commits, it moved down the stack from a chat participant to a single-host plugin with four hand-written skills, a bundled MCP server, and release-generated version data.',
  tags: [
    'TypeScript / Node.js',
    'Java · Dropwizard & Spring Boot',
    'MCP Servers',
    'Agent Skills & Hooks',
    'Deterministic Build Validation',
  ],
  stats: [
    { value: 'Weeks → Hours', label: 'Migration Velocity' },
    { value: '5 Versions · 16 Mo', label: '~2,000 Commits · Chat → Plugin' },
    { value: '2 Frameworks', label: 'Dropwizard & Spring Boot · 1 Skillset' },
  ],
};

export const wizardEras = [
  {
    id: 'v1-v2',
    version: 'v1–v2',
    shortLabel: 'Chat Box',
    period: 'Mid 2025',
    layerTag: 'Prompt Layer',
    headline: 'A chat box that knew the guides',
    summary:
      'Started as a VS Code chat participant that scanned the workspace, picked the right Dropwizard guide, and injected it into the prompt. Reworked workspace version handling and deleted an early caching layer for correctness — the first time deleting code was the feature.',
    flow: ['Workspace Scan', 'Guide Lookup', 'Prompt Injection'],
    deltas: [
      { kind: 'add', text: '+ Workspace version analysis' },
      { kind: 'del', text: '- Caching layer (deleted)' },
    ],
  },
  {
    id: 'v3',
    version: 'v3',
    shortLabel: 'Agent',
    period: 'Dec 2025',
    layerTag: 'Tool Layer',
    headline: 'From advice to action',
    summary:
      'Introduced agent mode with tools to inspect repositories and edit files directly. That single shift moved the hard problem: writing good advice was no longer enough — the tool had to be right about live repository state.',
    flow: ['Repo State Tools', 'Agent Loop', 'Direct File Edits'],
    deltas: [
      { kind: 'add', text: '+ Analysis & file-edit tools' },
      { kind: 'meta', text: 'Δ Shift: advice → execution' },
    ],
  },
  {
    id: 'v4',
    version: 'v4',
    shortLabel: 'Monorepo',
    period: 'Feb 2026',
    layerTag: 'Multi-Host MCP',
    headline: 'Everywhere at once',
    summary:
      'Expanded outside VS Code into a monorepo: a shared core library, an MCP server for live project analysis, and a generator outputting instructions across four AI host formats. Broad reach — and a heavy surface area to keep in sync.',
    flow: ['Core Library', 'MCP Server', '4-Host Generator'],
    deltas: [
      { kind: 'add', text: '+ Monorepo + MCP server' },
      { kind: 'meta', text: '313 commits (v3 → v4)' },
    ],
  },
  {
    id: 'v5',
    version: 'v5',
    shortLabel: 'One Plugin',
    period: 'Oct 2026',
    layerTag: 'Skills + Guardrails',
    defaultActive: true,
    headline: 'One plugin, done properly',
    summary:
      'The biggest release started by deleting — stripping the VS Code extension, duplicated guides, and multi-host generator down to one single-host plugin, four hand-written skills, and a bundled server, pouring the freed space into trust:',
    trustSteps: [
      {
        num: '01',
        label: 'DATA',
        text: 'Versions ship from framework release reports, never model memory — missing data errors instead of guessing.',
      },
      {
        num: '02',
        label: 'BASELINE',
        text: 'Builds the untouched service first, one hop at a time; plans and edits only after approval.',
      },
      {
        num: '03',
        label: 'HARD STOP',
        text: 'When a blocker has no safe default, the run ends with a question instead of a creative guess.',
      },
      {
        num: '04',
        label: 'REPORT',
        text: 'A hook routes every build through The Wizard so unattended runs exit with one machine-readable status:',
      },
    ],
    reportStatuses: ['OK', 'PARTIAL', 'BLOCKED', 'DEGRADED'],
    deltas: [
      { kind: 'del', text: '- VS Code ext & generator (deleted)' },
      { kind: 'add', text: '+ 1 plugin · 4 skills · bundled server' },
      { kind: 'meta', text: '1,436 commits (v4 → v5)' },
    ],
  },
  {
    id: 'v5-1',
    version: 'v5.1',
    shortLabel: '2nd Stack',
    period: 'Nov 2026',
    layerTag: 'Multi-Framework',
    headline: 'Proving it was a design, not a rewrite',
    summary:
      'Added a second major Java framework family built on Spring Boot through the exact same upgrade skill and server. Zero duplicated skills, zero parallel tools — only new migration guides and release-generated version data.',
    flow: ['Dropwizard + Spring Boot', 'Same 4 Skills & Server', 'Data & Guides Only'],
    deltas: [
      { kind: 'add', text: '+ Spring Boot framework family' },
      { kind: 'meta', text: '0 duplicated skills' },
    ],
  },
  {
    id: 'next',
    version: 'Next',
    shortLabel: 'Platform',
    period: 'Horizon',
    layerTag: 'Shared Platform',
    headline: 'From migration tool to team platform',
    summary:
      'A narrow tool done properly became the foundation for shared developer tooling — expanding into framework advice, service scaffolding, infrastructure onboarding, and JDK AOT startup tuning on the same plugin, knowledge pipeline, and privacy-safe telemetry.',
    flow: ['Advise · Scaffold', 'Onboard · JDK AOT Perf', 'Shared Plugin + Telemetry'],
    deltas: [
      { kind: 'add', text: '+ Privacy-safe event telemetry' },
      { kind: 'meta', text: 'Direction in progress' },
    ],
  },
];
