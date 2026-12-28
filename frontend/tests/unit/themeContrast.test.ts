import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { contrastRatio, readThemeTokens } from './support/wcagContrast';

const TOKENS_PATH = resolve(__dirname, '../../src/presentation/styles/tokens.css');
const TOKENS_CSS = readFileSync(TOKENS_PATH, 'utf8');

/** WCAG AA minimum for normal-size body text. */
const WCAG_AA_NORMAL_TEXT = 4.5;

const TEXT_TOKENS = ['--lc-text-primary', '--lc-text-secondary', '--lc-text-muted'] as const;
const SURFACE_TOKENS = [
  '--lc-bg-app',
  '--lc-bg-sidebar',
  '--lc-bg-surface',
  '--lc-bg-elevated',
  '--lc-bg-channel-active',
] as const;

describe('contrastRatio', () => {
  it('returns 21 for black on white and 1 for identical colors', () => {
    expect(contrastRatio('#000000', '#ffffff')).toBeCloseTo(21, 5);
    expect(contrastRatio('#14192a', '#14192a')).toBe(1);
  });
});

describe.each(['dark', 'light'] as const)('%s theme text contrast', (theme) => {
  const tokens = readThemeTokens(TOKENS_CSS, theme);

  it('declares every text and surface token as an opaque hex color', () => {
    for (const name of [...TEXT_TOKENS, ...SURFACE_TOKENS]) {
      expect(tokens[name], `${theme} ${name}`).toMatch(/^#[0-9a-f]{6}$/i);
    }
  });

  it.each(TEXT_TOKENS)('keeps %s at WCAG AA on every surface', (textToken) => {
    for (const surface of SURFACE_TOKENS) {
      const ratio = contrastRatio(tokens[textToken] ?? '', tokens[surface] ?? '');
      expect(ratio, `${theme} ${textToken} on ${surface}`).toBeGreaterThanOrEqual(
        WCAG_AA_NORMAL_TEXT,
      );
    }
  });
});
