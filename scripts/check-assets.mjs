// Usage: node scripts/check-assets.mjs [--strict]
// Reports which declared screenshots and logos exist. Exact-case match matters: Vercel (Linux) is case-sensitive, Windows is not.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

const root = fileURLToPath(new URL('../', import.meta.url));
const strict = process.argv.includes('--strict');
const ls = (dir) => (existsSync(join(root, dir)) ? readdirSync(join(root, dir)) : []);
let problems = 0;

for (const c of ['apps', 'games', 'tools']) {
  const data = JSON.parse(readFileSync(join(root, `src/data/${c}.json`), 'utf8'));
  for (const item of data.items.filter((i) => i.media)) {
    console.log(`\n${item.name}`);
    const logoDir = `src/assets/projects/${item.slug}`;
    const logos = ls(logoDir);
    const hasLogo = ['logo.svg', 'logo.png', 'logo.webp'].some((f) => logos.includes(f));
    if (!hasLogo) problems++;
    console.log(`  ${hasLogo ? 'ok      ' : 'MISSING '} ${logoDir}/logo.svg (or .png / .webp)`);
    const dir = `public${item.media.dir}`;
    const have = ls(dir);
    for (const s of item.media.screenshots) {
      const near = have.find((f) => f.toLowerCase() === s.file.toLowerCase());
      if (have.includes(s.file)) console.log(`  ok       ${dir}${s.file}`);
      else if (near) { problems++; console.log(`  CASE     ${dir}${s.file}: found "${near}", rename it exactly`); }
      else console.log(`  not yet  ${dir}${s.file}`);
    }
    const declared = new Set(item.media.screenshots.map((s) => s.file));
    for (const f of have.filter((f) => f !== '.gitkeep' && !declared.has(f) && !item.media.screenshots.some((s) => s.file.toLowerCase() === f.toLowerCase()))) {
      console.log(`  unlisted ${dir}${f} (add it to media.screenshots in src/data/${c}.json to show it)`);
    }
  }
}
console.log(problems ? `\n${problems} problem(s) found.` : '\nNo problems found. Screenshots marked "not yet" are simply not shown on the page.');
process.exit(strict && problems ? 1 : 0);
