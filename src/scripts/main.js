// Main application module
import { initNavigation } from './navigation.js';
import { initScrollSpy } from './scroll-spy.js';
import { initAnimationEngine, initParallax, initSectionAccentReveal, initJourneyRail } from './animation-engine.js';
import { initScrollProgress } from './scroll-progress.js';
import { initRecommendations } from './recommendations.js';
import { initTeachFacade } from './teach-facade.js';
import { initDisclosurePaintFix } from './disclosure-paint.js';
import { initClipboard } from './clipboard.js';
import { initWizardConsole } from './wizard-console.js';
import { initCalModal } from './cal-modal.js';

// Initialize modules when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  // Signal that JS is loaded (used by CSS for no-JS fallbacks)
  document.documentElement.classList.add('js-loaded');

  // Critical UI: initialize immediately
  initNavigation();
  initScrollSpy();
  initRecommendations();
  initTeachFacade();
  initDisclosurePaintFix();
  initClipboard();
  initWizardConsole();
  initCalModal();

  // Set current year in footer
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Defer animation/creative modules until after first paint (one frame)
  requestAnimationFrame(() => {
    initAnimationEngine();
    initJourneyRail();
    initParallax();
    initSectionAccentReveal();
    initScrollProgress();
  });
});
