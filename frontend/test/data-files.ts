import { readFileSync } from "node:fs";
import path from "node:path";
import { DATA_DIR, listSnapshotFiles } from "../../src/snapshots.ts";

/** Every data file, by its path below `data/`, as the test that reads it wants to type it. */
export const dataFiles = <T>(): { file: string; data: T }[] =>
  listSnapshotFiles().map((file) => ({ file, data: JSON.parse(readFileSync(path.join(DATA_DIR, file), "utf8")) as T }));
