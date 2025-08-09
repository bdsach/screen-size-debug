const puppeteer = require('puppeteer');

(async () => {
  const url = 'https://www.google.com/';
  const viewport = {
    width: 375,
    height: 812,
    deviceScaleFactor: 3,
    isMobile: true,
    hasTouch: true,
  };

  const browser = await puppeteer.launch({
    headless: false,
    defaultViewport: null,
    args: [`--window-size=${viewport.width},${viewport.height}`],
  });

  const pages = await browser.pages();
  if (pages.length > 0) {
    await pages[0].close();
  }

  const page = await browser.newPage();

  await page.setViewport(viewport);
  await page.goto(url);

  console.log('✅ iPhone 13 mini window opened successfully');
})();
