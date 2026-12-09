import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { usageError } from "../errors";
import type { CommandContext, CommandSpec, ParsedCommand } from "./registry";

import {
  APPMANA_UNITY_PRIVATE_PACKAGE,
  APPMANA_UNITY_PUBLIC_PACKAGE,
  APPMANA_UNITY_WEBRTC_PACKAGE,
} from "./unity-package-releases.generated";

export const DEFAULT_PUBLIC_PACKAGE = APPMANA_UNITY_PUBLIC_PACKAGE;
export const DEFAULT_PRIVATE_PACKAGE = APPMANA_UNITY_PRIVATE_PACKAGE;
export const DEFAULT_WEBRTC_PACKAGE = APPMANA_UNITY_WEBRTC_PACKAGE;

export const OPENUPM_REGISTRY_URL = "https://package.openupm.com";
export const OPENUPM_SCOPES = ["com.cysharp", "com.neuecc"] as const;

export const REQUIRED_UNITY_DEPENDENCIES: Readonly<Record<string, string>> = {
  "com.unity.inputsystem": "1.5.0",
  "com.unity.nuget.newtonsoft-json": "3.2.1",
  "com.cysharp.unitask": "2.3.3",
  "com.neuecc.unirx": "7.1.0",
};

type ScopedRegistryEntry = {
  name: string;
  url: string;
  scopes: string[];
};

type UnityPackageManifest = {
  scopedRegistries?: ScopedRegistryEntry[];
  dependencies?: Record<string, string>;
  [key: string]: unknown;
};

const parseSimpleSemver = (version: string): [number, number, number] | undefined => {
  const match = /^(\d+)\.(\d+)\.(\d+)$/.exec(version.trim());
  if (!match) return undefined;
  return [Number(match[1]), Number(match[2]), Number(match[3])];
};

/** Returns true if `current` is a plain semver strictly older than `minimum`. */
export const isSemverLower = (current: string, minimum: string): boolean => {
  const cur = parseSimpleSemver(current);
  const min = parseSimpleSemver(minimum);
  if (!cur || !min) return false;
  for (let i = 0; i < 3; i++) {
    if (cur[i] < min[i]) return true;
    if (cur[i] > min[i]) return false;
  }
  return false;
};

const normalizeRegistryUrl = (url: string): string => url.trim().replace(/\/+$/, "").toLowerCase();

export type InstallUnityPluginOptions = {
  projectPath: string;
  publicVersion?: string;
  privateVersion?: string;
  webrtcVersion?: string;
  publicOnly?: boolean;
  dryRun?: boolean;
};

export type InstallUnityPluginResult = {
  projectPath: string;
  manifestPath: string;
  dryRun: boolean;
  publicOnly: boolean;
  packagesUpdated: Record<string, string>;
  scopedRegistriesUpdated: boolean;
  lockCleaned: boolean;
};

