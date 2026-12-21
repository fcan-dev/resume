import puppeteer from "puppeteer-core";
const b = await puppeteer.launch({ executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", headless: "new", args: ["--no-sandbox"] });
const p = await b.newPage();
await p.setViewport({ width: 900, height: 120, deviceScaleFactor: 2 });
await p.goto("file://" + process.cwd() + "/index.html");
await p.screenshot({ path: "/tmp/topbar.png" });
await b.close();
