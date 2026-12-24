export type TranslationParams = Readonly<Record<string, string | number>>;

const PLACEHOLDER_PATTERN = /\{([a-zA-Z0-9_]+)\}/g;

/**
 * Replaces `{name}` placeholders with matching params.
 * Missing params stay intact so untranslated tokens remain visible in tests.
 */
export function interpolateMessage(template: string, params?: TranslationParams): string {
  if (!params) {
    return template;
  }

  return template.replace(PLACEHOLDER_PATTERN, (match, key: string) => {
    const value = params[key];
    return value === undefined ? match : String(value);
  });
}
