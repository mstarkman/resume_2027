// Prints the built page, with contact info revealed, to a PDF in _site.
import path from "node:path";
import { chromium } from "playwright";
import contact from "../src/_data/contact.js";

if (!contact.email || !contact.phone) {
  console.error("Set RESUME_EMAIL and RESUME_PHONE to build the PDF (see .env.example).");
  process.exit(1);
}

const site = path.resolve("_site");
const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  // Serve the built files to the browser without starting a web server.
  await page.route("http://resume.test/**", (route) => {
    const { pathname } = new URL(route.request().url());
    return route.fulfill({ path: path.join(site, pathname === "/" ? "index.html" : pathname) });
  });
  await page.goto("http://resume.test/");
  await page.click("#reveal");
  await page.evaluate(() => document.fonts.ready);
  await page.pdf({
    path: path.join(site, contact.pdf),
    format: "Letter",
    margin: { top: "0.55in", bottom: "0.65in", left: "0.7in", right: "0.7in" },
    tagged: true,
    displayHeaderFooter: true,
    headerTemplate: "<span></span>",
    footerTemplate:
      '<div style="width:100%;padding:0 0.7in;text-align:right;font-size:8px;font-family:Arial,Helvetica,sans-serif;color:#525252">Mark Starkman | Page <span class="pageNumber"></span> of <span class="totalPages"></span></div>',
  });
} finally {
  await browser.close();
}
