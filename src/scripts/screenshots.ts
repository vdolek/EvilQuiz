// Screenshots of screens for a pull request (docs/visual-proof.md): every target at the desktop and
// the mobile size. Exits non-zero when a page threw.
//
//   node scripts/screenshots.ts <out-dir> <name>=<path> [<name>=<path> ...]
//
// EVILQUIZ_URL overrides the default http://localhost:4173 of `pnpm preview`.
import { chromium } from '@playwright/test';
import { mkdir } from 'node:fs/promises';

const [outDir, ...targets] = process.argv.slice(2);
if (outDir === undefined || targets.length === 0) {
  console.error('usage: node scripts/screenshots.ts <out-dir> <name>=<path> [<name>=<path> ...]');
  process.exit(2);
}

const origin = process.env.EVILQUIZ_URL ?? 'http://localhost:4173';
const sizes = [
  { size: 'desktop', width: 1440, height: 900, isMobile: false },
  { size: 'mobile', width: 390, height: 844, isMobile: true },
];

await mkdir(outDir, { recursive: true });
const browser = await chromium.launch();
const broken: string[] = [];

for (const { size, width, height, isMobile } of sizes) {
  const context = await browser.newContext({
    viewport: { width, height },
    deviceScaleFactor: 2,
    isMobile,
    hasTouch: isMobile,
  });
  const page = await context.newPage();
  let screen = '';
  page.on('pageerror', (error) => broken.push(`${screen} @${size}: ${error.message}`));

  for (const target of targets) {
    const [name, path] = /^([^=]+)=(.+)$/.exec(target)?.slice(1) ?? [];
    if (name === undefined || path === undefined) {
      console.error(`${target} is not <name>=<path>`);
      process.exit(2);
    }
    screen = name;
    await page.goto(origin + path, { waitUntil: 'networkidle' });
    const file = `${outDir}/${name}-${size}.png`;
    await page.screenshot({ path: file });
    console.log(`saved ${file}`);
  }

  await context.close();
}

await browser.close();
if (broken.length > 0) {
  console.error(`pages threw:\n${broken.join('\n')}`);
  process.exit(1);
}
