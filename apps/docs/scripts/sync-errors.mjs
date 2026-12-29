// Writes the error code pages (reference/errors/) from docs/errors/ in pelagolang/pelago, which
// is where they are edited and where a test runs every program on them.
//
//   PELAGO_SRC=path/to/pelago node scripts/sync-errors.mjs            write the pages
//   PELAGO_SRC=path/to/pelago node scripts/sync-errors.mjs --check    fail if they are out of date
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const out = join(here, "..", "content", "docs", "en-US", "reference", "errors");
const src = join(process.env.PELAGO_SRC || join(here, "..", "..", "..", "..", "pelago"), "docs", "errors");

const stages = {
  "E01": "Syntax",
  "E02": "Names",
  "E03": "Types",
  "E04": "Interfaces and switch",
  "E05": "Ownership",
  "E06": "Promises",
  "E07": "Packages and compile-time code",
  "W": "Warnings",
};

const pages = new Map();
const rows = [];
for (const name of readdirSync(src).filter((n) => /^[EW]\d{4}\.md$/.test(n)).sort()) {
  const code = name.slice(0, -3);
  const text = readFileSync(join(src, name), "utf8").replace(/\r\n/g, "\n");
  const lines = text.split("\n");
  const title = lines[0].replace(/^# [EW]\d{4}: /, "");
  const body = lines
    .slice(1)
    .join("\n")
    .replace(/^```pelago(.*)$/gm, (_, info) => {
      const file = /file=(\S+)/.exec(info)?.[1];
      if (!file) return "```pelago";
      return `\`\`\`${file.endsWith(".yaml") ? "yaml" : "pelago"} title="${file}"`;
    });
  pages.set(name, `---\ntitle: ${code}\ndescription: ${JSON.stringify(title)}\n---\n${body}`);
  rows.push([code, title]);
}

let index = `---
title: Error codes
description: Every compile error and warning has a code. Look one up here or with pelago explain.
---

The compiler prints a code with each error, as in \`error[E0201]\`. Each code has a page with a program that
fails, the same program fixed and the reason for the rule. The same text is available offline:

\`\`\`sh
pelago explain E0201
\`\`\`
`;
for (const [prefix, stage] of Object.entries(stages)) {
  index += `\n## ${stage}\n\n| Code | Meaning |\n| --- | --- |\n`;
  for (const [code, title] of rows.filter(([c]) => c.startsWith(prefix))) {
    index += `| [${code}](./${code}.md) | ${title.replace(/\|/g, "\\|")} |\n`;
  }
}
pages.set("index.md", index);
pages.set("meta.json", `{\n  "title": "Error codes",\n  "pages": ["index", "..."]\n}\n`);

if (process.argv.includes("--check")) {
  const have = existsSync(out) ? readdirSync(out) : [];
  const stale = [...new Set([...have, ...pages.keys()])].filter(
    (n) => !pages.has(n) || !have.includes(n) || readFileSync(join(out, n), "utf8") !== pages.get(n),
  );
  if (stale.length) {
    console.error(`error code pages are out of date (run scripts/sync-errors.mjs): ${stale.sort().join(", ")}`);
    process.exit(1);
  }
  console.log(`${rows.length} error code pages are up to date`);
} else {
  rmSync(out, { recursive: true, force: true });
  mkdirSync(out, { recursive: true });
  for (const [name, text] of pages) writeFileSync(join(out, name), text);
  console.log(`wrote ${rows.length} error code pages`);
}
