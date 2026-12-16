import { createHash } from 'node:crypto';
import { appendFileSync, readFileSync, readdirSync } from 'node:fs';
import { dirname } from 'node:path';

const OUT = 'out';
const LIMIT = 2000;
const INLINE_SCRIPT = /<script(?![^>]*\ssrc=)[^>]*>([\s\S]*?)<\/script>/g;

const hash = (code) => `'sha256-${createHash('sha256').update(code).digest('base64')}'`;

const pages = readdirSync(OUT, { recursive: true })
  .map((file) => file.replaceAll('\\', '/'))
  .filter((file) => file === 'index.html' || file.endsWith('/index.html'));

const rules = pages.map((file) => {
  const html = readFileSync(`${OUT}/${file}`, 'utf8');
  const hashes = new Set([...html.matchAll(INLINE_SCRIPT)].map((match) => hash(match[1])));
  const folder = dirname(file);
  const route = folder === '.' ? '/' : `/${folder}/`;
  const policy = [
    "default-src 'self'",
    `script-src 'self' ${[...hashes].join(' ')}`,
    "style-src 'self' 'unsafe-inline'",
  ].join('; ');
  const line = `  Content-Security-Policy: ${policy}`;

  if (line.length > LIMIT) {
    throw new Error(`${route}: CSP line is ${line.length} characters, Cloudflare allows ${LIMIT}`);
  }

  return `${route}\n${line}\n`;
});

appendFileSync(`${OUT}/_headers`, `\n${rules.join('\n')}`);
console.log(`CSP hashes written for ${rules.length} routes`);
