/**
 * Says on the watch's issue that a run did not finish, so that silence never reads as "nothing changed".
 * It imports nothing that needs installing, so it can report a failed installation too.
 */
import { findIssue, githubApi, publish, stateIn } from "../src/sources/watch-issue.ts";

const { GITHUB_TOKEN: token, GITHUB_REPOSITORY: repository, GITHUB_REPOSITORY_OWNER: owner, RUN_URL: run } = process.env;
if (!token || !repository) throw new Error("GITHUB_TOKEN and GITHUB_REPOSITORY are needed to report a failed run");

const api = githubApi(repository, token);
const issue = await findIssue(api);
await publish(api, issue, stateIn(issue?.body ?? null), [
  `@${owner ?? ""}\n\n⚠️ La comprobación de fuentes **no ha terminado**: no se sabe si algo ha cambiado. Registro: ${run ?? "en Actions"}. Puedes relanzarla en Actions → Source watch → Run workflow.`,
]);
