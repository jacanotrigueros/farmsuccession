import { readFile, readdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { figureLines } from "../src/history.ts";

/** Every reading published so far, file by file. It only grows. */
export const LEDGER = fileURLToPath(new URL("published-figures.json", import.meta.url));

const DATA = fileURLToPath(new URL("../data/", import.meta.url));

/** The readings each data file holds today. */
export async function dataFigures(): Promise<Record<string, string[]>> {
  const names = (await readdir(DATA, { recursive: true })).filter((name) => name.endsWith(".json")).toSorted();
  const files = await Promise.all(
    names.map(async (name) => [name.replaceAll("\\", "/"), figureLines(JSON.parse(await readFile(`${DATA}${name}`, "utf8")))] as const),
  );
  return Object.fromEntries(files.filter(([, lines]) => lines.length > 0));
}
