import { spawn, spawnSync } from "node:child_process";
import { resolve } from "node:path";

describe("installed CLI entrypoint", () => {
  it.each([0, 3])("handles an early-closing pipe without masking command status %s", async code => {
    const script = `
      const Module = require('node:module');
      const original = Module._load;
      Module._load = function(name) {
        if (name === '../build/src/main.js') return { main: async () => {
          await new Promise(resolve => setTimeout(resolve, 50));
          process.stdout.write('x'.repeat(1024 * 1024));
          await new Promise(resolve => setTimeout(resolve, 50));
          process.stderr.write('completed');
          return ${code};
        }};
        return original.apply(this, arguments);
      };
      require(${JSON.stringify(resolve(__dirname, "../bin/appmana.js"))});
    `;
    const child = spawn(process.execPath, ["-e", script], { stdio: ["ignore", "pipe", "pipe"], timeout: 10000 });
    let stderr = "";
    child.stderr.on("data", chunk => { stderr += chunk; });
    const closed = new Promise(resolve => child.on("close", (code, signal) => resolve({ code, signal })));
    child.stdout.destroy();
    expect(await closed).toEqual({ code, signal: null });
    expect(stderr).toBe("completed");
  });

  it("reports non-pipe output failures without leaking arbitrary error text", () => {
    const script = `
      const Module = require('node:module');
      const original = Module._load;
      Module._load = function(name) {
        if (name === '../build/src/main.js') return { main: async () => {
          process.stdout.emit('error', Object.assign(new Error('private detail'), {code: 'ENOSPC'}));
          return 0;
        }};
        return original.apply(this, arguments);
      };
      require(${JSON.stringify(resolve(__dirname, "../bin/appmana.js"))});
    `;
    const result = spawnSync(process.execPath, ["-e", script], { encoding: "utf8", timeout: 10000 });
    expect(result.status).toBe(1);
    expect(result.stderr).toBe("appmana: stdout failed (ENOSPC)\n");
  });

  it.each([0, 3])("flushes large piped JSON before exiting with code %s", (code) => {
    // Stub only main; exercise the real installed entrypoint and OS pipe.
    const script = `
      const Module = require('node:module');
      const original = Module._load;
      Module._load = function(name) {
        if (name === '../build/src/main.js') return { main: async () => {
          process.stdout.write(JSON.stringify({payload: 'x'.repeat(1024 * 1024)}));
          return ${code};
        }};
        return original.apply(this, arguments);
      };
      require(${JSON.stringify(resolve(__dirname, "../bin/appmana.js"))});
    `;
    const result = spawnSync(process.execPath, ["-e", script], { encoding: "utf8", maxBuffer: 2 * 1024 * 1024, timeout: 10000 });
    expect(result.error).toBeUndefined();
    expect(result.status).toBe(code);
    expect(JSON.parse(result.stdout).payload).toHaveLength(1024 * 1024);
  });
});
