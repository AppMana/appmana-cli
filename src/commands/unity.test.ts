import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { main } from "../main";
import {
  DEFAULT_PRIVATE_PACKAGE,
  DEFAULT_PUBLIC_PACKAGE,
  DEFAULT_WEBRTC_PACKAGE,
  OPENUPM_REGISTRY_URL,
  installUnityPlugin,
} from "./unity";
import {
  APPMANA_UNITY_PRIVATE_PACKAGE,
  APPMANA_UNITY_PUBLIC_PACKAGE,
  APPMANA_UNITY_WEBRTC_PACKAGE,
} from "./unity-package-releases.generated";

describe("appmana unity install defaults", () => {
  it("are the releases generated from the recorded plugin submodules", () => {
    expect(DEFAULT_PUBLIC_PACKAGE).toBe(APPMANA_UNITY_PUBLIC_PACKAGE);
    expect(DEFAULT_PRIVATE_PACKAGE).toBe(APPMANA_UNITY_PRIVATE_PACKAGE);
    expect(DEFAULT_WEBRTC_PACKAGE).toBe(APPMANA_UNITY_WEBRTC_PACKAGE);
  });
});

describe("appmana unity install", () => {
  let root: string;

  beforeEach(() => {
    root = mkdtempSync(join(tmpdir(), "appmana-unity-test-"));
  });

  afterEach(() => {
    rmSync(root, { recursive: true, force: true });
  });

  const createUnityProject = (manifest: unknown, lock?: unknown) => {
    const packagesDir = join(root, "Packages");
    mkdirSync(packagesDir, { recursive: true });
    writeFileSync(join(packagesDir, "manifest.json"), JSON.stringify(manifest, null, 2) + "\n", "utf8");
    if (lock !== undefined) {
      writeFileSync(join(packagesDir, "packages-lock.json"), JSON.stringify(lock, null, 2) + "\n", "utf8");
    }
  };

  it("installs AppMana packages, required dependencies, and OpenUPM scopedRegistries into a fresh Unity project", async () => {
    createUnityProject({
      dependencies: {
        "com.unity.ugui": "1.0.0",
      },
    });

    const out: string[] = [];
    const err: string[] = [];
    const code = await main(["unity", "install", root, "-o", "json"], {
      env: {},
      stdout: text => out.push(text),
      stderr: text => err.push(text),
    });

    expect(code).toBe(0);
    expect(err).toEqual([]);
    const result = JSON.parse(out.join("\n"));
    expect(result.projectPath).toBe(root);
    expect(result.scopedRegistriesUpdated).toBe(true);
    expect(result.packagesUpdated).toMatchObject({
      "com.appmana.unity.public": DEFAULT_PUBLIC_PACKAGE,
      "com.appmana.unity": DEFAULT_PRIVATE_PACKAGE,
      "com.unity.webrtc": DEFAULT_WEBRTC_PACKAGE,
      "com.unity.inputsystem": "1.5.0",
      "com.unity.nuget.newtonsoft-json": "3.2.1",
      "com.cysharp.unitask": "2.3.3",
      "com.neuecc.unirx": "7.1.0",
    });

    const written = JSON.parse(readFileSync(join(root, "Packages", "manifest.json"), "utf8"));
    expect(written.dependencies).toEqual({
      "com.unity.ugui": "1.0.0",
      "com.appmana.unity.public": DEFAULT_PUBLIC_PACKAGE,
      "com.appmana.unity": DEFAULT_PRIVATE_PACKAGE,
      "com.unity.webrtc": DEFAULT_WEBRTC_PACKAGE,
      "com.unity.inputsystem": "1.5.0",
      "com.unity.nuget.newtonsoft-json": "3.2.1",
      "com.cysharp.unitask": "2.3.3",
      "com.neuecc.unirx": "7.1.0",
    });
    expect(written.scopedRegistries).toEqual([
      {
        name: "OpenUPM",
        url: OPENUPM_REGISTRY_URL,
        scopes: ["com.cysharp", "com.neuecc"],
      },
    ]);
  });

  it("merges OpenUPM scopes without duplicating existing scopes and preserves higher dependency versions", () => {
    createUnityProject({
      scopedRegistries: [
        {
          name: "OpenUPM",
          url: "https://package.openupm.com/",
          scopes: ["com.cysharp", "com.other.scope"],
        },
      ],
      dependencies: {
        "com.unity.inputsystem": "1.11.2",
        "com.unity.nuget.newtonsoft-json": "1.0.0",
        "com.cysharp.unitask": "2.5.0",
        "com.neuecc.unirx": "7.1.0",
      },
    });

    const summary = installUnityPlugin({ projectPath: root });
    expect(summary.scopedRegistriesUpdated).toBe(true);
    expect(summary.packagesUpdated["com.unity.inputsystem"]).toBeUndefined();
    expect(summary.packagesUpdated["com.cysharp.unitask"]).toBeUndefined();
    expect(summary.packagesUpdated["com.unity.nuget.newtonsoft-json"]).toBe("3.2.1");

    const written = JSON.parse(readFileSync(join(root, "Packages", "manifest.json"), "utf8"));
    expect(written.dependencies["com.unity.inputsystem"]).toBe("1.11.2");
    expect(written.dependencies["com.cysharp.unitask"]).toBe("2.5.0");
    expect(written.dependencies["com.unity.nuget.newtonsoft-json"]).toBe("3.2.1");
    expect(written.scopedRegistries).toEqual([
      {
        name: "OpenUPM",
        url: "https://package.openupm.com/",
        scopes: ["com.cysharp", "com.other.scope", "com.neuecc"],
      },
    ]);
  });

  it("cleans stale AppMana entries from Packages/packages-lock.json", () => {
    createUnityProject(
      { dependencies: {} },
      {
        dependencies: {
          "com.appmana.unity": { version: "https://github.com/AppMana/appmana-unity-plugin-private.git#old", hash: "abc" },
          "com.appmana.unity.public": { version: "https://github.com/AppMana/appmana-unity-plugin.git#old", hash: "def" },
          "com.unity.webrtc": { version: "3.0.0-pre.4", hash: "123" },
          "com.unity.ugui": { version: "1.0.0", depth: 0 },
        },
      },
    );

    const summary = installUnityPlugin({ projectPath: root });
    expect(summary.lockCleaned).toBe(true);
    const lock = JSON.parse(readFileSync(join(root, "Packages", "packages-lock.json"), "utf8"));
    expect(lock.dependencies).toEqual({
      "com.unity.ugui": { version: "1.0.0", depth: 0 },
    });
  });

  it("supports --public-only and --dry-run flags", async () => {
    const initialManifest = {
      dependencies: {
        "com.unity.ugui": "1.0.0",
      },
    };
    createUnityProject(initialManifest);
    const beforeText = readFileSync(join(root, "Packages", "manifest.json"), "utf8");

    const out: string[] = [];
    const code = await main(["unity", "install", "--project-dir", root, "--public-only", "--dry-run", "-o", "json"], {
      env: {},
      stdout: text => out.push(text),
      stderr: () => {},
    });
    expect(code).toBe(0);
    const result = JSON.parse(out.join("\n"));
    expect(result.dryRun).toBe(true);
    expect(result.publicOnly).toBe(true);
    expect(result.packagesUpdated["com.appmana.unity.public"]).toBe(DEFAULT_PUBLIC_PACKAGE);
    expect(result.packagesUpdated["com.appmana.unity"]).toBeUndefined();
    expect(result.packagesUpdated["com.unity.webrtc"]).toBeUndefined();
    expect(readFileSync(join(root, "Packages", "manifest.json"), "utf8")).toBe(beforeText);
  });

  it("returns a usage error when Packages/manifest.json is missing", async () => {
    const err: string[] = [];
    const code = await main(["unity", "install", root], {
      env: {},
      stdout: () => {},
      stderr: text => err.push(text),
    });
    expect(code).toBe(2);
    expect(err.join("\n")).toContain("not a Unity project directory");
  });
});
