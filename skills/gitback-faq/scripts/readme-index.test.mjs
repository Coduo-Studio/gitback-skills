import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { renderReadmeIndex } from "./gitback-faq.mjs";

const WRITER = "src/features/footprint/readme-index.ts";

function gitbackWriter() {
  if (process.env.GITBACK_CHECKOUT) return readFileSync(join(process.env.GITBACK_CHECKOUT, WRITER), "utf8");
  const content = execFileSync("gh", ["api", `repos/sahildave/gitback/contents/${WRITER}`, "--jq", ".content"], { encoding: "utf8" });
  return Buffer.from(content.trim(), "base64").toString("utf8");
}

function preambleOf(source) {
  const literal = source.match(/const PREAMBLE = `([\s\S]*?)`;\n/)?.[1];
  assert.ok(literal, `no PREAMBLE in ${WRITER}`);
  return literal.replace(/\\`/g, "`");
}

test("the README preamble is gitback's, word for word", () => {
  const ours = renderReadmeIndex([]);
  assert.equal(ours, `${preambleOf(gitbackWriter())}\n\n`);
});

test("a config.yml left in .gitback/ is listed like any other file", () => {
  const ours = renderReadmeIndex([{ path: "config.yml" }, { path: "theme/logo.png" }]);
  assert.match(ours, /## Index\n\n- \[`config\.yml`\]\(config\.yml\)\n- \[`theme\/logo\.png`\]\(theme\/logo\.png\)\n$/);
});
