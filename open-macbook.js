const puppeteer = require("puppeteer");

(async () => {
  const url = "https://www.google.com/";
  const viewport = {
    width: 1440,
    height: 900,
    deviceScaleFactor: 1,
    isMobile: false,
    hasTouch: false,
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

  console.log("✅ MacBook window opened successfully");
})();
