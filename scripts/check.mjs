// Checks the built site: contact info must never appear as plain text, and the PDF and robots.txt must exist.
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import contact from "../src/_data/contact.js";

assert(contact.email && contact.phone, "RESUME_EMAIL and RESUME_PHONE must be set");

const digits = contact.phone.replace(/\D/g, "");
const textFiles = readdirSync("_site", { recursive: true }).filter((f) => /\.(html|css|js|txt)$/.test(f));
for (const file of textFiles) {
  const text = readFileSync(path.join("_site", file), "utf8");
  for (const secret of [contact.email, contact.phone, digits, contact.pdf]) {
    assert(!text.includes(secret), `${file} exposes hidden contact details`);
  }
}

assert(readFileSync("_site/index.html", "utf8").includes('id="reveal"'), "index.html has no reveal button");
assert.match(readFileSync("_site/robots.txt", "utf8"), /^User-agent: \*\nDisallow: \/$/m);
assert.equal(readFileSync(path.join("_site", contact.pdf)).subarray(0, 5).toString(), "%PDF-");
console.log("Site checks passed");
