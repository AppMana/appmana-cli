#!/usr/bin/env node
let outputFailed = false;
process.stdout.on("error", (error) => {
  // A consumer such as head may intentionally close its pipe early. Let main
  // finish normally so an API failure still determines the command's exit code.
  if (error.code === "EPIPE") return;
  outputFailed = true;
  process.stderr.write(`appmana: stdout failed (${error.code || "unknown error"})\n`);
  process.exitCode = 1;
});
require("../build/src/main.js")
  .main(process.argv.slice(2))
  .then((code) => { process.exitCode = code || (outputFailed ? 1 : 0); })
  .catch((error) => {
    console.error(error instanceof Error ? error.message : String(error));
    process.exitCode = 1;
  });
