/**
 * Derive the CLI's command tree from the website's GraphQL schema, as
 * snapshotted in schema/ by scripts/refresh-snapshot.ts.
 *
 * Every CRD root field becomes one operation document under graphql/crd and
 * one command entry in src/__generated__/commands.ts; every hand-written
 * website operation is recorded with its variables so commands/operation-table
 * can expose it as a noun and verb without restating its arguments.
 */
import { mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import {
  buildSchema,
  getNamedType,
  isEnumType,
  isInputObjectType,
  isInterfaceType,
  isLeafType,
  isNonNullType,
  isObjectType,
  isScalarType,
  isUnionType,
  parse,
  print,
  Kind,
  type GraphQLField,
  type GraphQLNamedType,
  type GraphQLObjectType,
  type GraphQLOutputType,
  type GraphQLSchema,
} from "graphql";

export const CRD_FIELD = /^(?<op>list|read|create|patch|replace|delete)Build(?<collection>Collection)?(?<namespaced>Namespaced)?(?<kind>[A-Z][A-Za-z]+?)(?<status>Status)?(?<all>ForAllNamespaces)?$/;
const VERBS: Record<string, string> = { list: "list", read: "get", create: "create", patch: "patch", replace: "replace", delete: "delete" };
const SHORT_ALIASES: Record<string, string[]> = {
  BuildProject: ["bp"], BuildRequest: ["br"], BuildArtifact: ["ba"], StreamingDeployment: ["sd"], WorkspaceClaim: ["wc"],
  WorkspaceMember: ["wm"], SourceCredentialBinding: ["scb"], LegacyMigration: ["lm"], ArtifactAlias: ["aa"],
};
const MAX_DEPTH = 10;

export type ArgumentRole = "namespace" | "name" | "cluster" | "input" | "flag";
export type GeneratedArgument = { name: string; type: string; required: boolean; role: ArgumentRole; description?: string; json?: boolean };
export type GeneratedCommand = {
  kind: string;
  noun: string;
  aliases: string[];
  verb: string;
  operation: string;
  field: string;
  scope: "namespaced" | "cluster" | "all-namespaces";
  subresource?: "status";
  collection?: boolean;
  arguments: GeneratedArgument[];
  projectFilter?: boolean;
  summary: string;
};
export type WebsiteOperation = { name: string; kind: "query" | "mutation" | "subscription"; variables: GeneratedArgument[] };

export const kebab = (value: string) => value.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
export const plural = (kebabKind: string) => (kebabKind.endsWith("s") ? `${kebabKind}es` : kebabKind.endsWith("y") ? `${kebabKind.slice(0, -1)}ies` : `${kebabKind}s`);
const operationName = (field: string) => `cli${field[0].toUpperCase()}${field.slice(1)}`;
const documentExport = (operation: string) => `${operation[0].toUpperCase()}${operation.slice(1)}Document`;

const roleOf = (name: string): ArgumentRole =>
  name === "namespace" ? "namespace" : name === "name" ? "name" : name === "cluster" ? "cluster" : name === "input" ? "input" : "flag";

/** A selection set covering every field reachable without arguments, cycle-guarded and depth-bounded. */
export const selectionFor = (type: GraphQLOutputType, depth = 0, ancestors: Set<string> = new Set()): string => {
  const named = getNamedType(type) as GraphQLNamedType;
  if (isLeafType(named)) return "";
  if (depth >= MAX_DEPTH || ancestors.has(named.name)) return " { __typename }";
  const branch = new Set(ancestors).add(named.name);
  if (isUnionType(named) || isInterfaceType(named)) {
    const members = isUnionType(named) ? named.getTypes() : [];
    return ` { __typename${members.map((member) => ` ... on ${member.name}${selectionFor(member, depth + 1, branch)}`).join("")} }`;
  }
  const fields = Object.values((named as GraphQLObjectType).getFields())
    .filter((field) => field.args.every((argument) => !isNonNullType(argument.type)))
    .map((field) => `${field.name}${selectionFor(field.type, depth + 1, branch)}`);
  return fields.length ? ` { ${fields.join(" ")} }` : " { __typename }";
};

const argumentsOf = (field: GraphQLField<unknown, unknown>): GeneratedArgument[] =>
  field.args.map((argument) => ({
    name: argument.name, type: String(argument.type), required: isNonNullType(argument.type), role: roleOf(argument.name),
    ...(argument.description ? { description: argument.description.split("\n")[0].slice(0, 140) } : {}),
  }));

const hasProjectRef = (schema: GraphQLSchema, kind: string): boolean => {
  const resource = schema.getType(kind);
  if (!isObjectType(resource)) return false;
  const field = resource.getFields().spec;
  const spec = field && getNamedType(field.type);
  return isObjectType(spec) && "projectRef" in spec.getFields();
};

export const generateCrdCommands = (schema: GraphQLSchema): { commands: GeneratedCommand[]; documents: Record<string, string> } => {
  const commands: GeneratedCommand[] = [];
  const documents: Record<string, string> = {};
  for (const root of [schema.getQueryType(), schema.getMutationType()]) {
    if (!root) continue;
    const operationKind = root === schema.getQueryType() ? "query" : "mutation";
    for (const field of Object.values(root.getFields())) {
      if (field.name.endsWith("MultiCluster")) continue;
      const match = CRD_FIELD.exec(field.name);
      if (!match?.groups) continue;
      const { op, kind, collection, namespaced, status, all } = match.groups;
      const args = argumentsOf(field);
      // The shared schema also has database mutations such as createBuildEvent.
      // Build-resource APIs carry cluster routing; do not misclassify database
      // operations merely because their names begin with the same prefix.
      if (!args.some(argument => argument.role === "cluster")) continue;
      const variables = args.map((argument) => `$${argument.name}: ${argument.type}`).join(", ");
      const passed = args.map((argument) => `${argument.name}: $${argument.name}`).join(", ");
      const operation = operationName(field.name);
      documents[operation] = print(parse(
        `${operationKind} ${operation}(${variables}) { ${field.name}(${passed})${selectionFor(field.type)} }`,
      ));
      const noun = plural(kebab(kind));
      commands.push({
        kind, noun, aliases: [kebab(kind), kind.toLowerCase(), ...(SHORT_ALIASES[kind] ?? [])],
        verb: VERBS[op], operation, field: field.name,
        scope: all ? "all-namespaces" : namespaced ? "namespaced" : "cluster",
        ...(status ? { subresource: "status" as const } : {}),
        ...(collection ? { collection: true } : {}),
        arguments: args,
        ...(op === "list" && hasProjectRef(schema, kind) ? { projectFilter: true } : {}),
        summary: field.description?.split("\n")[0] ?? `${VERBS[op]} ${kind}`,
      });
    }
  }
  return { commands, documents };
};

const listGraphqlFiles = (directory: string): string[] =>
  readdirSync(directory, { withFileTypes: true }).flatMap((entry) =>
    entry.isDirectory() ? listGraphqlFiles(join(directory, entry.name)) : entry.name.endsWith(".graphql") ? [join(directory, entry.name)] : []);

export const websiteOperations = (documentsDirectory: string, schema: GraphQLSchema): WebsiteOperation[] =>
  listGraphqlFiles(documentsDirectory).flatMap((file) =>
    parse(readFileSync(file, "utf8")).definitions.flatMap((definition) =>
      definition.kind === Kind.OPERATION_DEFINITION && definition.name
        ? [{
          name: definition.name.value, kind: definition.operation,
          variables: (definition.variableDefinitions ?? []).map((variable) => ({
            name: variable.variable.name.value, type: print(variable.type), required: variable.type.kind === Kind.NON_NULL_TYPE && !variable.defaultValue,
            role: roleOf(variable.variable.name.value),
            ...((print(variable.type).includes("[") || print(variable.type).replace(/!/g, "") === "JSON" ||
              isInputObjectType(schema.getType(print(variable.type).replace(/[!\[\]]/g, "")))) ? { json: true } : {}),
          })),
        }]
        : [])).sort((a, b) => a.name.localeCompare(b.name));

export const loadSchema = (schemaFile: string): GraphQLSchema =>
  buildSchema(readFileSync(schemaFile, "utf8"), { assumeValidSDL: true });

/** Offline input documentation from the same schema, without a parallel field registry. */
export const renderInputTypes = (schema: GraphQLSchema): string => {
  const types = Object.fromEntries(Object.values(schema.getTypeMap())
    .filter(type => !type.name.startsWith("__") && (isInputObjectType(type) || isEnumType(type) || isScalarType(type)))
    .sort((a, b) => a.name.localeCompare(b.name))
    .map(type => [type.name, {
      kind: isInputObjectType(type) ? "input" : isEnumType(type) ? "enum" : "scalar",
      ...(type.description ? { description: type.description } : {}),
      ...(isInputObjectType(type) ? { fields: Object.values(type.getFields()).map(field => ({
        name: field.name, type: String(field.type), required: isNonNullType(field.type) && field.defaultValue === undefined,
        ...(field.description ? { description: field.description } : {}),
        ...(field.defaultValue !== undefined ? { defaultValue: field.defaultValue } : {}),
      })) } : isEnumType(type) ? { values: type.getValues().map(value => ({
        name: value.name, ...(value.description ? { description: value.description } : {}),
      })) } : {}),
    }]));
  return '// Generated from the GraphQL schema; do not edit.\n' +
    'export type InputType = { kind: string; description?: string; fields?: { name: string; type: string; required: boolean; description?: string; defaultValue?: unknown }[]; values?: { name: string; description?: string }[] };\n' +
    `export const inputTypes: Record<string, InputType> = ${JSON.stringify(types, null, 2)};\n`;
};

export const renderCommandsModule = (commands: GeneratedCommand[], operations: WebsiteOperation[]): string => {
  const exports = [...commands.map((command) => documentExport(command.operation)), ...operations.map((operation) => documentExport(operation.name))]
    .sort();
  return [
    "// Generated by scripts/generate-commands.ts from the website GraphQL schema; do not edit.",
    "/* eslint-disable */",
    "import type { DocumentNode } from \"graphql\";",
    `import { ${exports.join(", ")} } from "./graphql";`,
    "",
    "export type ArgumentRole = \"namespace\" | \"name\" | \"cluster\" | \"input\" | \"flag\";",
    "export type GeneratedArgument = { name: string; type: string; required: boolean; role: ArgumentRole; description?: string; json?: boolean };",
    "export type GeneratedCommand = { kind: string; noun: string; aliases: string[]; verb: string; operation: string; field: string; scope: \"namespaced\" | \"cluster\" | \"all-namespaces\"; subresource?: \"status\"; collection?: boolean; arguments: GeneratedArgument[]; projectFilter?: boolean; summary: string };",
    "export type WebsiteOperation = { name: string; kind: \"query\" | \"mutation\" | \"subscription\"; variables: GeneratedArgument[] };",
    "",
    `export const generatedCommands: GeneratedCommand[] = ${JSON.stringify(commands, null, 2)};`,
    "",
    `export const websiteOperations: WebsiteOperation[] = ${JSON.stringify(operations, null, 2)};`,
    "",
    "/** Every operation document by name: the CRD ones generated here and the website's own. */",
    "export const documents: Record<string, DocumentNode> = {",
    ...commands.map((command) => `  ${command.operation}: ${documentExport(command.operation)},`),
    ...operations.map((operation) => `  ${operation.name}: ${documentExport(operation.name)},`),
    "};",
    "",
  ].join("\n");
};

export const generate = (root = resolve(__dirname, "..")): { commands: GeneratedCommand[]; operations: WebsiteOperation[] } => {
  const schema = loadSchema(resolve(root, "schema/schema.graphql"));
  const { commands, documents } = generateCrdCommands(schema);
  const operations = websiteOperations(resolve(root, "schema/operations"), schema);
  const crdDirectory = join(root, "graphql", "crd");
  rmSync(crdDirectory, { recursive: true, force: true });
  mkdirSync(crdDirectory, { recursive: true });
  for (const [operation, document] of Object.entries(documents)) writeFileSync(join(crdDirectory, `${kebab(operation.slice(3))}.graphql`), document + "\n");
  mkdirSync(join(root, "src", "__generated__"), { recursive: true });
  writeFileSync(join(root, "src", "__generated__", "commands.ts"), renderCommandsModule(commands, operations));
  writeFileSync(join(root, "src", "__generated__", "input-types.ts"), renderInputTypes(schema));
  return { commands, operations };
};

if (require.main === module) {
  const { commands, operations } = generate();
  console.log(`generated ${commands.length} CRD commands and recorded ${operations.length} website operations`);
}
