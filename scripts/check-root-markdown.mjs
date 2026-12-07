#!/usr/bin/env node
/**
 * check-root-markdown.mjs — fail when a repository-root *.md file is not allowlisted.
 *
 * Living documents (README, agent guides, changelog, deployment) stay at the root.
 * Dated audits, handoffs, and product snapshots belong under docs/ (docs/archive/
 * for notes kept only as history).
 *
 * Usage, from anywhere inside the clone:
 *   node scripts/check-root-markdown.mjs
 *
 * Exit codes: 0 = every root *.md file is allowlisted, 1 = an unlisted file is
 * present, 2 = the repository root could not be read.
 */

import { execFileSync } from 'node:child_process';
import { readdirSync } from 'node:fs';

/** Files that are allowed to live in the repository root. Case-sensitive. */
const ALLOWLIST = [
  'AGENTS.md',
  'CHANGELOG.md',
  'CLAUDE.md',
  'CONTEXT.md',
  'CONTRIBUTING.md',
  'DEPLOYMENT.md',
  'README.md',
  'SECURITY_NOTICE.md',
];

function repoRoot() {
  try {
    return execFileSync('git', ['rev-parse', '--show-toplevel'], {
      encoding: 'utf8',
    }).trim();
  } catch {
    console.error('Could not resolve the git repository root. Run this from a clone of the repository.');
    process.exit(2);
  }
}

const root = repoRoot();
let entries;
try {
  entries = readdirSync(root, { withFileTypes: true });
} catch (err) {
  console.error(`Could not read ${root}: ${err.message}`);
  process.exit(2);
}

const markdown = entries
  .filter((entry) => entry.isFile() && entry.name.endsWith('.md'))
  .map((entry) => entry.name)
  .sort((a, b) => a.localeCompare(b));

const allowed = new Set(ALLOWLIST);
const unexpected = markdown.filter((name) => !allowed.has(name));

if (unexpected.length > 0) {
  console.error('Root markdown files must be on the allowlist in scripts/check-root-markdown.mjs.');
  console.error('Unlisted:');
  for (const name of unexpected) console.error(`  ${name}`);
  console.error('Allowlist:');
  for (const name of [...ALLOWLIST].sort((a, b) => a.localeCompare(b))) {
    console.error(`  ${name}`);
  }
  console.error('Move the file under docs/ (docs/archive/ for a dated note), or add it to the allowlist when it is a living root document.');
  process.exit(1);
}

const count = markdown.length;
console.log(`Root markdown allowlist ok (${count} file${count === 1 ? '' : 's'}).`);
