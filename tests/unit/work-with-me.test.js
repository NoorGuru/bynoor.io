import { describe, it, expect } from 'vitest';
import {
  resolveOfferId,
  resolveStartText,
  computeBriefCode,
  briefSentence,
  briefLinks,
  findById,
  roles,
  needs,
  stages,
  offers,
  fit,
} from '../../src/data/work-with-me.js';

describe('work-with-me brief', () => {
  it('routes a build or advisory need to that offer', () => {
    expect(resolveOfferId('founder', 'website')).toBe('website');
    expect(resolveOfferId('engineer', 'app')).toBe('app');
    expect(resolveOfferId('leader', 'ai')).toBe('ai');
    expect(resolveOfferId('consultant', 'portfolio')).toBe('portfolio');
    expect(resolveOfferId('leader', 'workshop')).toBe('workshop');
    expect(resolveOfferId('engineer', 'coaching')).toBe('coaching');
    expect(resolveOfferId('leader', 'advice')).toBe('advice');
  });

  it('routes hiring as a need, not as a role that overrides a build', () => {
    expect(resolveOfferId('hiring', 'website')).toBe('website');
    expect(resolveOfferId('hiring', 'hire')).toBe('hire');
    expect(resolveOfferId('founder', 'hire')).toBe('hire');
  });

  it('sends students who want teaching or advice to the free path', () => {
    expect(resolveOfferId('student', 'coaching')).toBe('learn');
    expect(resolveOfferId('student', 'workshop')).toBe('learn');
    expect(resolveOfferId('student', 'advice')).toBe('learn');
    expect(resolveOfferId('student', 'website')).toBe('website');
    expect(resolveOfferId('student', 'ai')).toBe('ai');
  });

  it('computes a deterministic 4-digit brief code', () => {
    const codeA = computeBriefCode('founder', 'website', 'zero', 'en');
    const codeB = computeBriefCode('founder', 'website', 'zero', 'en');
    const codeC = computeBriefCode('founder', 'website', 'zero', 'ar');
    expect(codeA).toMatch(/^\d{4}$/);
    expect(codeA).toBe(codeB);
    expect(codeA).not.toBe(codeC);
  });

  it('resolves tailored or fallback start text for every offer and stage', () => {
    for (const offer of offers) {
      for (const stage of stages) {
        const text = resolveStartText(offer, stage.id);
        expect(typeof text).toBe('string');
        expect(text.length).toBeGreaterThan(20);
      }
    }
  });

  it('writes a sentence and prefilled links with optional language preference', () => {
    const role = findById(roles, 'leader');
    const need = findById(needs, 'ai');
    const stage = findById(stages, 'stuck');
    const offer = findById(offers, 'ai');
    const sentence = briefSentence(role, need, stage);

    expect(sentence).toBe("I'm an engineering leader and I need an AI system. Right now I'm halfway and stuck.");

    const links = briefLinks(sentence, offer, 'en');
    expect(links.cal.startsWith('https://cal.com/mohammad-noor?notes=')).toBe(true);
    expect(decodeURIComponent(links.cal)).toContain(sentence);
    expect(links.mailto.startsWith('mailto:moh.noor94@gmail.com?subject=')).toBe(true);
    expect(decodeURIComponent(links.mailto)).toContain('An AI system');
    expect(links.notes).toContain('Looking at: An AI system.');
    expect(links.notes).not.toContain('Language:');

    const arLinks = briefLinks(sentence, offer, 'ar');
    expect(arLinks.notes).toContain('Language: Arabic (العربية).');
    expect(decodeURIComponent(arLinks.cal)).toContain('Arabic');
  });

  it('does not contradict full-time hiring openness in fit.not', () => {
    const combined = fit.not.join(' ').toLowerCase();
    expect(combined).not.toContain('full-time seat');
  });
});
