// Checks every live demo and rewrites README.md + status.json.
// Exit code 1 when something is down, so the scheduled run emails the owner.
import { readFile, writeFile } from "node:fs/promises";

/** @typedef {{ name: string, url: string, expect?: string, status?: number[], timeoutMs?: number, repo?: string }} Site */
/** @typedef {{ name: string, url: string, repo?: string, ok: boolean, status: number | null, ms: number, error?: string }} Result */

/** @param {Site} site @param {typeof fetch} doFetch @returns {Promise<Result>} */
export async function checkSite(site, doFetch = fetch, attempts = 2) {
  const accepted = site.status ?? [200];
  let last;
  for (let i = 0; i < attempts; i++) {
    const start = performance.now();
    try {
      const res = await doFetch(site.url, {
        redirect: "follow",
        signal: AbortSignal.timeout(site.timeoutMs ?? 20_000),
        headers: { "user-agent": "demo-status-check" },
      });
      const body = site.expect ? await res.text() : "";
      const ms = Math.round(performance.now() - start);
      if (!accepted.includes(res.status)) {
        last = { ok: false, status: res.status, ms, error: `HTTP ${res.status}` };
      } else if (site.expect && !body.includes(site.expect)) {
        last = { ok: false, status: res.status, ms, error: "expected content missing" };
      } else {
        return { name: site.name, url: site.url, repo: site.repo, ok: true, status: res.status, ms };
      }
    } catch (e) {
      last = { ok: false, status: null, ms: Math.round(performance.now() - start), error: e?.name === "TimeoutError" ? "timeout" : String(e?.message ?? e) };
    }
  }
  return { name: site.name, url: site.url, repo: site.repo, ...last };
}

/** @param {Result[]} results @param {string} checkedAt */
export function renderReadme(results, checkedAt) {
  const up = results.filter((r) => r.ok).length;
  const rows = results.map((r) => {
    const link = r.repo ? ` · [code](https://github.com/forjoa/${r.repo})` : "";
    const state = r.ok ? "🟢 up" : `🔴 down (${r.error})`;
    return `| [${r.name}](${r.url})${link} | ${state} | ${r.ms} ms |`;
  });
  return `# Live demo status

[![check](https://github.com/forjoa/demo-status/actions/workflows/check.yml/badge.svg)](https://github.com/forjoa/demo-status/actions/workflows/check.yml)

**${up}/${results.length} up** · last checked ${checkedAt} (UTC) · checked every 6 hours by a GitHub Action.

| Demo | Status | Response |
| --- | --- | --- |
${rows.join("\n")}

Each check follows redirects, accepts the expected status codes, can require a piece of content
(so a blank error page doesn't count as up) and retries once before reporting a failure. The run fails
when anything is down, which sends a notification. The README is only committed when a status changes.

Add a demo: edit [\`sites.json\`](sites.json). Run locally: \`node check.mjs\`. Tests: \`node --test\`.
`;
}

/** Only the up/down state matters for deciding whether to commit. */
export const stateKey = (results) => results.map((r) => `${r.url}:${r.ok}`).join("|");

if (import.meta.url === `file://${process.argv[1]}`) {
  const sites = JSON.parse(await readFile(new URL("./sites.json", import.meta.url), "utf8"));
  const results = await Promise.all(sites.map((s) => checkSite(s)));
  let previous = null;
  try {
    previous = JSON.parse(await readFile(new URL("./status.json", import.meta.url), "utf8"));
  } catch {}
  const changed = !previous || stateKey(previous.results) !== stateKey(results);
  const checkedAt = new Date().toISOString().slice(0, 16).replace("T", " ");
  for (const r of results) console.log(`${r.ok ? "UP  " : "DOWN"} ${r.name.padEnd(34)} ${String(r.status).padEnd(4)} ${r.ms} ms ${r.error ?? ""}`);
  if (changed || process.env.FORCE_WRITE) {
    await writeFile(new URL("./status.json", import.meta.url), JSON.stringify({ checkedAt, results }, null, 2) + "\n");
    await writeFile(new URL("./README.md", import.meta.url), renderReadme(results, checkedAt));
    console.log("status changed: files updated");
  }
  if (results.some((r) => !r.ok)) process.exitCode = 1;
}
