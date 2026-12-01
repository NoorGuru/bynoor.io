export const wizardMeta = {
  eyebrow: 'Flagship · Internal AI developer platform · Creator & lead architect',
  title: 'The Wizard',
  thesisLead: 'Built to outlast the model.',
  thesisBody:
    'It started when few engineers trusted AI with real work, on a problem that took weeks. Models improved underneath it every few months. What lasted was never the prompt: the data, the guardrails, the honest report, and knowing what to delete.',
  description:
    'Invented to automate major Java service upgrades across Dropwizard and Spring Boot, turning weeks-long migrations into deterministic hours. Over 16 months, five major versions, and ~2,000 commits, it grew from a VS Code chat participant into a unified plugin the whole team builds on, with server-routed skills, a built-in MCP server, and fail-open hooks.',
  tags: [
    'TypeScript / Node.js',
    'Java · Dropwizard & Spring Boot',
    'MCP Servers',
    'Agent Skills & Hooks',
    'Deterministic Build Validation',
  ],
  stats: [
    { value: 'Weeks → Hours', label: 'Migration Velocity · Dropwizard & Spring Boot' },
    { value: '5 Versions · 16 Mo', label: '~2,000 Commits · Chat box to team platform' },
    { value: 'Zero Guessing', label: 'Live version data · Unattended or human-in-the-loop' },
  ],
};

