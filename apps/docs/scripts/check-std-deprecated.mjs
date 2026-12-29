// Fails when a deprecated std name is not marked on its module's page.
//
//   PELAGO_SRC=../pelago PELAGO=../pelago/target/release/pelago node scripts/check-std-deprecated.mjs
//
// For each public name in compiler/std marked `@deprecated`, a page under `library/std` needs:
//
//   > **Deprecated since 0.3.0** `module.name`: the message
import { spawnSync } from "node:child_process";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const std = join(here, "..", "content", "docs", "en-US", "library", "std");
const src = join(process.env.PELAGO_SRC || join(here, "..", "..", "..", "pelago"), "compiler", "std");

const r = spawnSync(process.env.PELAGO || "pelago", ["api", "--deprecated", src], { encoding: "utf8" });
if (r.status !== 0) {
  console.error(r.stderr || "pelago api --deprecated failed");
  process.exit(2);
}

const pages = [];
(function walk(dir) {
  for (const n of readdirSync(dir)) {
    const p = join(dir, n);
    if (statSync(p).isDirectory()) walk(p);
    else if (/\.mdx?$/.test(n)) pages.push(readFileSync(p, "utf8"));
  }
})(std);

const missing = [];
for (const line of r.stdout.split(/\r?\n/).filter(Boolean)) {
  const [name, since, message] = line.split("\t");
  const want = `> **Deprecated${since ? ` since ${since}` : ""}** \`${name}\`${message ? `: ${message}` : ""}`;
  if (!pages.some((p) => p.includes(want))) missing.push(`add to the page of ${name}:\n  ${want}`);
}
if (missing.length) {
  console.error(missing.join("\n"));
  process.exit(1);
}
console.log("every deprecated std name is marked on its page");
