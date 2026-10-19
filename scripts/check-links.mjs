import { readdir, readFile } from 'node:fs/promises';
import { existsSync, statSync } from 'node:fs';
import path from 'node:path';

const dist = path.resolve('dist');

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...(await walk(full)));
    else if (entry.name.endsWith('.html')) files.push(full);
  }
  return files;
}

function resolveTarget(urlPath) {
  const clean = decodeURIComponent(urlPath).replace(/\/+$/, '');
  const candidates = [
    path.join(dist, clean, 'index.html'),
    path.join(dist, `${clean}.html`),
    path.join(dist, clean),
  ];
  return candidates.find(
    (candidate) => existsSync(candidate) && statSync(candidate).isFile()
  );
}

const files = await walk(dist);
const problems = [];
let checked = 0;

for (const file of files) {
  const html = await readFile(file, 'utf8');
  const page = '/' + path.relative(dist, file).replace(/index\.html$/, '').replace(/\\/g, '/');
  const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));

  for (const match of html.matchAll(/\shref="([^"]*)"/g)) {
    const href = match[1].trim();
    if (!href) {
      problems.push(`${page} → empty href`);
      continue;
    }
    if (/^(https?:|mailto:|tel:|javascript:)/.test(href)) continue;

    if (href === '#') {
      problems.push(`${page} → placeholder href="#"`);
      continue;
    }

    if (href.startsWith('#')) {
      checked++;
      if (!ids.has(href.slice(1))) {
        problems.push(`${page} → missing in-page anchor ${href}`);
      }
      continue;
    }

    const [rawPath, hash] = href.split('#');
    const [targetPath] = rawPath.split('?');
    if (!targetPath) continue;
    checked++;

    const target = targetPath.startsWith('/')
      ? resolveTarget(targetPath)
      : resolveTarget(path.posix.join(path.posix.dirname(page), targetPath));

    if (!target) {
      problems.push(`${page} → broken link ${href}`);
      continue;
    }

    if (hash && target.endsWith('.html')) {
      const targetHtml = await readFile(target, 'utf8');
      const targetIds = new Set(
        [...targetHtml.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])
      );
      if (!targetIds.has(hash)) {
        problems.push(`${page} → missing anchor ${href}`);
      }
    }
  }
}

console.log(`Checked ${checked} internal links across ${files.length} pages.`);
if (problems.length) {
  console.error(`\n${problems.length} problem(s):`);
  for (const problem of problems) console.error(`- ${problem}`);
  process.exitCode = 1;
} else {
  console.log('No broken, empty, or missing-anchor links found.');
}
