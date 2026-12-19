import { describe, it, expect, beforeAll } from 'vitest';
import { readFileSync } from 'fs';
import { resolve } from 'path';
import { JSDOM } from 'jsdom';

let document;

beforeAll(() => {
  // Pages are rendered by Astro: assert against the built output.
  // Run `npm run build` before executing these tests.
  const html = readFileSync(resolve(__dirname, '../../dist/index.html'), 'utf-8');
  const dom = new JSDOM(html);
  document = dom.window.document;
});

describe('Hero Section', () => {
  it('has a profile image with descriptive alt text', () => {
    const img = document.querySelector('#hero img');
    expect(img).not.toBeNull();
    expect(img.getAttribute('alt')).toContain('Mohammad Noor Abu Khlaif');
  });

  it('has an h1 with the correct name', () => {
    const h1 = document.querySelector('#hero h1');
    expect(h1).not.toBeNull();
    expect(h1.textContent).toContain('Mohammad');
    expect(h1.textContent).toContain('Noor');
  });

  it('has the tagline text', () => {
    const tagline = document.querySelector('.hero__tagline');
    expect(tagline).not.toBeNull();
    expect(tagline.textContent).toContain('I build the systems other engineers build on');
  });

  it('has the subtitle text', () => {
    // In the redesigned hero, the subtitle/role info lives in the terminal output
    const heroSection = document.querySelector('#hero');
    expect(heroSection.textContent).toContain('Software Engineer');
  });

  it('has a "Book a conversation" CTA linking to cal.com', () => {
    const cta = document.querySelector('#hero a[href="https://cal.com/mohammad-noor"]');
    expect(cta).not.toBeNull();
    expect(cta.textContent).toContain("Book a conversation");
  });

  it('has the editorial byline with name, pedigree, and portrait photo', () => {
    const byline = document.querySelector('#hero .hero__byline');
    expect(byline).not.toBeNull();
    expect(byline.textContent).toContain('Mohammad Noor Abu Khlaif');
    expect(byline.textContent).toContain('Expedia Group');
    expect(byline.textContent).toContain('Amazon');

    const frame = byline.querySelector('.hero__portrait-frame');
    expect(frame).not.toBeNull();
    const img = frame.querySelector('img');
    expect(img).not.toBeNull();
    expect(img.getAttribute('src')).toBe('/profile-pic.png');
  });

  it('has inline email copy reassurance in hero', () => {
    const copyBtn = document.querySelector('#hero button[data-copy-email="hi@bynoor.io"]');
    expect(copyBtn).not.toBeNull();
    expect(copyBtn.textContent).toContain('hi@bynoor.io');
  });

  it('renders the hairline editorial proof rail', () => {
    const rail = document.querySelector('#hero .hero__rail');
    expect(rail).not.toBeNull();
    expect(rail.textContent).toContain('Weeks → Hours');
    expect(rail.textContent).toContain('100s upskilled');
    expect(rail.textContent).toContain('18.7K learners');
    expect(document.querySelector('#hero').textContent).not.toContain('EG Wizard');
    expect(document.documentElement.innerHTML).not.toMatch(/eg\s*wizard/i);
  });

  it('has typography brass accent on other engineers build on', () => {
    const brass = document.querySelector('#hero .hero__title .u-brass');
    expect(brass).not.toBeNull();
    expect(brass.textContent).toBe('other engineers build on');
  });
});

describe('Highlights Section', () => {
  it('renders the proof ledger with a figure and description per row', () => {
    const rows = document.querySelectorAll('#highlights .ledger__row');
    expect(rows.length).toBe(11);

    rows.forEach((row) => {
      expect(row.querySelector('.ledger__figure')).not.toBeNull();
      expect(row.querySelector('.ledger__desc')).not.toBeNull();
    });

    const figures = Array.from(rows).map((r) => r.querySelector('.ledger__figure').textContent);
    ['weeks → hours', '1st', '14 years', '100s', 'MIT'].forEach((figure) => {
      expect(figures).toContain(figure);
    });

    const featuredFigures = Array.from(
      document.querySelectorAll('#highlights .ledger__row--featured .ledger__figure')
    ).map((el) => el.textContent);
    expect(featuredFigures).toEqual(['weeks → hours', '1st', '14 years', '100s']);

    const secondaryFigures = Array.from(
      document.querySelectorAll('#highlights .ledger__secondary-list .ledger__figure')
    ).map((el) => el.textContent);
    expect(secondaryFigures.length).toBe(7);
    expect(secondaryFigures).toContain('15 min');
    expect(secondaryFigures).toContain('0');
  });
});

