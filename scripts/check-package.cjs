// Inspect the package payload yarn packs, without publishing or producing a tarball.
const assert = require("node:assert/strict");
const { spawnSync } = require("node:child_process");
const { resolve } = require("node:path");
const manifest = require("../package.json");

const result = spawnSync(process.platform === "win32" ? "yarn.cmd" : "yarn", ["pack", "--dry-run", "--json"], {
  cwd: resolve(__dirname, ".."), encoding: "utf8", timeout: 120000,
  shell: process.platform === "win32", // Windows launches yarn.cmd through cmd.exe; all arguments are fixed.
});
assert.ifError(result.error);
assert.equal(result.status, 0, `yarn pack inspection failed: ${result.stdout}${result.stderr}`);
const files = new Set(result.stdout.split("\n").filter(Boolean).map(line => JSON.parse(line)).filter(entry => entry.location).map(entry => entry.location));
for (const required of [manifest.main, manifest.bin.appmana.replace(/^\.\//, ""),
  "build/src/main.js", "build/src/__generated__/commands.js", "build/src/__generated__/graphql.js",
  "build/src/__generated__/input-types.js", "build/src/commands/schema.js", "build/src/commands/projects.js"]) {
  assert(files.has(required), `package is missing ${required}`);
}
for (const file of files) {
  assert(file === "package.json" || /^(README|LICENSE)(\.|$)/i.test(file) || file.startsWith("bin/") || file.startsWith("build/src/"), `unexpected package file ${file}`);
  assert(!/\.test\.|tsbuildinfo|credentials|\.env($|\.)/.test(file), `development or credential file in package: ${file}`);
}
for (const required of ["package.json", "README.md", "LICENSE"]) assert(files.has(required), `package is missing ${required}`);
assert.equal(manifest.scripts.prepack, "yarn build", "packing must compile current source");
console.log(`Package checked: ${files.size} files; nothing published.`);
