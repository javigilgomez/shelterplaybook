import { execSync } from 'node:child_process';
import { SITE } from './site';

// True publish / last-modified dates per page, taken from git history of the source file(s) that hold the page content.
// Uncommitted changes count as today. Falls back to SITE.updated if git is unavailable.
const TODAY = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Madrid' }).format(new Date());
function git(args: string): string {
  try { return execSync('git ' + args, { cwd: process.cwd(), stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim(); } catch { return ''; }
}
const cache = new Map<string, { published: string; modified: string }>();
function one(file: string) {
  const hit = cache.get(file); if (hit) return hit;
  const dirty = git('status --porcelain -- "' + file + '"');
  const modified = dirty ? TODAY : (git('log -1 --format=%cs -- "' + file + '"') || SITE.updated);
  const published = git('log --diff-filter=A --format=%cs -- "' + file + '"').split('\n').filter(Boolean).pop() || modified;
  const r = { published, modified };
  cache.set(file, r); return r;
}
export function fileDates(...files: string[]): { published: string; modified: string } {
  const all = files.map(one);
  const published = all.map((d) => d.published).sort()[0];
  const modified = all.map((d) => d.modified).sort().reverse()[0];
  return { published, modified };
}
export function fmtDate(iso: string): string {
  return new Date(iso + 'T12:00:00Z').toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
}