export const installUnityPlugin = (options: InstallUnityPluginOptions): InstallUnityPluginResult => {
  const projectPath = resolve(options.projectPath);
  const manifestPath = join(projectPath, "Packages", "manifest.json");
  if (!existsSync(manifestPath)) {
    throw usageError(`${projectPath} is not a Unity project directory (missing Packages/manifest.json)`);
  }

  let manifest: UnityPackageManifest;
  try {
    const parsed = JSON.parse(readFileSync(manifestPath, "utf8"));
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      throw new Error("manifest root must be a JSON object");
    }
    manifest = parsed as UnityPackageManifest;
  } catch (error) {
    throw usageError(`failed to parse ${manifestPath}: ${(error as Error).message}`);
  }

  if (!manifest.dependencies || typeof manifest.dependencies !== "object" || Array.isArray(manifest.dependencies)) {
    manifest.dependencies = {};
  }
  const dependencies = manifest.dependencies;

  const publicVersion = options.publicVersion ?? DEFAULT_PUBLIC_PACKAGE;
  const privateVersion = options.privateVersion ?? DEFAULT_PRIVATE_PACKAGE;
  const webrtcVersion = options.webrtcVersion ?? DEFAULT_WEBRTC_PACKAGE;
  const publicOnly = Boolean(options.publicOnly);
  const dryRun = Boolean(options.dryRun);

  const packagesUpdated: Record<string, string> = {};
  const setDependency = (pkg: string, version: string) => {
    if (dependencies[pkg] !== version) {
      dependencies[pkg] = version;
      packagesUpdated[pkg] = version;
    }
  };

  setDependency("com.appmana.unity.public", publicVersion);
  if (!publicOnly) {
    setDependency("com.appmana.unity", privateVersion);
    setDependency("com.unity.webrtc", webrtcVersion);
  }

  for (const [pkg, minVersion] of Object.entries(REQUIRED_UNITY_DEPENDENCIES)) {
    const existing = dependencies[pkg];
    if (typeof existing !== "string" || !existing.trim() || isSemverLower(existing, minVersion)) {
      setDependency(pkg, minVersion);
    }
  }

  let scopedRegistriesUpdated = false;
  if (!Array.isArray(manifest.scopedRegistries)) {
    manifest.scopedRegistries = [];
  }
  const targetUrl = normalizeRegistryUrl(OPENUPM_REGISTRY_URL);
  let openUpmEntry = manifest.scopedRegistries.find(
    entry =>
      entry &&
      typeof entry === "object" &&
      ((typeof entry.url === "string" && normalizeRegistryUrl(entry.url) === targetUrl) ||
        (typeof entry.name === "string" && entry.name.trim().toLowerCase() === "openupm")),
  );

  if (!openUpmEntry) {
    openUpmEntry = {
      name: "OpenUPM",
      url: OPENUPM_REGISTRY_URL,
      scopes: [...OPENUPM_SCOPES],
    };
    manifest.scopedRegistries.push(openUpmEntry);
    scopedRegistriesUpdated = true;
  } else {
    if (!Array.isArray(openUpmEntry.scopes)) {
      openUpmEntry.scopes = [];
    }
    for (const scope of OPENUPM_SCOPES) {
      if (!openUpmEntry.scopes.includes(scope)) {
        openUpmEntry.scopes.push(scope);
        scopedRegistriesUpdated = true;
      }
    }
  }

  if (!dryRun) {
    writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + "\n", "utf8");
  }

  let lockCleaned = false;
  const lockPath = join(projectPath, "Packages", "packages-lock.json");
  if (existsSync(lockPath)) {
    try {
      const lock = JSON.parse(readFileSync(lockPath, "utf8"));
      const lockDeps = lock?.dependencies;
      if (lockDeps && typeof lockDeps === "object" && !Array.isArray(lockDeps)) {
        const lockTargets = publicOnly
          ? ["com.appmana.unity.public"]
          : ["com.appmana.unity", "com.appmana.unity.public", "com.unity.webrtc"];
        for (const pkg of lockTargets) {
          if (pkg in lockDeps) {
            delete lockDeps[pkg];
            lockCleaned = true;
          }
        }
        if (lockCleaned && !dryRun) {
          writeFileSync(lockPath, JSON.stringify(lock, null, 2) + "\n", "utf8");
        }
      }
    } catch {
      // Ignore malformed packages-lock.json; Unity regenerates it automatically.
    }
  }

  return {
    projectPath,
    manifestPath,
    dryRun,
    publicOnly,
    packagesUpdated,
    scopedRegistriesUpdated,
    lockCleaned,
  };
};

const runInstall = async (_context: CommandContext, parsed: ParsedCommand): Promise<InstallUnityPluginResult> => {
  const positionalPath = parsed.positionals[0];
  const optionPath = parsed.values["project-dir"] as string | undefined;
  if (positionalPath !== undefined && optionPath !== undefined) {
    throw usageError("specify the Unity project path either as a positional argument or with --project-dir, not both");
  }
  const projectPath = optionPath ?? positionalPath ?? ".";
  return installUnityPlugin({
    projectPath,
    publicVersion: String(parsed.values["public-version"] ?? DEFAULT_PUBLIC_PACKAGE),
    privateVersion: String(parsed.values["private-version"] ?? DEFAULT_PRIVATE_PACKAGE),
    webrtcVersion: String(parsed.values["webrtc-version"] ?? DEFAULT_WEBRTC_PACKAGE),
    publicOnly: Boolean(parsed.values["public-only"]),
    dryRun: Boolean(parsed.values["dry-run"]),
  });
};

export const unityCommands: CommandSpec[] = [
  {
    noun: "unity",
    verb: "install",
    summary: "Install the AppMana Unity plugin packages, OpenUPM scoped registries, and required dependencies into a Unity project's Packages/manifest.json.",
    positionals: [
      {
        name: "project-path",
        description: "Unity project directory containing Packages/manifest.json (default: current directory)",
      },
    ],
    options: {
      "project-dir": {
        type: "string",
        description: "Unity project directory containing Packages/manifest.json",
      },
      "public-version": {
        type: "string",
        description: "Git URL or version for com.appmana.unity.public",
        default: DEFAULT_PUBLIC_PACKAGE,
      },
      "private-version": {
        type: "string",
        description: "Git URL or version for com.appmana.unity",
        default: DEFAULT_PRIVATE_PACKAGE,
      },
      "webrtc-version": {
        type: "string",
        description: "Git URL or version for com.unity.webrtc",
        default: DEFAULT_WEBRTC_PACKAGE,
      },
      "public-only": {
        type: "boolean",
        description: "Install only com.appmana.unity.public and its required dependencies",
      },
      "dry-run": {
        type: "boolean",
        description: "Report planned changes without modifying Packages/manifest.json or packages-lock.json",
      },
    },
    run: runInstall,
  },
];