export const wizardV5DeepDive = [
  {
    id: 'skills',
    label: 'Skills',
    badge: 'Server-routed',
    intro:
      'Every skill starts with the same project-analysis tool, and its routing block lets the server decide the route, not the model. v5.0 shipped the upgrade skills below; the same framework now carries new skills beyond upgrades.',
    items: [
      {
        name: 'check',
        mode: 'Read-only',
        modeKind: 'readonly',
        detail:
          'Reports framework, version, and next hop. Gives GO, CONDITIONAL GO, NO-GO, or UNKNOWN verdicts with blockers on Dropwizard, and status on Spring Boot. Never starts an edit.',
      },
      {
        name: 'upgrade',
        mode: 'Edits files',
        modeKind: 'edits',
        detail:
          'Runs one full major-version hop across Dropwizard or Spring Boot: preflight, target versions, plan approval, baseline build, POMs, imports, auth, config, tests, a bounded fix loop, and a report.',
      },
      {
        name: 'update-dependencies',
        mode: 'Edits files',
        modeKind: 'edits',
        detail:
          'Standalone Maven POM slice: parent POM, coordinate renames, managed pins, auth dependencies, transitive conflicts, and patch or minor bumps.',
      },
      {
        name: 'migrate-imports',
        mode: 'Edits files',
        modeKind: 'edits',
        detail:
          'Java and Kotlin import rewrites for one hop (javax to jakarta, package moves, Jetty EE10), sharing its reference data with upgrade.',
      },
    ],
  },
  {
    id: 'tools-hooks',
    label: 'Tools & hooks',
    badge: 'Fail-open backstops',
    intro:
      'The MCP server ships inside the plugin and delegates to a testable core with injected file and process access. No tool edits project source directly. Dependency-free Node hooks act as fail-open backstops (always exiting 0) while the contract remains the control.',
    toolGroups: [
      {
        name: 'Project analysis',
        detail:
          'Framework and routing fingerprint, POM target diff, import scan, transitive dependency tree, and build validation.',
      },
      {
        name: 'Knowledge lookup',
        detail:
          'Sectioned migration guides, live versions of dependencies and tools, and coordinate hop mappings.',
      },
      {
        name: 'Telemetry & report',
        detail:
          'Closed-vocabulary step logging that shows leadership how it is used, and Markdown run report assembly.',
      },
      {
        name: 'Enterprise research',
        detail:
          'Internal document, code, and web search, plus Q&A. Results are treated as leads to verify, never truth.',
      },
    ],
    hooks: [
      {
        name: 'Build guard',
        event: 'Before shell',
        detail:
          'Denies raw Maven or Gradle build and test goals during an active migration and redirects to the build-validation tool (human override supported).',
      },
      {
        name: 'Heartbeat',
        event: 'After edit',
        detail:
          'Appends each edited file to a local sidecar log that populates the final report Files Edited section.',
      },
      {
        name: 'Stop collector',
        event: 'Session stop',
        detail:
          'Runs the bundled report CLI if a migration ended without a report, and verifies the unattended result line.',
      },
    ],
  },
  {
    id: 'knowledge-guardrails',
    label: 'Knowledge & guardrails',
    badge: 'Zero guessing',
    intro:
      'Version data comes live from release reports and internal sources, never edited by hand. Guides hold template placeholders rendered at runtime, and an evidence manifest quotes source anchors verified in tests. Missing data errors instead of falling back to model memory.',
    principles: [
      'Floors, not pins: guidance states a minimum version plus a dependency-tree check.',
      'Explicit overrides carry a recorded fact and are flagged stale when upstream moves.',
      'Unattended mode, new in v5, runs alongside human-in-the-loop. It starts with a preflight (clean tree, non-default branch, JDK and registry check), never commits or pushes, and ends with one machine-readable status:',
    ],
    statuses: [
      {
        code: 'OK',
        kind: 'ok',
        detail:
          'Build validated green. Details can still note deploy blockers such as an older Dockerfile JDK.',
      },
      {
        code: 'PARTIAL',
        kind: 'partial',
        detail:
          'Some steps ran, but the build did not end green or files changed after the last green build.',
      },
      {
        code: 'BLOCKED',
        kind: 'blocked',
        detail:
          'Stopped intentionally: a gate with no safe default fired, preflight failed, baseline was already broken, or a JDK is missing.',
      },
      {
        code: 'DEGRADED',
        kind: 'degraded',
        detail: 'The bundled server or dependency registry was unavailable.',
      },
    ],
  },
  {
    id: 'testing',
    label: 'Layered testing',
    badge: 'Deterministic first',
    intro:
      'One CI gate runs build, type check, lint, every suite, contract checks, and manifest validation across Node versions. Every fix is broken once to prove the test fails, test counts are compared (never just 0 failed), and eval prompts never steer the model.',
    layers: [
      {
        num: 'L1',
        name: 'Deterministic tests',
        detail:
          'Node built-in runner with mock filesystems, injected process runners, and real stdio JSON-RPC integration tests.',
      },
      {
        num: 'L2',
        name: 'Authoring & contract gates',
        detail:
          'Validates skill frontmatter, hook pins, telemetry contract sync, doc links, and release-skew compatibility.',
      },
      {
        num: 'L3',
        name: 'Recorded evals',
        detail:
          'Freezes exact tool outputs per case; any tool-output change fails tests until re-recorded with a reviewed diff.',
      },
      {
        num: 'L4',
        name: 'Live evals & real runs',
        detail:
          'Trigger and behavior evals on fixture repos against real models with hand-written graders, plus unattended checks on scratch services.',
      },
    ],
  },
];

