import ts from 'typescript';
import { describe, expect, it } from 'vitest';
import { listSourceFiles } from './support/sourceFiles';

/** Props that are shown or read aloud to the user, so they must come from i18n. */
const USER_FACING_PROPS = new Set([
  'aria-label',
  'aria-description',
  'placeholder',
  'title',
  'alt',
  'label',
  'helperText',
  'errorText',
]);

/** Contains at least one letter (Latin or Turkish); punctuation such as "·" is fine. */
const HAS_LETTER = /\p{L}/u;

/**
 * Parses each component with the TypeScript compiler and reports JSX text or user-facing
 * string props written directly in the markup instead of coming from `t(...)`.
 */
function findHardcodedText(path: string, content: string): string[] {
  const source = ts.createSourceFile(
    path,
    content,
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TSX,
  );
  const findings: string[] = [];
  const report = (node: ts.Node, text: string) => {
    const { line } = source.getLineAndCharacterOfPosition(node.getStart());
    findings.push(`${path}:${line + 1} "${text.trim().slice(0, 40)}"`);
  };

  const visit = (node: ts.Node) => {
    if (ts.isJsxText(node) && HAS_LETTER.test(node.text)) {
      report(node, node.text);
    }
    if (
      ts.isJsxAttribute(node) &&
      USER_FACING_PROPS.has(node.name.getText(source)) &&
      node.initializer &&
      ts.isStringLiteral(node.initializer) &&
      HAS_LETTER.test(node.initializer.text)
    ) {
      report(node, node.initializer.text);
    }
    ts.forEachChild(node, visit);
  };
  visit(source);
  return findings;
}

describe('hardcoded text', () => {
  it('reports text written directly in JSX', () => {
    const findings = findHardcodedText(
      'Sample.tsx',
      'export const A = () => <button aria-label="Close">Save</button>;',
    );
    expect(findings).toHaveLength(2);
  });

  it('allows translated text and punctuation', () => {
    const findings = findHardcodedText(
      'Sample.tsx',
      "export const A = () => <p aria-label={t('a')}>{t('b')} · 42</p>;",
    );
    expect(findings).toEqual([]);
  });

  it('keeps every component free of hardcoded user-facing text', () => {
    const components = listSourceFiles('src', ['.tsx']);
    const findings = components.flatMap((file) => findHardcodedText(file.path, file.content));
    expect(findings).toEqual([]);
  });
});