describe('Skills Section', () => {
  it('has all 3 skill layers', () => {
    const labels = document.querySelectorAll('#skills .skills__layer-label');
    expect(labels.length).toBe(3);

    const expectedLabels = ['build', 'architect', 'lead'];
    const actualLabels = Array.from(labels).map((l) => l.textContent);
    expectedLabels.forEach((label) => {
      expect(actualLabels).toContain(label);
    });
  });

  it('has all skill tokens present', () => {
    const tokens = document.querySelectorAll('#skills .skills__token');
    const allSkills = Array.from(tokens).map((t) => t.textContent);

    const expectedSkills = [
      'Kotlin', 'Java', 'Python', 'TypeScript', 'JavaScript', 'Scala',
      'Spring Boot', 'GraphQL', 'gRPC', 'AWS', 'React', 'Node.js', 'OpenAPI',
      'SDKs', 'Platform Engineering', 'AI-native Architectures', 'MCP Servers', 'Agent Frameworks', 'Microservices', 'Backend', 'Full-Stack',
      'Engineering Leadership', 'Mentoring & Coaching', 'Hiring & Bar Raising', 'AI Advocacy',
    ];

    expectedSkills.forEach((skill) => {
      expect(allSkills).toContain(skill);
    });
  });
});

describe('Links Section', () => {
  const expectedChannelHrefs = [
    'https://www.youtube.com/c/CodeWithNoor',
    'https://www.instagram.com/bynoor.io',
    'https://www.linkedin.com/in/mohnoor94',
    'https://github.com/mohnoor94',
    'https://x.com/mohnoor94',
  ];

  const expectedAnchorLinkHrefs = [
    'mailto:hi@bynoor.io',
  ];

  it('has all world cards and anchor links with correct hrefs', () => {
    const linksSection = document.querySelector('#links');
    expectedChannelHrefs.forEach((href) => {
      const link = linksSection.querySelector(`a.links__world[href="${href}"]`);
      expect(link, `Expected world card with href="${href}"`).not.toBeNull();
    });
    expectedAnchorLinkHrefs.forEach((href) => {
      const link = linksSection.querySelector(`a[href="${href}"]`);
      expect(link, `Expected anchor link with href="${href}"`).not.toBeNull();
    });
  });

  it('has "Book a conversation" button with correct href', () => {
    const linksSection = document.querySelector('#links');
    const cta = linksSection.querySelector('a.links__cta[href="https://cal.com/mohammad-noor"]');
    expect(cta).not.toBeNull();
    expect(cta.textContent).toContain('Book a conversation');
  });

  it('all links have target="_blank" and rel="noopener"', () => {
    const linksSection = document.querySelector('#links');
    const allLinks = linksSection.querySelectorAll('a[href^="https://"]');
    allLinks.forEach((link) => {
      expect(link.getAttribute('target')).toBe('_blank');
      expect(link.getAttribute('rel')).toContain('noopener');
    });
  });

  it('YouTube world has "Code with Noor" label', () => {
    const linksSection = document.querySelector('#links');
    const youtubeLink = linksSection.querySelector('a[href="https://www.youtube.com/c/CodeWithNoor"]');
    expect(youtubeLink).not.toBeNull();
    const label = youtubeLink.querySelector('.links__world-platform');
    expect(label.textContent).toBe('Code with Noor');
  });

  it('Instagram world points at @bynoor.io', () => {
    const linksSection = document.querySelector('#links');
    const instagramLink = linksSection.querySelector('a[href="https://www.instagram.com/bynoor.io"]');
    expect(instagramLink).not.toBeNull();
    expect(instagramLink.querySelector('.links__world-platform').textContent).toBe('Instagram');
    expect(instagramLink.textContent).toContain('@bynoor.io');
  });

  it('GitHub world references bynoorio product lab', () => {
    const linksSection = document.querySelector('#links');
    const githubLink = linksSection.querySelector('a[href="https://github.com/mohnoor94"]');
    expect(githubLink).not.toBeNull();
    expect(githubLink.textContent).toContain('@bynoorio');
    expect(githubLink.textContent).toContain('bynoorio product lab');
    expect(githubLink.getAttribute('aria-label')).toContain('bynoorio product lab');
    expect(githubLink.textContent).not.toContain('NoorGuru');
  });
});