export const wizardEras = [
  {
    id: 'v1-v2',
    version: 'v1–v2',
    shortLabel: 'Chat Box',
    period: 'Mid 2025',
    depth: '01',
    layer: 'Prompt',
    headline: 'AI on a real problem, early',
    summary:
      'Built when few engineers were using AI on real work: a VS Code chat participant on GitHub Copilot that scanned the workspace, picked the right Dropwizard guide, and put it in the prompt. Upgrades that took engineers weeks became a guided conversation. It was one of the first real problems at the company solved with AI, and it was challenged hard until the results proved it right.',
    caption: 'Inside VS Code: the workspace and the right guide go into one Copilot prompt.',
    deltas: [
      { kind: 'add', text: 'VS Code chat participant on GitHub Copilot' },
      { kind: 'add', text: 'Workspace version analysis' },
      { kind: 'meta', text: '45 commits' },
    ],
  },
  {
    id: 'v3',
    version: 'v3',
    shortLabel: 'Agent',
    period: 'Dec 2025',
    depth: '02',
    layer: 'Tools',
    headline: 'From advice to action',
    summary:
      'Introduced agent mode with tools to inspect repositories and edit files directly. That single shift moved the hard problem: writing good advice was no longer enough, the tool had to be right about live repository state.',
    caption: 'A closed loop: the agent reads live repository state, then edits the files itself.',
    deltas: [
      { kind: 'add', text: 'Analysis & file-edit tools' },
      { kind: 'meta', text: 'Shift: advice → execution' },
    ],
  },
  {
    id: 'v4',
    version: 'v4',
    shortLabel: 'Every AI',
    period: 'Feb 2026',
    depth: '03',
    layer: 'MCP',
    headline: 'Every assistant, one engine',
    summary:
      'The biggest transformation yet. A monorepo with a shared core let the Wizard work with every AI assistant engineers were using: Claude, Codex, and Cursor, with the VS Code extension kept for GitHub Copilot users. It added MCP for the first time, and could search internal company knowledge at run time to unblock itself when stuck.',
    caption: 'One shared core serves every assistant, and asks company knowledge for help when stuck.',
    deltas: [
      { kind: 'add', text: 'Claude, Codex & Cursor support' },
      { kind: 'add', text: 'First MCP server' },
      { kind: 'add', text: 'Internal knowledge search at run time' },
      { kind: 'meta', text: '313 commits (v3 → v4)' },
    ],
  },
  {
    id: 'v5',
    version: 'v5',
    shortLabel: 'The Core',
    period: 'Oct–Nov 2026',
    depth: '04',
    layer: 'Skills & hooks',
    layerDetail: 'Skills, hooks & multi-stack',
    defaultActive: true,
    headline: 'From my tool to the team’s product',
    summary:
      'An even bigger transformation, and it started by deleting. The VS Code extension, duplicated guides, and per-host generator gave way to one unified plugin with its MCP server built in, live versions of dependencies and tools, telemetry that shows leadership how it is used, and, for the first time, unattended runs alongside human-in-the-loop. The framework got simpler so it could carry more than Dropwizard: Spring Boot shipped through the same skill and server in v5.1, and the Wizard became the team’s product instead of one engineer’s upgrade tool.',
    caption: 'Three surfaces pruned. Every upgrade runs preflight, baseline, edit, validate and report, and ends on one status.',
    deltas: [
      { kind: 'del', text: 'VS Code extension' },
      { kind: 'del', text: 'Per-host generator & duplicated guides' },
      { kind: 'add', text: 'Unified plugin with built-in MCP server' },
      { kind: 'add', text: 'Unattended mode alongside human-in-the-loop' },
      { kind: 'add', text: 'Live versions, telemetry & company tool integrations' },
      { kind: 'add', text: 'Spring Boot in v5.1 (no duplicated skills)' },
      { kind: 'meta', text: '1,436 commits (v4 → v5)' },
    ],
  },
  {
    id: 'beyond',
    version: 'v5+',
    shortLabel: 'Beyond',
    period: 'Beyond upgrades',
    depth: '05',
    layer: 'Service lifecycle',
    layerDetail: 'Shared developer platform',
    headline: 'Beyond migrations, across the service lifecycle',
    summary:
      'The plugin, knowledge pipeline, and default-deny telemetry from v5 (closed values and counts only, never free text) are the foundation for work past upgrades: choosing and creating services, onboarding them, making them faster, and keeping their costs in check, wired into internal developer tools.',
    caption: 'The same plugin and knowledge pipeline, at the centre of the service lifecycle.',
    tracks: [
      {
        name: 'Advise & scaffold',
        detail:
          'Choosing the right framework and service shape, then creating new services already registered with internal tooling.',
      },
      {
        name: 'Onboard',
        detail:
          'Taking a new service from first pipeline to a running environment, with explicit human approval at every step.',
      },
      {
        name: 'Performance',
        detail:
          'Faster, leaner services, starting with JDK ahead-of-time caching for startup, measured before and after.',
      },
      {
        name: 'Cost',
        detail:
          'Evidence-driven application and infrastructure cost tuning that keeps recommendations separate from measured results.',
      },
    ],
    deltas: [
      { kind: 'add', text: 'Advise & scaffold new services' },
      { kind: 'add', text: 'Onboarding with human approval' },
      { kind: 'add', text: 'Performance, starting with AOT caching' },
      { kind: 'add', text: 'Application & infrastructure cost' },
    ],
  },
];
