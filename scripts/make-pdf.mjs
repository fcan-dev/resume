/* Regenerate cv.pdf from index.html (print stylesheet does the rest).
   Locally: npm run pdf   ·  On CI: runs automatically before deploy.
   Uses the system Chrome when present (macOS), full puppeteer elsewhere (CI). */
import { existsSync } from "node:fs";
import { resolve } from "node:path";

const LOCAL_CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
let puppeteer, opts = { args: ["--no-sandbox"] };
if (existsSync(LOCAL_CHROME)) {
  puppeteer = (await import("puppeteer-core")).default;
  opts.executablePath = LOCAL_CHROME;
} else {
  puppeteer = (await import("puppeteer")).default;
}

const url = "file://" + resolve("index.html");
const browser = await puppeteer.launch(opts);
const page = await browser.newPage();
await page.goto(url, { waitUntil: "networkidle0" });
page.evaluate(() => window.__fastForward?.());          // no-op now; kept for safety
await page.waitForFunction("window.__cvDone === true", { timeout: 10000 });
await page.pdf({ path: "cv.pdf", format: "A4", printBackground: true });
await browser.close();
console.log("cv.pdf written");
