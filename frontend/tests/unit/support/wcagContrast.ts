/** WCAG 2.x relative luminance of a `#rrggbb` color. */
function relativeLuminance(hex: string): number {
  const linear = (start: number) => {
    const value = parseInt(hex.slice(start, start + 2), 16) / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * linear(1) + 0.7152 * linear(3) + 0.0722 * linear(5);
}

/** Contrast ratio between two opaque colors, from 1 (same) to 21 (black on white). */
export function contrastRatio(foreground: string, background: string): number {
  const first = relativeLuminance(foreground);
  const second = relativeLuminance(background);
  return (Math.max(first, second) + 0.05) / (Math.min(first, second) + 0.05);
}

/** Reads `--lc-*` custom properties declared inside a `[data-theme='…']` block. */
export function readThemeTokens(css: string, theme: 'dark' | 'light'): Record<string, string> {
  const block = css.match(new RegExp(`\\[data-theme='${theme}'\\]\\s*\\{([^}]*)\\}`))?.[1] ?? '';
  const tokens: Record<string, string> = {};
  for (const match of block.matchAll(/(--lc-[\w-]+):\s*([^;]+);/g)) {
    const [, name, value] = match;
    if (name && value) {
      tokens[name] = value.trim();
    }
  }
  return tokens;
}
