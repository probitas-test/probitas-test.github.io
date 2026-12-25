import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { basePath } from "../data/docs.ts";

const SITE_ROOT = fileURLToPath(new URL("../dist", import.meta.url));

test("every measured page links to what is measured", async (t) => {
  assert.ok(
    existsSync(join(SITE_ROOT, "docs/privacy.html")),
    "The privacy page is not built.",
  );

  const measured = readdirSync(SITE_ROOT, {
    recursive: true,
    encoding: "utf-8",
  })
    .filter((path) => path.endsWith(".html"))
    .map((path) => ({
      path,
      content: readFileSync(join(SITE_ROOT, path), "utf-8"),
    }))
    .filter(({ content }) =>
      content.includes("https://www.googletagmanager.com/gtm.js")
    );
  for (const page of ["index.html", "docs.html", "api.html"]) {
    assert.ok(
      measured.some(({ path }) => path === page),
      `${page} is not measured`,
    );
  }

  for (const { path, content } of measured) {
    await t.test(path, () => {
      assert.ok(content.includes(`href="${basePath}/docs/privacy"`));
    });
  }
});
