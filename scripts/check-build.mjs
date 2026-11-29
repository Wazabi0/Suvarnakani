// Checks that the committed SuvarnaKani.html and dist/index.html were built from the committed
// SuvarnaKani.jsx: rebuilds the script and the Tailwind CSS the way scripts/build.mjs does, in a
// temp folder, and compares. Run before `npm run build` in CI. Never writes to the repo.
import { build } from "esbuild";
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const root = new URL("..", import.meta.url).pathname;
const tmp = mkdtempSync(join(tmpdir(), "sk-check-"));
writeFileSync(join(tmp, "entry.jsx"), `
import React from "react";
import { createRoot } from "react-dom/client";
import App from ${JSON.stringify(join(root, "SuvarnaKani.jsx"))};
createRoot(document.getElementById("root")).render(<App />);
`);
const result = await build({ entryPoints: [join(tmp, "entry.jsx")], bundle: true, minify: true, format: "iife", jsx: "automatic", write: false, nodePaths: [join(root, "node_modules")], define: { "process.env.NODE_ENV": '"production"' } });
const js = result.outputFiles[0].text.replaceAll("</script", "<\\/script");
writeFileSync(join(tmp, "in.css"), "@tailwind base; @tailwind components; @tailwind utilities;");
writeFileSync(join(tmp, "tailwind.config.cjs"), `module.exports = { presets: [require(${JSON.stringify(join(root, "tailwind.preset.cjs"))})], content: [${JSON.stringify(join(root, "SuvarnaKani.jsx"))}] };`);
execFileSync(join(root, "node_modules/.bin/tailwindcss"), ["-c", join(tmp, "tailwind.config.cjs"), "-i", join(tmp, "in.css"), "-o", join(tmp, "out.css"), "--minify"], { stdio: "ignore" });
const css = readFileSync(join(tmp, "out.css"), "utf8");
let stale = 0;
for (const f of ["SuvarnaKani.html", "dist/index.html"]) {
  const html = readFileSync(join(root, f), "utf8");
  const jsOk = html.includes(`<script>${js}</script>`);
  const cssOk = html.includes(`<style>${css} `);
  console.log(`${f}: script ${jsOk ? "matches" : "is STALE"}, styles ${cssOk ? "match" : "are STALE"}`);
  if (!jsOk || !cssOk) stale += 1;
}
if (stale) console.error("Run `npm run build` and commit SuvarnaKani.html and dist/.");
process.exit(stale ? 1 : 0);
