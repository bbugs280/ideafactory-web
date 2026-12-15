import { chromium } from 'playwright';

const b = await chromium.launch();

const p = await b.newPage({ viewport: { width: 1280, height: 1000 } });
await p.goto('http://localhost:8766/gaincut/', { waitUntil: 'networkidle' });
const el = p.locator('.video-block').first();
await el.scrollIntoViewIfNeeded();
await p.waitForTimeout(1200);
await el.screenshot({ path: '/tmp/video_section.png' });
console.log('desktop ok');

const m = await b.newPage({ viewport: { width: 390, height: 844 } });
await m.goto('http://localhost:8766/gaincut/', { waitUntil: 'networkidle' });
const el2 = m.locator('.video-block').first();
await el2.scrollIntoViewIfNeeded();
await m.waitForTimeout(1200);
await el2.screenshot({ path: '/tmp/video_section_mobile.png' });
console.log('mobile ok');

await b.close();
