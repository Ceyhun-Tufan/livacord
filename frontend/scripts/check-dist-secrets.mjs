#!/usr/bin/env node
/**
 * Fails when the production bundle contains anything that looks like a LiveKit
 * server secret. LiveKit keys must only live in the backend (see AGENTS.md).
 *
 * Usage: npm run build && npm run check:dist
 */
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const DIST_DIR = fileURLToPath(new URL('../dist', import.meta.url));

const FORBIDDEN_PATTERNS = [
  { name: 'LiveKit API key variable', pattern: /LIVEKIT_API_KEY/ },
  { name: 'LiveKit API secret variable', pattern: /LIVEKIT_API_SECRET/ },
  { name: 'Generic API secret variable', pattern: /\b[A-Z_]*API_SECRET\b/ },
  { name: 'Private key block', pattern: /-----BEGIN [A-Z ]*PRIVATE KEY-----/ },
];

function listFiles(directory) {
  return readdirSync(directory).flatMap((name) => {
    const path = join(directory, name);
    return statSync(path).isDirectory() ? listFiles(path) : [path];
  });
}

if (!existsSync(DIST_DIR)) {
  console.error('dist/ not found. Run `npm run build` first.');
  process.exit(1);
}

const findings = [];
for (const file of listFiles(DIST_DIR)) {
  const content = readFileSync(file, 'utf8');
  for (const { name, pattern } of FORBIDDEN_PATTERNS) {
    if (pattern.test(content)) {
      findings.push(`${relative(DIST_DIR, file)}: ${name}`);
    }
  }
}

if (findings.length > 0) {
  console.error('Secrets found in dist/:');
  for (const finding of findings) {
    console.error(`  - ${finding}`);
  }
  process.exit(1);
}

console.log('dist/ is clean: no LiveKit secrets found.');
