import assert from "node:assert/strict";
import { test } from "node:test";
import { checkSite, renderReadme, stateKey } from "../check.mjs";

const fakeFetch = (responses) => {
  let i = 0;
  return async () => {
    const r = responses[Math.min(i++, responses.length - 1)];
    if (r instanceof Error) throw r;
    return new Response(r.body ?? "", { status: r.status });
  };
};

test("up when status and content match", async () => {
  const r = await checkSite({ name: "a", url: "https://a", expect: "hello" }, fakeFetch([{ status: 200, body: "<h1>hello</h1>" }]));
  assert.equal(r.ok, true);
  assert.equal(r.status, 200);
});

test("down when the expected content is missing (blank error page)", async () => {
  const r = await checkSite({ name: "a", url: "https://a", expect: "hello" }, fakeFetch([{ status: 200, body: "Application error" }]));
  assert.equal(r.ok, false);
  assert.equal(r.error, "expected content missing");
});

test("accepts custom status codes", async () => {
  const r = await checkSite({ name: "api", url: "https://a", status: [404] }, fakeFetch([{ status: 404 }]));
  assert.equal(r.ok, true);
});

test("retries once before reporting a failure", async () => {
  const r = await checkSite({ name: "a", url: "https://a" }, fakeFetch([new Error("ECONNRESET"), { status: 200 }]));
  assert.equal(r.ok, true);
  const down = await checkSite({ name: "a", url: "https://a" }, fakeFetch([{ status: 502 }, { status: 503 }]));
  assert.deepEqual([down.ok, down.error], [false, "HTTP 503"]);
});

test("README summarises and links each demo", () => {
  const md = renderReadme(
    [
      { name: "A", url: "https://a", repo: "a", ok: true, status: 200, ms: 120 },
      { name: "B", url: "https://b", ok: false, status: null, ms: 20000, error: "timeout" },
    ],
    "2026-12-04 00:00",
  );
  assert.match(md, /\*\*1\/2 up\*\*/);
  assert.match(md, /\| \[A\]\(https:\/\/a\) · \[code\]\(https:\/\/github.com\/forjoa\/a\) \| 🟢 up \| 120 ms \|/);
  assert.match(md, /🔴 down \(timeout\)/);
});

test("state key ignores latency so only up/down changes trigger a commit", () => {
  const a = [{ url: "u", ok: true, ms: 1 }];
  const b = [{ url: "u", ok: true, ms: 999 }];
  assert.equal(stateKey(a), stateKey(b));
  assert.notEqual(stateKey(a), stateKey([{ url: "u", ok: false }]));
});
