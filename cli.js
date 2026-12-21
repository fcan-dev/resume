#!/usr/bin/env node
/* Print this CV in your terminal: npx fatih-cv */
const CV = require("./cv.js");

const c = {
  reset: "\x1b[0m", dim: "\x1b[2m", bold: "\x1b[1m",
  green: "\x1b[32m", yellow: "\x1b[33m", blue: "\x1b[36m", gray: "\x1b[90m",
};
const link = (url, label) =>
  process.stdout.isTTY ? `\x1b]8;;${url}\x07${c.blue}${label}${c.reset}` : `${label} <${url}>`;
const osc = (url, label) =>
  process.stdout.isTTY ? `\x1b]8;;${url}\x07${label}\x1b]8;;\x07` : `${label} <${url}>`;
const fmt = p => {
  const s = p.t ?? p;
  const links = p.links || {}, hlk = new Set(p.hl || []);
  const toks = Object.keys(links).sort((a, b) => b.length - a.length);
  const paint = txt => {
    if (!toks.length) return txt;
    let out = "", pos = 0;
    while (true) {
      let best = null;
      for (const t of toks) { const idx = txt.indexOf(t, pos); if (idx !== -1 && (!best || idx < best.i)) best = { i: idx, t }; }
      if (!best) { out += txt.slice(pos); break; }
      out += hlk.has(best.t) ? osc(links[best.t], `${c.yellow}${c.bold}${best.t}${c.reset}`)
                             : osc(links[best.t], `${c.bold}${best.t}${c.reset}`);
      pos = best.i + best.t.length;
    }
    return out;
  };
  const i = s.indexOf(" / ");
  let body = i < 0 ? `${c.bold}${paint(s)}${c.reset}`
                   : `${c.bold}${paint(s.slice(0, i))}${c.reset} ${c.gray}/${c.reset} ${paint(s.slice(i + 3))}`;
  if (p.url) body = osc(p.url, body);
  return body;
};
const prompt = cmd => `${c.green}$${c.reset} ${c.gray}${cmd}${c.reset}`;
const out = s => console.log("  " + s);

console.log(prompt("whoami"));
out(`${c.bold}${CV.name}${c.reset}`);
out(`${c.yellow}${CV.title}${c.reset}`);
if (CV.tagline) out(`${c.dim}${CV.tagline}${c.reset}`);

console.log("\n" + prompt("cat contact.txt"));
out(Object.entries(CV.links)
  .map(([k, url]) => link(url, CV.linkLabels[k] ?? k))
  .join(` ${c.gray}·${c.reset} `));

console.log("\n" + prompt("cat experience/*.md"));
for (const j of CV.experience){
  const co = j.url ? osc(j.url, `${c.yellow}${j.company}${c.reset}`) : j.company;
  out(`${c.bold}${j.role}${c.reset} ${c.gray}/${c.reset} ${co} ${c.gray}· ${j.period}${c.reset}`);
  for (const b of j.bullets) out(`  ${c.gray}•${c.reset} ${b}`);
}

console.log("\n" + prompt("ls -la projects/"));
for (const s of CV.projects.active) out(`${c.green}●${c.reset}  ${fmt(s)}`);
for (const s of CV.projects.done)   out(`${c.gray}✓  ${fmt(s)}${c.reset}`);

console.log("\n" + prompt("cat skills.yaml"));
for (const [k, v] of Object.entries(CV.skills))
  out(`${c.dim}${(k + ":").padEnd(12)}${c.reset} ${v}`);

console.log("\n" + prompt("cat education.md"));
for (const e of CV.education)
  out(e.degree ? `${c.bold}${e.degree}${c.reset} ${c.gray}/${c.reset} ${e.school}${e.period ? ` ${c.gray}· ${e.period}${c.reset}` : ""}`
              : `${c.bold}${e.school}${c.reset}${e.period ? ` ${c.gray}· ${e.period}${c.reset}` : ""}`);

console.log("\n" + prompt("cat certs.txt"));
for (const x of CV.certs)
  out(`${c.bold}${x.name}${c.reset} ${c.gray}· ${x.period}${c.reset}`);

console.log("\n" + prompt("cat source"));
out(`web: ${link("https://fcan-dev.github.io/resume/", "fcan-dev.github.io/resume")}  ${c.gray}·${c.reset}  src: ${link(CV.links.github, CV.linkLabels.github)}`);
