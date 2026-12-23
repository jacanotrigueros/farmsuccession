import assert from "node:assert/strict";
import { test } from "node:test";

import { draftsOnlyInDevelopment } from "../drafts.config.mjs";

test("only the development server shows unreviewed content, whatever NODE_ENV says", () => {
  const configure = draftsOnlyInDevelopment().config as unknown as (
    config: object,
    env: { command: string; mode: string },
  ) => { define: Record<string, string> };
  for (const command of ["serve", "build"]) {
    for (const mode of ["development", "production"]) {
      const shown = configure({}, { command, mode }).define.__SHOW_DRAFTS__;
      assert.equal(shown, String(command === "serve"), `${command} in ${mode} mode: ${shown}`);
    }
  }
});
