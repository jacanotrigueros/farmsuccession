import { chromium } from "playwright";
import { readFile } from "node:fs/promises";
import assert from "node:assert/strict";

const root = "http://127.0.0.1:4173";
const sitemap = await readFile("frontend/dist/sitemap.xml", "utf8");
const paths = [...sitemap.matchAll(new RegExp("<loc>([^<]+)</loc>", "g"))].map((m) => new URL(m[1]).pathname);
const regional = paths.find((p) => p.startsWith("/es/regiones/") && p !== "/es/regiones/");
const record = paths.find((p) => p.startsWith("/es/recursos/") && p !== "/es/recursos/");
assert.ok(regional && record, "the sample must contain a Spanish region and record");
const browser = await chromium.launch();
try {
  for (const viewport of [{ width: 360, height: 740 }, { width: 1280, height: 900 }]) {
    const nojs = await browser.newContext({ viewport, javaScriptEnabled: false });
    const staticPage = await nojs.newPage();
    for (const path of ["/es/", "/fr/", "/de/", "/it/", regional, record]) {
      const response = await staticPage.goto(root + path);
      assert.equal(response.status(), 200, path);
      assert.ok(await staticPage.locator("h1").first().innerText(), path);
      assert.ok((await staticPage.locator("a[href]").count()) > 0, path);
    }
    await staticPage.goto(root + "/search/");
    assert.ok(await staticPage.locator("[data-search-fallback]").isVisible(), "search fallback without JS");
    await nojs.close();

    const context = await browser.newContext({ viewport });
    const page = await context.newPage();
    await page.goto(root + "/es/");
    await page.keyboard.press("Tab");
    assert.ok(await page.evaluate(() => document.activeElement !== document.body), "keyboard reaches a control");
    await page.goto(root + "/search/?q=" + encodeURIComponent(process.env.SEARCH_QUERY));
    const target = page.locator('[data-results-list] a[href*="' + process.env.SEARCH_TARGET + '"]').first();
    await target.waitFor({ state: "visible", timeout: 60000 });
    const box = page.locator('input[name="territory"][value="ES/castilla-la-mancha"]').first();
    await box.evaluate((el) => { for (let p = el.parentElement; p; p = p.parentElement) if (p.tagName === "DETAILS") p.open = true; });
    await box.check();
    await page.locator("[data-active] button").first().waitFor({ state: "visible", timeout: 30000 });
    assert.ok(await box.isChecked(), "territory filter is selected");
    await context.close();
  }
} finally {
  await browser.close();
}
