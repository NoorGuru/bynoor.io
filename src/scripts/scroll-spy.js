/**
 * Scroll-spy module
 * Uses Intersection Observer to highlight the active navigation link
 * based on which section is currently visible in the viewport.
 * Also applies section-specific accent colors to the active link.
 */

// Map section IDs to their editorial accent colors (paper-safe, no neon)
const SECTION_ACCENTS = {
  highlights: '#8a6414',
  projects: '#265138',
  teach: '#8a6414',
  journey: '#265138',
  skills: '#1b1712',
  recommendations: '#265138',
  'work-with-me': '#265138',
  links: '#8a6414',
  'prep-kit': '#1a3a28',
};

export function initScrollSpy() {
  // Graceful degradation: if IntersectionObserver is unsupported, nav still works without active states
  if (!('IntersectionObserver' in window)) return;

  const sections = document.querySelectorAll('main > section[id]');
  const navLinks = document.querySelectorAll('.nav__link');
  const logoLink = document.querySelector('.nav__logo');

  if (!sections.length || !navLinks.length) return;

  // Track which sections are currently intersecting
  const visibleSections = new Map();

  /**
   * Sets the active nav link based on a section ID.
   * Removes active class from all links, then adds it to the matching one.
   * Also applies section-specific accent color via CSS custom property.
   */
  function setActiveLink(sectionId) {
    // Remove active class from all nav links and logo
    navLinks.forEach((link) => {
      link.classList.remove('nav__link--active');
      link.style.removeProperty('--nav-active-color');
    });
    if (logoLink) logoLink.classList.remove('nav__link--active');

    if (sectionId === 'hero') {
      // When hero is active, highlight the logo
      if (logoLink) logoLink.classList.add('nav__link--active');
      return;
    }

    // Find the nav link whose href matches the section ID
    const activeLink = document.querySelector(`.nav__link[href="#${sectionId}"]`);
    if (activeLink) {
      activeLink.classList.add('nav__link--active');
      // Apply section-specific accent color
      const accentColor = SECTION_ACCENTS[sectionId];
      if (accentColor) {
        activeLink.style.setProperty('--nav-active-color', accentColor);
      }
    }
  }

  /**
   * Determines which section should be active based on current state.
   */
  function updateActiveSection() {
    // Edge case: scrolled to very top — highlight logo/home
    if (window.scrollY < 100) {
      setActiveLink('hero');
      return;
    }

    // Edge case: scrolled to bottom — highlight Connect (last on-page section)
    if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 50) {
      setActiveLink('links');
      return;
    }

    // Find the topmost visible section (smallest top offset among visible ones)
    let topmostSection = null;
    let topmostTop = Infinity;

    visibleSections.forEach((entry, id) => {
      if (entry.isIntersecting) {
        const rect = entry.target.getBoundingClientRect();
        if (rect.top < topmostTop) {
          topmostTop = rect.top;
          topmostSection = id;
        }
      }
    });

    if (topmostSection) {
      setActiveLink(topmostSection);
    }
  }

  // Create observer with threshold and rootMargin to account for sticky header
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        visibleSections.set(entry.target.id, entry);
      });
      updateActiveSection();
    },
    {
      threshold: 0.2,
      rootMargin: '-64px 0px 0px 0px',
    }
  );

  // Observe all sections
  sections.forEach((section) => observer.observe(section));

  // Also update on scroll for edge cases (top/bottom detection).
  // Throttled via rAF: the handler reads layout (scrollHeight, rects),
  // so running it on every raw scroll event thrashes layout while scrolling.
  let scrollTicking = false;
  window.addEventListener(
    'scroll',
    () => {
      if (scrollTicking) return;
      scrollTicking = true;
      requestAnimationFrame(() => {
        scrollTicking = false;
        updateActiveSection();
      });
    },
    { passive: true }
  );
}
