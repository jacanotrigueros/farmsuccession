/**
 * Opens a sample of the published site in the three browser engines, on a phone and on a desktop, and fails
 * when a page does not render: `node scripts/check-browsers.ts [siteUrl]`.
 *
 * Chromium stands for Chrome and Edge, WebKit for Safari, Firefox for itself. It reads the live site, so it
 * says what a reader gets, and it changes nothing.
 */
import { appendFileSync, mkdirSync } from "node:fs";
import path from "node:path";

import { chromium, firefox, webkit, type Page } from "playwright";

const SITE = new URL(process.argv[2] ?? "https://farmsuccession.eu");
const VIEWPORTS = { phone: { width: 360, height: 740 }, desktop: { width: 1280, height: 900 } };
const SHOTS = path.join("reports", "browsers");

/** The home, the search, every country page and one record of each country, from the site's own sitemap. */
async function sample(): Promise<string[]> {
  const response = await fetch(new URL("/sitemap.xml", SITE));
  if (!response.ok) throw new Error(`the sitemap answered ${response.status}: there is nothing to sample`);
  const paths = [...(await response.text()).matchAll(/<loc>([^<]+)<\/loc>/gu)].map((match) => new URL(match[1] ?? "", SITE).pathname);
  const countries = paths.filter((entry) => /^\/[a-z]{2}\/$/u.test(entry));
  const records = countries.flatMap((country) => {
    const own = paths.filter((entry) => entry.startsWith(country) && entry.split("/").length === 5 && !entry.includes("/regions/"));
    return own.length === 0 ? [] : [own[0] ?? country];
  });
  if (countries.length === 0 || records.length === 0)
    throw new Error("the sitemap names no country or record page: the sample would prove nothing");
  return ["/", "/search/", ...countries, ...records];
}

async function problemsOf(page: Page, address: string): Promise<string[]> {
  const problems: string[] = [];
  const errors: string[] = [];
  const listen = (error: Error): void => {
    errors.push(error.message);
  };
  page.on("pageerror", listen);
  try {
    const response = await page.goto(new URL(address, SITE).href, { waitUntil: "load", timeout: 45_000 });
    if (response?.status() !== 200) problems.push(`answered ${response?.status() ?? "nothing"}`);
    if (address === "/search/") {
      await page.locator("input[type=search]").first().waitFor({ state: "visible", timeout: 45_000 });
    }
    const found = await page.evaluate(() => ({
      heading: document.querySelector("h1")?.textContent?.trim() ?? "",
      overflow: document.documentElement.scrollWidth - window.innerWidth,
      broken: [...document.images].filter((image) => image.complete && image.naturalWidth === 0 && image.loading !== "lazy").length,
    }));
    if (found.heading === "") problems.push("no heading");
    if (found.overflow > 1) problems.push(`${found.overflow} px wider than the screen`);
    if (found.broken > 0) problems.push(`${found.broken} broken image(s)`);
    problems.push(...errors.map((message) => `script error: ${message}`));
  } catch (error) {
    problems.push(error instanceof Error ? (error.message.split("\n")[0] ?? "failed") : "failed");
  } finally {
    page.off("pageerror", listen);
  }
  return problems;
}

const addresses = await sample();
const failures: string[] = [];
mkdirSync(SHOTS, { recursive: true });
for (const engine of [chromium, firefox, webkit]) {
  // oxlint-disable-next-line no-await-in-loop -- one page at a time, so a failure names its page and the site is not hammered
  const browser = await engine.launch();
  for (const [device, viewport] of Object.entries(VIEWPORTS)) {
    // oxlint-disable-next-line no-await-in-loop -- one page at a time, so a failure names its page and the site is not hammered
    const page = await browser.newPage({ viewport });
    for (const address of addresses) {
      // oxlint-disable-next-line no-await-in-loop -- one page at a time, so a failure names its page and the site is not hammered
      const problems = await problemsOf(page, address);
      if (problems.length === 0) continue;
      const where = `${engine.name()} ${device} ${address}`;
      failures.push(`- ${where}: ${problems.join("; ")}`);
      // oxlint-disable-next-line no-await-in-loop -- one page at a time, so a failure names its page and the site is not hammered
      await page.screenshot({ path: path.join(SHOTS, `${where.replaceAll(/[^a-z0-9]+/giu, "-")}.png`) }).catch(() => {
        console.error(`no screenshot of ${where}`);
      });
    }
    // oxlint-disable-next-line no-await-in-loop -- one page at a time, so a failure names its page and the site is not hammered
    await page.close();
  }
  // oxlint-disable-next-line no-await-in-loop -- one page at a time, so a failure names its page and the site is not hammered
  await browser.close();
}

const summary = [
  `## Browsers: ${SITE.host}`,
  `${addresses.length} pages in Chromium, Firefox and WebKit, at ${VIEWPORTS.phone.width} and ${VIEWPORTS.desktop.width} px: ${failures.length} problem(s).`,
  ...failures,
].join("\n");
console.log(summary);
if (process.env["GITHUB_STEP_SUMMARY"] !== undefined) appendFileSync(process.env["GITHUB_STEP_SUMMARY"], `${summary}\n`);
if (failures.length > 0) process.exitCode = 1;
