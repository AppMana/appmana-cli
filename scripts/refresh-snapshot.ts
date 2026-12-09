/**
 * Refresh the GraphQL snapshot the CLI generates from, out of an AppMana
 * monorepo checkout (default: the checkout this repository is a submodule of,
 * at appmana-cli/src).
 *
 * The snapshot is the website's schema reduced to what the CLI calls: the
 * build.appmana.com resource root fields that become generated commands and
 * the root fields the website's own operation documents select. Every type
 * neither reaches is dropped. It also copies the website's operation documents
 * and its recorded Unity package defaults.
 *
 *   yarn refresh-snapshot [<monorepo root>] && yarn generate
 */
import { copyFileSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { loadSchemaSync } from "@graphql-tools/load";
import { GraphQLFileLoader } from "@graphql-tools/graphql-file-loader";
import { CodeFileLoader } from "@graphql-tools/code-file-loader";
import { printSchemaWithDirectives } from "@graphql-tools/utils";
import { parse } from "graphql";
import { parse as parseYaml } from "yaml";
import { OPERATIONS_SNAPSHOT, SCHEMA_SNAPSHOT, reduceSchema } from "./reduce-schema";

const WEBSITE_OPERATIONS = "appmana-website/src/graphql";
const WEBSITE_CLIENT = "../appmana-website/src/__generated__/client.ts";
const UNITY_PACKAGE_RELEASES = "appmana-website/src/lib/build-to-stream/unity-package-releases.generated.ts";
const CLI_UNITY_PACKAGE_RELEASES = "src/commands/unity-package-releases.generated.ts";

const listGraphqlFiles = (directory: string): string[] =>
  readdirSync(directory, { withFileTypes: true }).flatMap((entry) =>
    entry.isDirectory() ? listGraphqlFiles(join(directory, entry.name)) : entry.name.endsWith(".graphql") ? [join(directory, entry.name)] : []);

/** The schema sources of the website's codegen.yml, relative to the monorepo root. */
export const websiteSchemaSources = (monorepo: string): string[] => {
  const codegen = parseYaml(readFileSync(join(monorepo, "codegen.yml"), "utf8"));
  const documents = codegen.generates?.[WEBSITE_CLIENT]?.documents as string[] | undefined;
  if (!documents?.includes(`../${WEBSITE_OPERATIONS}/**/*.{graphql,tsx,ts}`)) {
    throw new Error(`the website's codegen no longer reads its operations from ${WEBSITE_OPERATIONS}; update refresh-snapshot`);
  }
  return (codegen.schema as string[]).map((source) => source.replace(/^(\.\.\/)+/, ""));
};

export const refreshSnapshot = (monorepo: string, root = resolve(__dirname, "..")) => {
  const sources = websiteSchemaSources(monorepo).map((source) => join(monorepo, source));
  const schema = loadSchemaSync(sources, {
    loaders: [new GraphQLFileLoader(), new CodeFileLoader({ pluckConfig: { globalGqlIdentifierName: "gql", gqlMagicComment: "__never__" } })],
    assumeValidSDL: true,
  });

  const operationsSource = join(monorepo, WEBSITE_OPERATIONS);
  const operationFiles = listGraphqlFiles(operationsSource);
  const definitions = operationFiles.flatMap((file) => [...parse(readFileSync(file, "utf8")).definitions]);

  const snapshot = join(root, SCHEMA_SNAPSHOT);
  mkdirSync(dirname(snapshot), { recursive: true });
  writeFileSync(snapshot, `# Snapshot of the AppMana website GraphQL schema, reduced to what the CLI calls.\n# Refreshed by scripts/refresh-snapshot.ts; do not edit.\n${printSchemaWithDirectives(reduceSchema(schema, definitions))}\n`);

  const operationsSnapshot = join(root, OPERATIONS_SNAPSHOT);
  rmSync(operationsSnapshot, { recursive: true, force: true });
  for (const file of operationFiles) {
    const target = join(operationsSnapshot, relative(operationsSource, file));
    mkdirSync(dirname(target), { recursive: true });
    copyFileSync(file, target);
  }

  copyFileSync(join(monorepo, UNITY_PACKAGE_RELEASES), join(root, CLI_UNITY_PACKAGE_RELEASES));
  return { sources, operations: operationFiles.length };
};

if (require.main === module) {
  const monorepo = resolve(process.argv[2] ?? resolve(__dirname, "../../.."));
  const { sources, operations } = refreshSnapshot(monorepo);
  console.log(`snapshot from ${sources.length} schema sources and ${operations} operation documents in ${monorepo}`);
}
