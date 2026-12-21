/* Runs in CI: writes phone.js from the PHONE secret (gitignored, never committed). */
import { writeFileSync } from "node:fs";
const p = process.env.PHONE;
if (!p) { console.log("PHONE secret unset — skipping"); process.exit(0); }
writeFileSync("phone.js", `CV.phone = ${JSON.stringify(p)};\n`);
console.log("phone.js generated for deploy");
