import puppeteer from "puppeteer-core";
const b = await puppeteer.launch({ executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", headless: "new", args: ["--no-sandbox"] });
const p = await b.newPage();
await p.setViewport({ width: 900, height: 300, deviceScaleFactor: 2 });
await p.goto("file://" + process.cwd() + "/index.html");
const el = await p.$("section#projects");
await el.screenshot({ path: "/tmp/projects.png" });
await b.close();
