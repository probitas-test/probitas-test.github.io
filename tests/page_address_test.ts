import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { basePath } from "../data/docs.ts";

const SITE_ROOT = fileURLToPath(new URL("../dist", import.meta.url));

const JSON_LD = /<script type="application\/ld\+json">(.*?)<\/script>/s;

function isServed(pathname: string): boolean {
  const path = pathname.startsWith(basePath)
    ? pathname.slice(basePath.length)
    : pathname;
  const file = path === "" || path.endsWith("/")
    ? `${path}index.html`
    : `${path}.html`;
  return existsSync(join(SITE_ROOT, file));
}

test("every page declares an address the site serves", async (t) => {
  const pages = readdirSync(SITE_ROOT, { recursive: true, encoding: "utf-8" })
    .filter((path) => path.endsWith(".html"))
    .map((path) => {
      const json = readFileSync(join(SITE_ROOT, path), "utf-8").match(JSON_LD);
      return { path, json: json?.[1] };
    })
    .filter(({ json }) => json !== undefined);
  assert.ok(pages.length > 0, "No page with JSON-LD found in `dist`.");

  for (const { path, json } of pages) {
    await t.test(path, () => {
      const { url } = JSON.parse(json!);
      assert.ok(isServed(new URL(url).pathname), `${url} is not served`);
    });
  }
});
