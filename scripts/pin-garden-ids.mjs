// Pins Word Garden ids in tests/garden-ids.json. Garden ids are positional (w-<bed>-<n>),
// so a moved or deleted line would hand one word's progress to another. The test suite
// checks that every pinned id still names the same word. Run this after adding words:
// it appends the new ids and never changes a pinned one.
import { build } from "esbuild";
import { existsSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const root = new URL("..", import.meta.url).pathname;
const out = join(mkdtempSync(join(tmpdir(), "sk-pin-")), "app.mjs");
await build({ entryPoints: [join(root, "SuvarnaKani.jsx")], bundle: true, format: "esm", platform: "node", jsx: "automatic", outfile: out, nodePaths: [join(root, "node_modules")], logLevel: "error", define: { "process.env.NODE_ENV": '"production"' } });
const T = (await import(pathToFileURL(out).href)).__test;
const file = join(root, "tests", "garden-ids.json");
const pinned = existsSync(file) ? JSON.parse(readFileSync(file, "utf8")) : {};
let added = 0;
for (const i of T.GARDEN_ITEMS) {
  if (pinned[i.id] === undefined) { pinned[i.id] = i.th; added += 1; }
  else if (pinned[i.id] !== i.th) console.warn(`! ${i.id} is pinned to ${pinned[i.id]} but now names ${i.th}; fix the word list, not the pin`);
}
const order = (id) => { const m = /^w-(.+)-(\d+)$/.exec(id); return m ? [m[1], Number(m[2])] : [id, 0]; };
const keys = Object.keys(pinned).sort((a, b) => { const [sa, na] = order(a), [sb, nb] = order(b); return sa === sb ? na - nb : sa < sb ? -1 : 1; });
writeFileSync(file, `{\n${keys.map((k) => `  ${JSON.stringify(k)}: ${JSON.stringify(pinned[k])}`).join(",\n")}\n}\n`);
console.log(`${added} new garden ids pinned, ${keys.length} in all`);
