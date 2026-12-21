/* Regenerate cv.pdf from index.html (print stylesheet does the rest).
   Locally: npm run pdf   ·  On CI: runs automatically before deploy. */
import puppeteer from "puppeteer";
import { resolve } from "node:path";

const url = "file://" + resolve("index.html");
const browser = await puppeteer.launch({ args: ["--no-sandbox"] });
const page = await browser.newPage();
await page.goto(url, { waitUntil: "networkidle0" });
page.evaluate(() => window.__fastForward?.());          // skip typing animation
await page.waitForFunction("window.__cvDone === true", { timeout: 10000 });
await page.pdf({ path: "cv.pdf", format: "A4", printBackground: true });
await browser.close();
console.log("cv.pdf written");
