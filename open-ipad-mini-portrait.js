const puppeteer = require("puppeteer");

(async () => {
  const url = "https://www.google.com/";

  const viewportPortrait = {
    width: 768,
    height: 1024,
    deviceScaleFactor: 2,
    isMobile: true,
    hasTouch: true,
  };

  const browser = await puppeteer.launch({
    headless: false,
    defaultViewport: null,
    args: [`--window-size=${viewportPortrait.width},${viewportPortrait.height}`],
  });

  const pages = await browser.pages();
  if (pages.length > 0) {
    await pages[0].close();
  }

  const page = await browser.newPage();

  await page.setViewport(viewportPortrait);
  await page.goto(url);

  console.log("✅ iPad mini portrait window opened successfully");
})();
