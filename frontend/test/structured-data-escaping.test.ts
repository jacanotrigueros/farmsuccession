import assert from "node:assert/strict";
import { globSync, readFileSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";

const SRC = path.join(import.meta.dirname, "../src");

test("structured data escapes the character that could close its script", () => {
  const files = globSync("**/*.astro", { cwd: SRC });
  let escapes = 0;
  for (const file of files) {
    const text = readFileSync(path.join(SRC, file), "utf8");
    for (const [, replacement] of text.matchAll(/replaceAll\("<",\s*"([^"]*)"\)/gu)) {
      escapes += 1;
      // "\u003c" with one backslash is the character < itself, so it replaces nothing.
      assert.equal(
        replacement,
        String.raw`\\u003c`,
        `${file}: this escape changes nothing, and a name holding </script> would end the block`,
      );
    }
    const inlined = [...text.matchAll(/set:html=\{JSON\.stringify\([^\n]*/gu)].map(([line]) => line);
    for (const line of inlined) assert.match(line, /replaceAll\("<"/u, `${file}: structured data is written without escaping <`);
  }
  assert.ok(escapes >= 3, "no escape found: this test proves nothing");
});
