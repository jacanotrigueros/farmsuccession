import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";

Object.assign(globalThis, { __REPOSITORY_ROOT__: path.resolve(import.meta.dirname, "../..") });
const { complementaryFor, GUIDES } = await import("../src/lib/guides/index.ts");
const { excludedFrom } = await import("../src/lib/corpus.ts");
const { layerKey } = await import("../../src/layers.ts");

test("curated practical groups provide distinct active complementary resources", () => {
  const result = complementaryFor("fr-service-public-annonce-cession-rdi");
  assert.ok(result);
  assert.deepEqual(
    result.items.map((item) => item.resource.id),
    ["fr-objectif-terres", "fr-feve-portage-foncier"],
  );
  let checked = 0;
  for (const guide of GUIDES)
    for (const page of guide.pages)
      for (const group of page.groups)
        for (const origin of group.items) {
          const links = complementaryFor(origin.resource.id);
          if (!links) continue;
          assert.ok(links.items.length >= 2 && links.items.length <= 4);
          assert.equal(new Set(links.items.map((item) => item.resource.id)).size, links.items.length);
          assert.ok(links.items.every((item) => item.resource.id !== origin.resource.id && item.resource.status === "ACTIVE"));
          const source = origin.recordedIn.layer;
          assert.notEqual(source.level, "EU");
          if (source.level === "EU") continue;
          for (const item of links.items) {
            const target = item.recordedIn.layer;
            assert.notEqual(target.level, "EU");
            if (target.level === "EU") continue;
            assert.equal(source.country, target.country);
            assert.ok(target.level === "COUNTRY" || layerKey(source) === layerKey(target));
            assert.equal(excludedFrom(item.resource.scope.except, source), false);
          }
          assert.ok(
            guide.pages.some((candidate) =>
              candidate.groups.some(
                (g) =>
                  !g.byRegion &&
                  g.items.some((x) => x.resource.id === origin.resource.id) &&
                  links.items.every((x) => g.items.some((y) => y.resource.id === x.resource.id)),
              ),
            ),
          );
          checked++;
        }
  assert.ok(checked > 0);
});