describe('Projects Section', () => {
  it('has 2 project cards with correct URLs', () => {
    const projectCards = document.querySelectorAll('#projects .project-card');
    expect(projectCards.length).toBe(2);

    const areej = document.querySelector('#projects a[href="https://areej.io/"]');
    const hireFound = document.querySelector('#projects a[href="https://mohnoor94.github.io/hire-found/"]');

    expect(areej).not.toBeNull();
    expect(hireFound).not.toBeNull();
  });

  it('project cards open in new tabs', () => {
    const projectCards = document.querySelectorAll('#projects .project-card');
    projectCards.forEach((card) => {
      expect(card.getAttribute('target')).toBe('_blank');
      expect(card.getAttribute('rel')).toContain('noopener');
    });
  });

  it('has Nebula featured project with correct live URL and repo', () => {
    const nebulaLive = document.querySelector('#projects a[href="https://nebula.bynoor.io"]');
    expect(nebulaLive).not.toBeNull();
    expect(nebulaLive.getAttribute('target')).toBe('_blank');
    expect(nebulaLive.getAttribute('rel')).toContain('noopener');

    const nebulaRepo = document.querySelector('#projects a[href="https://github.com/bynoorio/nebula"]');
    expect(nebulaRepo).not.toBeNull();
    expect(nebulaRepo.getAttribute('target')).toBe('_blank');
    expect(nebulaRepo.getAttribute('rel')).toContain('noopener');
  });

  it('has Aura featured project with a live link and no public repo', () => {
    const auraLive = document.querySelector('#projects a[href="https://aura.bynoor.io"]');
    expect(auraLive).not.toBeNull();
    expect(auraLive.getAttribute('target')).toBe('_blank');
    expect(auraLive.getAttribute('rel')).toContain('noopener');

    expect(document.querySelector('#projects a[href="https://github.com/bynoorio/irec"]')).toBeNull();
  });

  it('featured project browser chrome has https URL pill, green status dot with LIVE · PRODUCTION, and window controls', () => {
    const auraUrl = document.querySelector('.projects__featured--aura .projects__browser-url');
    const nebulaUrl = document.querySelector('.projects__featured--nebula .projects__browser-url');
    expect(auraUrl.textContent).toContain('https://aura.bynoor.io');
    expect(nebulaUrl.textContent).toContain('https://nebula.bynoor.io');

    const statusBadges = document.querySelectorAll('#projects .projects__browser-status');
    expect(statusBadges.length).toBeGreaterThanOrEqual(2);
    statusBadges.forEach((badge) => {
      expect(badge.querySelector('.projects__browser-status-dot')).not.toBeNull();
      expect(badge.querySelector('.projects__browser-status-text').textContent).toContain('LIVE · PRODUCTION');
    });

    const windowControls = document.querySelectorAll('#projects .projects__browser-dots');
    expect(windowControls.length).toBeGreaterThanOrEqual(2);
    windowControls.forEach((dots) => {
      expect(dots.querySelector('.projects__browser-dot--close')).not.toBeNull();
      expect(dots.querySelector('.projects__browser-dot--min')).not.toBeNull();
      expect(dots.querySelector('.projects__browser-dot--expand')).not.toBeNull();
    });
  });

  it('has The Wizard flagship card with 5-era evolution console, v5 deep dive, and verified metrics', () => {
    const wizard = document.querySelector('.projects__featured--wizard');
    expect(wizard).not.toBeNull();

    const title = wizard.querySelector('.projects__featured-title');
    expect(title.textContent).toBe('The Wizard');

    const tabs = Array.from(wizard.querySelectorAll('[data-wizard-tab]'));
    expect(tabs.length).toBe(5);
    expect(tabs.map((t) => t.querySelector('.wizard-console__tab-ver').textContent)).toEqual([
      'v1–v2',
      'v3',
      'v4',
      'v5',
      'v5+',
    ]);

    const activeTabs = tabs.filter((t) => t.getAttribute('aria-selected') === 'true');
    expect(activeTabs.length).toBe(1);
    expect(activeTabs[0].id).toBe('wizard-tab-v5');

    const panels = Array.from(wizard.querySelectorAll('[data-wizard-panel]'));
    expect(panels.length).toBe(5);
    const vtClasses = ['.wb-vt-core', '.wb-vt-mcp', '.wb-vt-hosts', '.wb-vt-pipeline', '.wb-vt-outcome'];
    panels.forEach((panel) => {
      const svg = panel.querySelector('.wizard-blueprint__svg');
      expect(svg).not.toBeNull();
      vtClasses.forEach((cls) => {
        expect(svg.querySelectorAll(cls).length).toBeLessThanOrEqual(1);
      });
      expect(svg.querySelectorAll('.wb-vt-core').length).toBe(1);
      expect(svg.querySelectorAll('.wb-vt-mcp').length).toBe(1);
      expect(svg.querySelectorAll('.wb-vt-pipeline').length).toBe(1);
    });

    const stepper = wizard.querySelector('.wizard-console__stepper');
    expect(stepper).not.toBeNull();
    expect(stepper.querySelector('[data-wizard-prev]')).not.toBeNull();
    expect(stepper.querySelector('[data-wizard-next]')).not.toBeNull();

    const tabSteps = tabs.map((t) => t.style.getPropertyValue('--step').trim());
    expect(tabSteps).toEqual(['0', '1', '2', '3', '4']);
    expect(tabs.slice(0, 3).every((t) => t.classList.contains('is-passed'))).toBe(true);

    const visiblePanels = panels.filter((p) => !p.hasAttribute('hidden'));
    expect(visiblePanels.length).toBe(1);
    expect(visiblePanels[0].id).toBe('wizard-panel-v5');

    const v5Panel = visiblePanels[0];
    const deepDive = wizard.querySelector('.wizard-deepdive[data-wizard-subtabs]');
    expect(deepDive).not.toBeNull();
    expect(deepDive.closest('[data-wizard-panel]')).toBe(v5Panel);
    const subtabs = Array.from(deepDive.querySelectorAll('[data-wizard-subtab]'));
    const subpanels = Array.from(deepDive.querySelectorAll('[data-wizard-subpanel]'));
    expect(subtabs.length).toBe(4);
    expect(subpanels.length).toBe(4);
    expect(subtabs[0].getAttribute('aria-selected')).toBe('true');
    expect(subpanels[0].hasAttribute('hidden')).toBe(false);

    expect(deepDive.querySelectorAll('.wizard-tools__group').length).toBe(4);

    const v5Text = deepDive.textContent;
    ['check', 'upgrade', 'update-dependencies', 'migrate-imports'].forEach((skill) => {
      expect(v5Text).toContain(skill);
    });
    ['Build guard', 'Heartbeat', 'Stop collector'].forEach((hook) => {
      expect(v5Text).toContain(hook);
    });
    ['OK', 'PARTIAL', 'BLOCKED', 'DEGRADED'].forEach((status) => {
      expect(v5Text).toContain(status);
    });
    expect(v5Text).toContain('Unattended mode');
    expect(v5Panel.textContent).toContain('human-in-the-loop');

    const nextPanel = wizard.querySelector('#wizard-panel-beyond');
    expect(nextPanel).not.toBeNull();
    const nextText = nextPanel.textContent;
    expect(nextText).toContain('Beyond upgrades');
    expect(wizard.textContent).not.toMatch(/in progress|planned/i);
    expect(nextText).toContain('ahead-of-time caching');
    expect(nextText).toContain('Advise & scaffold');
    expect(nextText).not.toMatch(/GraphQL gateway|Project Leyden|service catalog/);

    const v4Text = wizard.querySelector('#wizard-panel-v4').textContent;
    ['Claude', 'Codex', 'Cursor', 'GitHub Copilot', 'Internal knowledge search'].forEach((name) => {
      expect(v4Text).toContain(name);
    });
    expect(v4Text).not.toMatch(/glean/i);
    expect(wizard.querySelector('#wizard-panel-v1-v2').textContent).not.toMatch(/cach/i);

    const cardText = wizard.textContent;
    expect(cardText).not.toMatch(/eg\s*wizard/i);
    expect(cardText).not.toContain('Expedia Group');
    expect(cardText).not.toContain('SVP');
    expect(cardText).not.toContain('Senior Directors');

    const stats = wizard.querySelectorAll('.projects__stat');
    expect(stats.length).toBe(3);
    const statsText = wizard.querySelector('.projects__featured-stats').textContent;
    expect(statsText).toContain('Weeks → Hours');
    expect(statsText).toContain('5 Versions · 16 Mo');
    expect(statsText).toContain('Zero Guessing');
    expect(wizard.textContent).not.toMatch(/~360|48 (live )?evals|17 (read-only|MCP|bundled)|single-host/i);
  });

  it('has featured case study cards in narrative order (The Wizard, Aura, Nebula)', () => {
    const aura = document.querySelector('.projects__featured--aura');
    const nebula = document.querySelector('.projects__featured--nebula');
    const wizard = document.querySelector('.projects__featured--wizard');

    expect(aura).not.toBeNull();
    expect(nebula).not.toBeNull();
    expect(wizard).not.toBeNull();

    // Check DOM order: The Wizard -> Aura -> Nebula
    const featuredArticles = document.querySelectorAll('#projects .projects__featured');
    expect(featuredArticles[0]).toBe(wizard);
    expect(featuredArticles[1]).toBe(aura);
    expect(featuredArticles[2]).toBe(nebula);
  });

  it('has zero em dashes anywhere in built site HTML', () => {
    const indexHtml = readFileSync(resolve(__dirname, '../../dist/index.html'), 'utf-8');
    const kitHtml = readFileSync(
      resolve(__dirname, '../../dist/technical-interview-preparation-kit/index.html'),
      'utf-8'
    );
    expect(indexHtml).not.toMatch(/—|&mdash;|&#8212;/);
    expect(kitHtml).not.toMatch(/—|&mdash;|&#8212;/);
  });
});

describe('Navigation', () => {
  it('has core section links present', () => {
    const nav = document.querySelector('nav');
    const links = nav.querySelectorAll('a');
    const hrefs = Array.from(links).map((l) => l.getAttribute('href'));

    expect(hrefs).toContain('#highlights');
    expect(hrefs).toContain('#projects');
    expect(hrefs).toContain('#journey');
    expect(hrefs).toContain('#teach');
    expect(hrefs).toContain('#work-with-me');
    expect(hrefs).toContain('#links');
  });

  it('renders 6 desktop navigation links matching vertical DOM order', () => {
    const navLinks = Array.from(document.querySelectorAll('.nav__links .nav__link'));
    const items = navLinks.map((l) => ({
      href: l.getAttribute('href'),
      text: l.textContent.trim().toLowerCase(),
    }));

    expect(items).toEqual([
      { href: '#highlights', text: 'proof' },
      { href: '#projects', text: 'shipped' },
      { href: '#journey', text: 'journey' },
      { href: '#teach', text: 'teaching' },
      { href: '#work-with-me', text: 'work with me' },
      { href: '#links', text: 'connect' },
    ]);
  });

  it('renders mobile menu links in order', () => {
    const mobileLinks = Array.from(document.querySelectorAll('.mobile-menu__link'));
    const items = mobileLinks.map((l) => ({
      text: l.textContent.trim().toLowerCase(),
      href: l.getAttribute('href'),
    }));

    expect(items).toEqual([
      { text: 'proof', href: '#highlights' },
      { text: 'shipped', href: '#projects' },
      { text: 'journey', href: '#journey' },
      { text: 'teaching', href: '#teach' },
      { text: 'work with me', href: '#work-with-me' },
      { text: 'connect', href: '#links' },
    ]);
  });

  it('has prep kit link accessible in page section and footer', () => {
    const kitLink = document.querySelector('#prep-kit a[href="/technical-interview-preparation-kit/"]');
    const footerKitLink = document.querySelector('footer a[href="/technical-interview-preparation-kit/"]');
    expect(kitLink).not.toBeNull();
    expect(footerKitLink).not.toBeNull();
  });

  it('renders desktop More dropdown with Technical Interview Preparation Kit link', () => {
    const moreTrigger = document.querySelector('.nav__dropdown-trigger');
    expect(moreTrigger).not.toBeNull();
    expect(moreTrigger.textContent).toContain('More');

    const kitLink = document.querySelector('.nav__dropdown-menu a[href="/technical-interview-preparation-kit/"]');
    expect(kitLink).not.toBeNull();
    expect(kitLink.textContent).toContain('Technical Interview Prep Kit');
  });

  it('renders desktop More dropdown with links to Aura, Nebula, Present, Void', () => {
    const dropdown = document.querySelector('.nav__dropdown-menu');
    expect(dropdown.querySelector('a[href="https://aura.bynoor.io"]')).not.toBeNull();
    expect(dropdown.querySelector('a[href="https://nebula.bynoor.io"]')).not.toBeNull();
    expect(dropdown.querySelector('a[href="https://present.bynoor.io"]')).not.toBeNull();
    expect(dropdown.querySelector('a[href="https://void.bynoor.io"]')).not.toBeNull();
  });

  it('renders mobile More accordion with Technical Interview Preparation Kit link', () => {
    const moreTrigger = document.querySelector('.mobile-menu__accordion-trigger');
    expect(moreTrigger).not.toBeNull();
    expect(moreTrigger.textContent).toContain('More');

    const kitLink = document.querySelector('.mobile-menu__drawer a[href="/technical-interview-preparation-kit/"]');
    expect(kitLink).not.toBeNull();
    expect(kitLink.textContent).toContain('Technical Interview Prep Kit');
  });

  it('renders mobile More accordion with links to Aura, Nebula, Present, Void', () => {
    const drawer = document.querySelector('.mobile-menu__drawer');
    expect(drawer.querySelector('a[href="https://aura.bynoor.io"]')).not.toBeNull();
    expect(drawer.querySelector('a[href="https://nebula.bynoor.io"]')).not.toBeNull();
    expect(drawer.querySelector('a[href="https://present.bynoor.io"]')).not.toBeNull();
    expect(drawer.querySelector('a[href="https://void.bynoor.io"]')).not.toBeNull();
  });
});

describe('Footer', () => {
  it('has footer with branding and year placeholder', () => {
    const footer = document.querySelector('footer.footer');
    expect(footer).not.toBeNull();
    expect(footer.textContent).toContain('noor');
    expect(footer.querySelector('.footer__arc')).toBeNull();
    expect(footer.textContent).not.toContain('14 years');
    expect(footer.textContent).not.toContain('13 years');
    expect(footer.querySelector('.footer__copy')?.textContent).not.toContain('2012');
    expect(footer.querySelector('.footer__philosophy')).not.toBeNull();
    expect(footer.querySelector('.footer__capsule')).not.toBeNull();
    expect(footer.querySelector('.footer__socials')).not.toBeNull();
    // The year is filled by JS at runtime; check the span exists
    const yearSpan = footer.querySelector('#year');
    expect(yearSpan).not.toBeNull();
  });

  it('lists all bynoor ecosystem sites and guides in the footer directory', () => {
    const directory = document.querySelector('footer.footer .footer__directory');
    expect(directory).not.toBeNull();

    const expectedSites = [
      ['https://aura.bynoor.io', 'aura.bynoor.io'],
      ['https://nebula.bynoor.io', 'nebula.bynoor.io'],
      ['https://present.bynoor.io', 'present.bynoor.io'],
      ['https://void.bynoor.io', 'void.bynoor.io'],
    ];

    for (const [href, host] of expectedSites) {
      const link = directory.querySelector(`a[href="${href}"]`);
      expect(link).not.toBeNull();
      expect(link.getAttribute('target')).toBe('_blank');
      expect(link.getAttribute('rel')).toContain('noopener');
      expect(link.textContent).toContain(host);
    }

    const kitLink = directory.querySelector('a[href="/technical-interview-preparation-kit/"]');
    expect(kitLink).not.toBeNull();
    expect(kitLink.textContent).toContain('Technical Interview Prep Kit');
  });
});

describe('SEO', () => {
  it('has Open Graph tags present', () => {
    const ogTitle = document.querySelector('meta[property="og:title"]');
    const ogDesc = document.querySelector('meta[property="og:description"]');
    const ogImage = document.querySelector('meta[property="og:image"]');
    const ogUrl = document.querySelector('meta[property="og:url"]');

    expect(ogTitle).not.toBeNull();
    expect(ogDesc).not.toBeNull();
    expect(ogImage).not.toBeNull();
    expect(ogUrl).not.toBeNull();
  });

  it('has valid JSON-LD Person schema', () => {
    const script = document.querySelector('script[type="application/ld+json"]');
    expect(script).not.toBeNull();

    const schema = JSON.parse(script.textContent);
    expect(schema['@context']).toBe('https://schema.org');
    expect(schema['@type']).toBe('Person');
    expect(schema.name).toBe('Mohammad Noor Abu Khlaif');
    expect(schema.url).toBeDefined();
    expect(schema.jobTitle).toBeDefined();
    expect(schema.sameAs).toBeInstanceOf(Array);
    expect(schema.sameAs.length).toBeGreaterThan(0);
  });

  it('title is ≤ 60 characters', () => {
    const title = document.querySelector('title');
    expect(title).not.toBeNull();
    expect(title.textContent.length).toBeLessThanOrEqual(60);
  });

  it('meta description is between 50 and 160 characters', () => {
    const desc = document.querySelector('meta[name="description"]');
    expect(desc).not.toBeNull();
    const content = desc.getAttribute('content');
    expect(content.length).toBeGreaterThanOrEqual(50);
    expect(content.length).toBeLessThanOrEqual(160);
  });
});

describe('Accessibility', () => {
  it('skip-nav link is the first focusable element', () => {
    // jsdom parses <noscript> content as focusable, but real browsers with JS
    // enabled never render it — exclude it to test what keyboard users get.
    const allFocusable = Array.from(
      document.querySelectorAll('a[href], button, input, textarea, select, [tabindex]:not([tabindex="-1"])')
    ).filter((el) => !el.closest('noscript'));
    const first = allFocusable[0];
    expect(first).not.toBeNull();
    expect(first.classList.contains('skip-nav')).toBe(true);
    expect(first.getAttribute('href')).toBe('#main-content');
  });

  it('semantic landmarks are present', () => {
    expect(document.querySelector('header')).not.toBeNull();
    expect(document.querySelector('nav')).not.toBeNull();
    expect(document.querySelector('main')).not.toBeNull();
    expect(document.querySelector('footer')).not.toBeNull();
  });

  it('icon links have ARIA labels', () => {
    const heroSocial = document.querySelectorAll('#hero .hero__social-link, #hero .hero__social-links a');
    heroSocial.forEach((link) => {
      expect(link.getAttribute('aria-label')).toBeTruthy();
    });

    const worldCards = document.querySelectorAll('#links .links__world');
    expect(worldCards.length).toBeGreaterThan(0);
    worldCards.forEach((link) => {
      expect(link.getAttribute('aria-label')).toBeTruthy();
    });
  });
});

describe('Journey Section', () => {
  it('renders 3 acts and 1 throughline in order', () => {
    const acts = document.querySelectorAll('#journey .journey__act');
    expect(acts.length).toBe(3);

    const companies = Array.from(
      document.querySelectorAll('#journey .journey__company')
    ).map((el) => el.textContent.trim());

    expect(companies).toEqual([
      'Expedia Group',
      'Amazon',
      'Wiley (Atypon)',
      'Code with Noor',
    ]);
  });

  it('has exactly one featured entry and it is the Edge & API Platform role', () => {
    const featured = document.querySelectorAll(
      '#journey .journey__entry--featured'
    );
    expect(featured.length).toBe(1);

    const title = featured[0].querySelector('.journey__role-title');
    expect(title).not.toBeNull();
    expect(title.textContent.trim()).toBe('SDE III, Edge & API Platform');

    const status = featured[0].querySelector('.journey__role-status');
    expect(status).not.toBeNull();
    expect(status.textContent.trim()).toBe('Current Role');
  });

  it('preserves all role titles and periods verbatim', () => {
    const roleTitles = Array.from(
      document.querySelectorAll(
        '#journey .journey__role-title, #journey .journey__index-title'
      )
    ).map((el) => el.textContent.trim());

    expect(roleTitles).toEqual([
      'SDE III, Edge & API Platform',
      'SDE III, Partner Developer Experience',
      'SDE III, InsurTech',
      'Software Development Engineer',
      'Software Engineer, Mid Level',
      'Software Engineer',
    ]);

    const rolePeriods = Array.from(
      document.querySelectorAll('#journey .journey__role-period')
    ).map((el) => el.textContent.trim());

    expect(rolePeriods).toEqual([
      'Jul 2025 – Present',
      'Jul 2022 – Jun 2025',
      'Dec 2021 – Jul 2022',
    ]);

    const employerPeriods = Array.from(
      document.querySelectorAll('#journey .journey__chapter-meta .journey__period')
    ).map((el) => el.textContent.trim());

    expect(employerPeriods).toEqual([
      'Dec 2021 – Present',
      'Sep 2019 – Dec 2021',
      'Feb 2017 – Sep 2019',
      'Feb 2013 – Present',
    ]);

    const durations = Array.from(
      document.querySelectorAll('#journey .journey__duration')
    ).map((el) => el.textContent.trim());

    expect(durations).toEqual(['2 years 4 months', '2 years 8 months']);
  });

  it('preserves all descriptions and highlights verbatim', () => {
    const expediaDescs = Array.from(
      document.querySelectorAll(
        '#journey [data-company="expedia"] .journey__role-desc'
      )
    ).map((el) => el.textContent.trim());

    expect(expediaDescs).toEqual([
      "Architecting AI-powered infrastructure and core platforms. Invented an internal AI migration platform that became the team's 3-year strategic roadmap. Co-shaping platform vision with senior leadership.",
      'Owned the SDK platform powering partner integrations, serving millions of daily requests. Transformed the architecture from centralized bottleneck to self-service model across business lines.',
      'Built modern insurance products across the full stack. Took on engineering leadership early: mentoring engineers, participating in hiring, and raising team standards.',
    ]);

    const amazonHighlights = Array.from(
      document.querySelectorAll('#journey .journey__highlight p')
    ).map((el) => el.textContent.trim());

    expect(amazonHighlights).toEqual([
      'Architected "Kayl," a pluggable TypeScript library for recording user experience events on Seller Central. Led the full design with L8 to L6 engineers. Started as a temp solution, outlived my tenure by 3+ years.',
      'Picked up React in weeks to lead a frontend project in Seller Central. Quickly became a go-to reference despite a backend focus.',
      'Led projects enhancing multi-language listing experience for Amazon sellers across US, UAE, KSA, Egypt, China, and more.',
      "Trained and mentored engineers while leading multiple projects. Interviewed and hired tens of engineers through Amazon's bar-raising process.",
    ]);

    const wileyDescs = Array.from(
      document.querySelectorAll('#journey .journey__index-desc')
    ).map((el) => el.textContent.trim());

    expect(wileyDescs).toEqual([
      'Led the creation of a standalone automation framework for large-scale system migration using Java, Selenium Grid, and AWS.',
      'Designed and developed mid-tier and front-end layers of Atypon Insights, a web analytics platform for academic publishers.',
    ]);

    const throughlineNote = document
      .querySelector('#journey .journey__throughline-note')
      ?.textContent.trim();
    expect(throughlineNote).toBe(
      'Teaching programming on YouTube since 2013. The throughline that predates and outlasts every role.'
    );
  });

  it('brass figures match existing facts only', () => {
    const figures = Array.from(
      document.querySelectorAll('#journey .journey__figure-value')
    ).map((el) => el.textContent.trim());

    expect(figures).toEqual(['3-year', 'Millions', '< 1', '5+', '3+']);

    const throughlineFigures = Array.from(
      document.querySelectorAll('#journey .journey__throughline-stat-value')
    ).map((el) => el.textContent.trim());

    expect(throughlineFigures).toEqual(['18.7K', '760K+']);

    const wileyFigure = document.querySelector(
      '#journey [data-company="wiley"] .journey__figure'
    );
    expect(wileyFigure).toBeNull();
  });

  it('heading outline is h2 then h3 companies then h4 roles', () => {
    const headings = Array.from(
      document.querySelectorAll(
        '#journey h1, #journey h2, #journey h3, #journey h4, #journey h5, #journey h6'
      )
    );
    const headingTags = headings.map((h) => h.tagName);

    expect(headingTags).toEqual([
      'H2',
      'H3',
      'H4',
      'H4',
      'H4',
      'H3',
      'H4',
      'H3',
      'H4',
      'H4',
      'H3',
    ]);

    const h2s = document.querySelectorAll('#journey h2');
    expect(h2s.length).toBe(1);
    expect(h2s[0].id).toBe('journey-heading');
  });

  it('no interactive or focusable elements inside journey', () => {
    const interactive = document.querySelectorAll(
      '#journey a, #journey button, #journey [tabindex]'
    );
    expect(interactive.length).toBe(0);
  });

  it('decorative nodes and highlight icons are aria-hidden', () => {
    const nodes = document.querySelectorAll('#journey .journey__node');
    expect(nodes.length).toBeGreaterThan(0);
    nodes.forEach((node) => {
      expect(node.getAttribute('aria-hidden')).toBe('true');
    });

    const highlightIcons = document.querySelectorAll(
      '#journey .journey__highlight-icon'
    );
    expect(highlightIcons.length).toBe(4);
    highlightIcons.forEach((icon) => {
      expect(icon.getAttribute('aria-hidden')).toBe('true');
    });
  });

  it('tags are list items with an accessible label', () => {
    const tagLists = document.querySelectorAll('#journey .journey__tags');
    expect(tagLists.length).toBe(4);

    tagLists.forEach((list) => {
      expect(list.tagName).toBe('UL');
      expect(list.getAttribute('aria-label')).toBeTruthy();
    });

    const tags = document.querySelectorAll('#journey .journey__tag');
    expect(tags.length).toBe(20);
    tags.forEach((tag) => {
      expect(tag.tagName).toBe('LI');
    });
  });
});

describe('Work With Me Section', () => {
  it('sits directly between #teach and #links', () => {
    const sections = Array.from(document.querySelectorAll('main > section[id]')).map((s) => s.id);
    const teachIdx = sections.indexOf('teach');
    const workIdx = sections.indexOf('work-with-me');
    const linksIdx = sections.indexOf('links');

    expect(workIdx).toBeGreaterThan(-1);
    expect(workIdx).toBe(teachIdx + 1);
    expect(linksIdx).toBe(workIdx + 1);
  });

  it('renders 5 unboxed engagement rows without per-card CTAs or kickers, and includes speaking + Present', () => {
    const items = document.querySelectorAll('#work-with-me .workwith__item');
    expect(items.length).toBe(5);
    expect(document.querySelectorAll('#work-with-me .workwith__action').length).toBe(0);
    expect(document.querySelectorAll('#work-with-me .workwith__kicker').length).toBe(0);

    items.forEach((item) => {
      const title = item.querySelector('.workwith__item-title');
      const desc = item.querySelector('.workwith__item-desc');
      const exampleLinks = item.querySelectorAll('.workwith__examples a');

      expect(title).not.toBeNull();
      expect(desc).not.toBeNull();
      expect(exampleLinks.length).toBeGreaterThan(0);
    });

    const presentLink = document.querySelector('#work-with-me a[href="https://present.bynoor.io"]');
    expect(presentLink).not.toBeNull();
  });

  it('renders sticky connect card with Cal, direct mailto Email, LinkedIn, Instagram, and #links anchor (no copy button or Arabic)', () => {
    const section = document.querySelector('#work-with-me');
    expect(section.querySelector('a.workwith__cta[href="https://cal.com/mohammad-noor"]')).not.toBeNull();
    expect(section.querySelector('a.workwith__channel-link[href="mailto:hi@bynoor.io"]')).not.toBeNull();
    expect(section.querySelector('[data-copy-email]')).toBeNull();
    expect(section.querySelector('[lang="ar"]')).toBeNull();
    expect(section.querySelector('a.workwith__channel-link[href="https://www.linkedin.com/in/mohnoor94"]')).not.toBeNull();
    expect(section.querySelector('a.workwith__channel-link[href="https://www.instagram.com/bynoor.io"]')).not.toBeNull();
    expect(section.querySelector('a.workwith__channel-link[href="#links"]')).not.toBeNull();
  });

  it('renders full-time roles card with resume PDF link and no duplicate Cal or mailto links', () => {
    const hiring = document.querySelector('#work-with-me .workwith__hiring');
    expect(hiring).not.toBeNull();
    expect(hiring.querySelector('a[href="/mohammad-noor-abu-khlaif-software-engineer-resume.pdf"]')).not.toBeNull();
    expect(hiring.querySelector('a[href^="https://cal.com"]')).toBeNull();
    expect(hiring.querySelector('a[href^="mailto:"]')).toBeNull();
  });

  it('opens all external https links in a new tab with rel="noopener"', () => {
    const externalLinks = document.querySelectorAll('#work-with-me a[href^="https://"]');
    expect(externalLinks.length).toBeGreaterThan(0);
    externalLinks.forEach((link) => {
      expect(link.getAttribute('target')).toBe('_blank');
      expect(link.getAttribute('rel')).toContain('noopener');
    });
  });
});

describe('Standalone Connect Page & Shortlinks', () => {
  it('builds /connect/ with single h1, canonical URL, back link, prefixed anchors, and 5 offerings', () => {
    const connectHtml = readFileSync(resolve(__dirname, '../../dist/connect/index.html'), 'utf-8');
    const connectDoc = new JSDOM(connectHtml).window.document;

    const h1s = connectDoc.querySelectorAll('h1');
    expect(h1s.length).toBe(1);
    expect(h1s[0].textContent.trim()).toBe('Work with me');

    const canonical = connectDoc.querySelector('link[rel="canonical"]');
    expect(canonical?.getAttribute('href')).toBe('https://bynoor.io/connect/');

    expect(connectDoc.querySelector('#work-with-me.workwith--standalone')).not.toBeNull();
    expect(connectDoc.querySelector('a.workwith__back[href="/"]')).not.toBeNull();
    expect(connectDoc.querySelector('a.workwith__channel-link[href="/#links"]')).not.toBeNull();
    expect(connectDoc.querySelectorAll('#work-with-me .workwith__item').length).toBe(5);
    expect(connectDoc.querySelectorAll('#work-with-me .workwith__action').length).toBe(0);
  });

  it('copies _redirects shortlinks into dist/', () => {
    const redirects = readFileSync(resolve(__dirname, '../../dist/_redirects'), 'utf-8');
    expect(redirects).toContain('/work');
    expect(redirects).toContain('/connect');
    expect(redirects).toContain('/cal');
    expect(redirects).toContain('https://cal.com/mohammad-noor');
    expect(redirects).toContain('/meet');
    expect(redirects).toContain('/cv');
    expect(redirects).toContain('/resume');
    expect(redirects).toContain('/mohammad-noor-abu-khlaif-software-engineer-resume.pdf');
  });
});

