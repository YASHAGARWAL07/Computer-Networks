import assert from "node:assert/strict";
import { access, readFile, readdir } from "node:fs/promises";
import test from "node:test";

async function render(pathname = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}-${pathname}`);
  const { default: worker } = await import(workerUrl.href);
  return worker.fetch(
    new Request(`http://localhost${pathname}`, { headers: { accept: "text/html" } }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
}

test("server-renders the personal notes site", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /Computer Networks Notes/i);
  assert.match(html, /A personal collection of structured Computer Networks notes/i);
  assert.match(html, /Start Reading/i);
  assert.match(html, /Learning Roadmap/i);
  assert.match(html, /Recent Topics/i);
  assert.doesNotMatch(html, /Master Computer Networks|Ultimate Guide|Become an expert/i);
  assert.doesNotMatch(html, /codex-preview|Your site is taking shape|react-loading-skeleton/i);
});

test("ships the complete MDX curriculum and production metadata", async () => {
  const contentRoot = new URL("../content/", import.meta.url);
  const unitFolders = await readdir(contentRoot);
  const chapterCounts = await Promise.all(
    unitFolders.filter((name) => name.startsWith("unit-")).map((name) => readdir(new URL(`${name}/`, contentRoot))),
  );
  const chapters = chapterCounts.flat().filter((name) => name.endsWith(".mdx"));
  assert.equal(chapters.length, 56);

  const [layout, packageJson, hosting] = await Promise.all([
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
    readFile(new URL("../package.json", import.meta.url), "utf8"),
    readFile(new URL("../.openai/hosting.json", import.meta.url), "utf8"),
  ]);
  assert.match(layout, /openGraph/);
  assert.match(layout, /application\/ld\+json/);
  assert.match(packageJson, /framer-motion/);
  assert.match(packageJson, /lucide-react/);
  assert.match(hosting, /"d1"/);
  await access(new URL("../public/og-personal.png", import.meta.url));
  await access(new URL("../app/sitemap.ts", import.meta.url));
  await access(new URL("../app/robots.ts", import.meta.url));
});
