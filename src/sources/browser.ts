/**
 * Rendering a page with the Chrome already installed on the machine, for pages a script fills in.
 *
 * It says who it is, like every other request here (`DEFAULT_USER_AGENT`), keeps no profile, clicks
 * nothing and answers nothing. `CHROME_PATH` names the program; without one nothing is rendered.
 */
import { execFile } from "node:child_process";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";

import { DEFAULT_USER_AGENT } from "./fetch.ts";
import type { Renderer } from "./second-route.ts";

export function chromeRenderer(program: string, onError: (url: string, message: string) => void): Renderer {
  return (url) =>
    new Promise((resolve) => {
      const profile = mkdtempSync(path.join(tmpdir(), "source-watch-"));
      const flags = [
        "--headless=new",
        "--disable-gpu",
        "--no-first-run",
        `--user-data-dir=${profile}`,
        `--user-agent=${DEFAULT_USER_AGENT}`,
        "--virtual-time-budget=20000",
        "--dump-dom",
        url,
      ];
      execFile(program, flags, { timeout: 60_000, killSignal: "SIGKILL", maxBuffer: 40 * 1024 * 1024 }, (error, stdout) => {
        try {
          rmSync(profile, { recursive: true, force: true });
        } catch {
          // A profile the browser still holds is left to the system's temporary directory.
        }
        if (error) onError(url, error.message.split("\n")[0] ?? "");
        resolve(error ? null : stdout);
      });
    });
}
