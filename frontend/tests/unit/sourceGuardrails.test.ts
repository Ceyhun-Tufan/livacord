import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { FRONTEND_ROOT, listSourceFiles } from './support/sourceFiles';

/** AGENTS.md: no source file may exceed 300 lines. */
const MAX_FILE_LINES = 300;

/** AGENTS.md: `truncgil-uxigl` is the only UI kit. */
const FORBIDDEN_UI_PACKAGES = [
  '@mui/',
  '@material-ui/',
  'antd',
  '@ant-design/',
  '@chakra-ui/',
  '@mantine/',
  'react-bootstrap',
  'bootstrap',
  'semantic-ui-react',
  '@headlessui/',
  '@radix-ui/',
];

const sourceFiles = listSourceFiles('src', ['.ts', '.tsx', '.css']);
const codeFiles = sourceFiles.filter((file) => !file.path.endsWith('.css'));

function lineCount(content: string): number {
  return content.replace(/\n$/, '').split('\n').length;
}

describe('source guardrails', () => {
  it('finds the source files to check', () => {
    expect(sourceFiles.length).toBeGreaterThan(50);
  });

  it(`keeps every .ts, .tsx and .css file at or under ${MAX_FILE_LINES} lines`, () => {
    const tooLong = sourceFiles
      .filter((file) => lineCount(file.content) > MAX_FILE_LINES)
      .map((file) => `${file.path} (${lineCount(file.content)} lines)`);
    expect(tooLong).toEqual([]);
  });

  it('does not depend on a competing UI library', () => {
    const manifest = JSON.parse(readFileSync(join(FRONTEND_ROOT, 'package.json'), 'utf8')) as {
      dependencies?: Record<string, string>;
      devDependencies?: Record<string, string>;
    };
    const packages = Object.keys({ ...manifest.dependencies, ...manifest.devDependencies });
    const forbidden = packages.filter((name) =>
      FORBIDDEN_UI_PACKAGES.some((prefix) => name === prefix || name.startsWith(prefix)),
    );
    expect(forbidden).toEqual([]);
  });

  it('does not import a competing UI library in source files', () => {
    const offenders = codeFiles.filter((file) =>
      FORBIDDEN_UI_PACKAGES.some((prefix) => file.content.includes(`from '${prefix}`)),
    );
    expect(offenders.map((file) => file.path)).toEqual([]);
  });

  it('never renders an iframe', () => {
    const offenders = codeFiles.filter((file) => /<iframe\b|['"]iframe['"]/i.test(file.content));
    expect(offenders.map((file) => file.path)).toEqual([]);
  });

  it('never injects raw HTML', () => {
    const offenders = codeFiles.filter((file) => file.content.includes('dangerouslySetInnerHTML'));
    expect(offenders.map((file) => file.path)).toEqual([]);
  });
});
