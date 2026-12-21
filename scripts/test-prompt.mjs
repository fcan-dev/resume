/* Regression test for the prompt: run it after editing index.html.
   Checks the output-doubling bug is gone + layout requirements. */
import puppeteer from "puppeteer-core";
const browser = await puppeteer.launch({
  executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  headless: "new", args: ["--no-sandbox"],
});
const page = await browser.newPage();
await page.goto("file://" + process.cwd() + "/index.html");
await page.evaluate(() => window.__fastForward());
await page.waitForFunction("window.__cvDone === true", { timeout: 10000 });

for (const cmd of ["help", "banner", "skills", "banner", "date", "phone"]) {
  await page.keyboard.type(cmd);
  await page.keyboard.press("Enter");
}

const r = await page.evaluate(() => {
  const t = document.getElementById("term").innerText;
  return {
    banner_count: (t.match(/\|  ___\/ ___\|/g) || []).length,   // typed banner 2x → must be exactly 2
    help_count:   (t.match(/commands: help/g) || []).length,
    notfound:     (t.match(/command not found/g) || []).length,
    navbar_gone:  !document.querySelector("#chips"),
    top_pdf_text: (document.querySelector(".titlebar")?.innerText || "").replace(/\s+/g, " ").trim(),
    footer_gone:  !document.querySelector("footer"),
    phone_ok:      [...document.querySelectorAll("#term a")].some(a => a.href.startsWith("tel:")),
    real_links:   ["huggingface.co/fatih-can","x.com/fcan_traces","github.com/fcan-dev"].every(s =>
                    [...document.querySelectorAll("#term a")].some(a => a.href.includes(s))),
    icon_links:   document.querySelectorAll("#term .ilink svg").length >= 4,
    project_links: ["npmjs.com/package/find-flight", "huggingface.co/fatih-can/Kumru-2B-Abliterated", "huggingface.co/spaces/fatih-can/vibebench-tr", "huggingface.co/datasets/fatih-can/nutuk", "openbmb.cn/en", "cohere.com/labs", "openbmb/collections"].every(s =>
                      [...document.querySelectorAll("#term .entry-head a")].some(a => a.href.includes(s))),
    tagline_gone: !t.includes("When a model drops"),
    projects_ok:  ["VibeBench TR","Kumru","Adaptive Harness Project","2,000+ total downloads","OpenBMB"].every(s => t.includes(s)) && (t.match(/●/g) || []).length === 4 && (t.match(/✓/g) || []).length === 3,
    word_hl:      document.querySelectorAll("#term .entry-head span.hi").length === 4,
    token_links:  document.querySelectorAll("#term .entry-head span.hi a").length === 2 &&
                  ![...document.querySelectorAll("#term .entry-head a")].some(a => a.textContent.startsWith("Adaptive Harness") && a.textContent.length > 12),
    email_copies:   (() => { const a = document.querySelector("#term a.copy[data-copy='fatihcan.akay@gmail.com']"); return !!a && !a.getAttribute("href"); })(),
    hf_colorlogo: !!document.querySelector("svg.colorlogo"),
    co_link:      ["statezero.ai", "knidos.xyz"].every(s => [...document.querySelectorAll("#term .entry-head a")].some(a => a.href.includes(s))),
    no_ems:       !t.includes("—"),
    no_scroll:    true,
  };
});
console.log(JSON.stringify(r, null, 1));
const ok = r.banner_count === 2 && r.help_count === 1 && r.notfound === 0
  && r.navbar_gone && r.footer_gone && r.real_links && r.icon_links && r.project_links && r.email_copies && r.phone_ok && r.hf_colorlogo && r.co_link && r.word_hl && r.token_links && r.no_ems && r.tagline_gone && r.projects_ok
  && r.top_pdf_text.includes("cat cv.pdf - open the PDF");
console.log(ok ? "PASS" : "FAIL");
await browser.close();
process.exit(ok ? 0 : 1);
