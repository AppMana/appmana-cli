import { parse } from "graphql";
import { parseTarget } from "../target";
import { runOperation } from "./manual";
import type { CommandSpec } from "./registry";

export const settingsStatusDocument = parse(`
  query ProjectSettingsSync($cluster: String!, $namespace: String!, $name: String!) {
    buildToStreamProjectSettingsSync(cluster: $cluster, namespace: $namespace, name: $name)
  }
`);
export const configureSettingsDocument = parse(`
  mutation ConfigureProjectSettingsSync($cluster: String!, $namespace: String!, $name: String!, $enable: Boolean!, $manageBuildProject: Boolean, $deployment: String) {
    buildToStreamConfigureProjectSettingsSync(cluster: $cluster, namespace: $namespace, name: $name, enable: $enable, manageBuildProject: $manageBuildProject, deployment: $deployment)
  }
`);

export const projectSettingsSyncCommands: CommandSpec[] = (["get", "enable", "disable"] as const).map(verb => ({
  noun: "project-settings-syncs",
  verb,
  summary: { get: "Read the project’s Git settings grant and reconciliation status.",
    enable: "Authorize settings from the project’s tracked Git branch.",
    disable: "Disconnect Git settings and keep the applied values." }[verb],
  positionals: [{ name: "project", required: true }],
  ...(verb === "enable" ? { options: {
    deployment: { type: "string" as const, description: "Also manage this existing StreamingDeployment" },
    "build-project": { type: "boolean" as const, description: "Manage the BuildProject (default true, use --no-build-project for deployment only)" },
  }} : {}),
  run: async (context, args) => {
    const { cluster, namespace, name } = parseTarget(args.positionals[0], context.config, context.global, { requireName: true });
    return runOperation(context, verb === "get" ? settingsStatusDocument : configureSettingsDocument, {
      cluster, namespace, name, ...(verb === "get" ? {} : {
        enable: verb === "enable", manageBuildProject: args.values["build-project"], deployment: args.values.deployment,
      }),
    });
  },
}));
