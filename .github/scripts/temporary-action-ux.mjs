import { chromium } from "playwright";
import assert from "node:assert/strict";
const cases = [["/es/recursos/asturias-banco-tierras-arrendalia/","https://miprincipado.asturias.es/-/dboid-6269000114074591507573"],["/es/recursos/clm-capacitacion-incorporacion-empresa-agraria/","https://www.jccm.es/tramites/1005060"],["/es/recursos/es-programa-cultiva/","https://www.mapa.gob.es/es/desarrollo-rural/temas/relevo-generacional/visitas-formativas/buscador_cultiva"],["/fr/ressources/hauts-de-france-safer-foncier/","https://www.saferhautsdefrance.fr/appels-a-candidatures/"]];
const browser = await chromium.launch();
try {
  for (const viewport of [{ width: 360, height: 740 }, { width: 1280, height: 900 }]) {
    for (const javaScriptEnabled of [false, true]) {
      const context = await browser.newContext({ viewport, javaScriptEnabled });
      const page = await context.newPage();
      for (const [path, destination] of cases) {
        const response = await page.goto("http://127.0.0.1:4173" + path);
        assert.equal(response.status(), 200, path);
        const link = page.locator("a").filter({ hasText: /.+/ }).locator("visible=true");
        const action = page.locator("a[href]").filter({ hasText: /.+/ });
        const target = action.filter({ has: page.locator(":scope") });
        const direct = page.locator("a.btn-quiet[href=" + JSON.stringify(destination) + "]");
        assert.ok(await direct.isVisible(), destination);
        const group = direct.locator("..");
        assert.ok(await group.locator('a[href^="#"]').count(), "source reference next to action");
        assert.ok((await group.locator(".meta").innerText()).trim(), "source reading date next to action");
        await page.keyboard.press("Tab");
        assert.ok(await page.evaluate(() => document.activeElement !== document.body), "keyboard navigation");
      }
      await context.close();
    }
  }
} finally { await browser.close(); }
