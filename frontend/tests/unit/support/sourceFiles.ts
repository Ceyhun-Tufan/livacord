import { readdirSync, readFileSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';

export const FRONTEND_ROOT = resolve(__dirname, '../../..');

export interface SourceFile {
  /** Path relative to `frontend/`, e.g. `src/App.tsx`. */
  readonly path: string;
  readonly content: string;
}

/** Recursively lists files under `frontend/<directory>` ending with one of `extensions`. */
export function listSourceFiles(directory: string, extensions: readonly string[]): SourceFile[] {
  const files: SourceFile[] = [];
  const walk = (absolute: string) => {
    for (const entry of readdirSync(absolute, { withFileTypes: true })) {
      const entryPath = join(absolute, entry.name);
      if (entry.isDirectory()) {
        walk(entryPath);
      } else if (extensions.some((extension) => entry.name.endsWith(extension))) {
        files.push({
          path: relative(FRONTEND_ROOT, entryPath),
          content: readFileSync(entryPath, 'utf8'),
        });
      }
    }
  };
  walk(join(FRONTEND_ROOT, directory));
  return files;
}
