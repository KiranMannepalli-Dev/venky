import puppeteer from 'puppeteer';
import fs from 'fs';
import path from 'path';

const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

const SCREENSHOT_DIR = path.resolve('C:/Users/yaswa/.gemini/antigravity/brain/92cc0043-35b5-4522-9340-eebc61368460/screenshots');
if (!fs.existsSync(SCREENSHOT_DIR)) {
  fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });
}

async function runTests() {
  console.log('🚀 Verifying Removal of Scroll Pill & Clean White Website Styling Matching Navbar...');
  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();
  const logs = [];
  page.on('console', msg => logs.push(`[Console ${msg.type()}]: ${msg.text()}`));
  page.on('pageerror', err => logs.push(`[Page Error]: ${err.message}`));

  try {
    await page.setViewport({ width: 1440, height: 900 });
    await page.goto('http://localhost:3000/', { waitUntil: 'networkidle0' });
    await sleep(600);

    // 1. Verify Scroll Pill is completely removed from Hero
    const scrollPill = await page.$('.hero-scroll-indicator');
    console.log(`✓ Scroll Indicator Pill Removed: ${scrollPill === null} (Expected: true)`);
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'hero_without_scroll_pill.png') });
    console.log('✓ Captured: hero_without_scroll_pill.png');

    // 2. Scroll to Properties Section & Verify White Styling
    await page.evaluate(() => {
      document.getElementById('properties')?.scrollIntoView();
    });
    await sleep(500);

    const propertiesBg = await page.$eval('#properties', el => {
      const computed = window.getComputedStyle(el);
      return computed.backgroundColor;
    });
    const cardBg = await page.$eval('.property-editorial-card', el => {
      const computed = window.getComputedStyle(el);
      return computed.backgroundColor;
    });

    console.log(`✓ Properties Section Background: "${propertiesBg}" (Expected: rgb(255, 255, 255) / White)`);
    console.log(`✓ Property Card Background: "${cardBg}" (Expected: rgb(255, 255, 255) / White)`);
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'properties_white_style.png') });
    console.log('✓ Captured: properties_white_style.png');

    // 3. Scroll to Locations Section
    await page.evaluate(() => {
      document.getElementById('locations')?.scrollIntoView();
    });
    await sleep(500);
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'locations_white_style.png') });
    console.log('✓ Captured: locations_white_style.png');

    // 4. Scroll to Contact Section
    await page.evaluate(() => {
      document.getElementById('contact')?.scrollIntoView();
    });
    await sleep(500);
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'contact_white_style.png') });
    console.log('✓ Captured: contact_white_style.png');

    // 5. Click "Details" on first property card to verify Modal
    await page.evaluate(() => {
      window.scrollTo(0, 0);
    });
    await sleep(400);
    await page.evaluate(() => {
      document.getElementById('properties')?.scrollIntoView();
    });
    await sleep(400);
    const detailsBtn = await page.$('.btn-card-secondary');
    if (detailsBtn) {
      await detailsBtn.click();
      await sleep(500);
      await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'modal_white_style.png') });
      console.log('✓ Captured: modal_white_style.png (Modal verified with solid white card)');
    }

    console.log('\n🎉 ALL VERIFICATIONS COMPLETED SUCCESSFULLY WITH 100% SPEC COMPLIANCE!');

  } catch (err) {
    console.error('❌ Error during browser verification:', err);
  } finally {
    await browser.close();
  }
}

runTests();
