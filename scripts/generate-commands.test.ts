import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { buildSchema } from "graphql";
import { generateCrdCommands, kebab, loadSchema, plural, renderCommandsModule, renderInputTypes, selectionFor, websiteOperations } from "./generate-commands";

const root = resolve(__dirname, "..");
const schema = loadSchema(resolve(root, "schema/schema.graphql"));

describe("command generation from the website schema", () => {
  const { commands, documents } = generateCrdCommands(schema);

  it("generates operation sources before compiling typed documents", () => {
    const { scripts } = JSON.parse(readFileSync(resolve(root, "package.json"), "utf8"));
    const stages = scripts.generate.split(" && ");
    expect(stages[0]).toContain("scripts/generate-commands.ts");
    expect(stages[1]).toContain("graphql-codegen");
  });

  it("names nouns from kinds", () => {
    expect(plural(kebab("BuildProject"))).toBe("build-projects");
    expect(plural(kebab("WorkspaceAccess"))).toBe("workspace-accesses");
    expect(plural(kebab("ArtifactAlias"))).toBe("artifact-aliases");
  });

  it("discovers publication and future build resource kinds without a second allowlist", () => {
    const future = buildSchema(`
      type Query { readBuildNamespacedArtifactPublication(namespace: String!, name: String!, cluster: String!): ArtifactPublication!
        listBuildNamespacedFutureResource(namespace: String!, cluster: String!): FutureResourceList! }
      type Mutation { createBuildNamespacedArtifactPublication(namespace: String!, input: PublicationInput!, cluster: String!): ArtifactPublication!
        createBuildEvent(input: String!): String! }
      input PublicationInput { name: String! }
      type ArtifactPublication { name: String! }
      type FutureResourceList { items: [FutureResource!]! }
      type FutureResource { spec: UnpredictableTypeName! }
      type UnpredictableTypeName { projectRef: ProjectRef! }
      type ProjectRef { name: String! }
    `);
    const result = generateCrdCommands(future);
    expect(result.commands.map(command => `${command.noun} ${command.verb}`)).toEqual([
      "artifact-publications get", "future-resources list", "artifact-publications create",
    ]);
    expect(result.commands.find(command => command.noun === "future-resources")?.projectFilter).toBe(true);
    expect(result.documents.cliCreateBuildNamespacedArtifactPublication).toContain("$input: PublicationInput!");
  });

  it("derives one command per CRD root field with the field's own arguments", () => {
    const patch = commands.find((command) => command.kind === "StreamingDeployment" && command.verb === "patch" && !command.subresource)!;
    expect(patch.field).toBe("patchBuildNamespacedStreamingDeployment");
    expect(patch.arguments.map((argument) => [argument.name, argument.role, argument.required])).toEqual([
      ["namespace", "namespace", true], ["name", "name", true], ["pretty", "flag", false], ["dryRun", "flag", false],
      ["fieldManager", "flag", false], ["fieldValidation", "flag", false], ["force", "flag", false], ["input", "input", true], ["cluster", "cluster", true],
    ]);
    const list = commands.find((command) => command.kind === "BuildRequest" && command.verb === "list" && command.scope === "namespaced")!;
    expect(list.projectFilter).toBe(true);
    expect(commands.find(command => command.kind === "StreamingDeployment" && command.verb === "list")!.projectFilter).toBe(true);
    expect(commands.find((command) => command.kind === "BuildProject" && command.verb === "list" && command.scope === "namespaced")!.projectFilter).toBeUndefined();
    expect(commands.filter((command) => command.kind === "ArtifactRoute").every((command) => command.scope === "cluster")).toBe(true);
    expect(commands.some((command) => command.field.endsWith("MultiCluster"))).toBe(false);
  });

  it("writes operations whose selection covers the object without arguments or cycles", () => {
    const read = documents.cliReadBuildNamespacedBuildProject;
    expect(read).toContain("query cliReadBuildNamespacedBuildProject($namespace: String!, $name: String!, $pretty: String, $resourceVersion: String, $cluster: String!)");
    expect(read).toMatch(/spec \{[\s\S]*targets \{\s*linux\s*webgl\s*windows/);
    expect(read).toContain("metadata {");
    const metadata = schema.getType("machineryPkgApisMetaV1ObjectMeta")!;
    expect(selectionFor(metadata as any)).toContain("managedFields");
  });

  it("matches the committed generated module, so a schema change fails until regenerated", () => {
    expect(readFileSync(resolve(root, "src/__generated__/input-types.ts"), "utf8")).toBe(renderInputTypes(schema));
    const operations = websiteOperations(resolve(root, "schema/operations"), schema);
    expect(operations.find((operation) => operation.name === "updateArtifactInfo")?.variables.find(v => v.name === "artifactInfo")?.json).toBe(true);
    expect(operations.find((operation) => operation.name === "getAllDeployments")?.variables.find(v => v.name === "clusters")?.json).toBe(true);
    expect(readFileSync(resolve(root, "src/__generated__/commands.ts"), "utf8")).toBe(renderCommandsModule(commands, operations));
    for (const [operation, document] of Object.entries(documents)) {
      expect(readFileSync(resolve(root, "graphql/crd", `${kebab(operation.slice(3))}.graphql`), "utf8")).toBe(document + "\n");
    }
  });

  it("derives nested fields, enums, descriptions and defaults without guessing input shapes", () => {
    const source = buildSchema('type Query { q(input: Parent): String } enum Mode { FAST SLOW } input Child { value: String! } input Parent { "child description" child: Child! count: Int! = 4 mode: Mode children: [Child!] }');
    const rendered = renderInputTypes(source);
    expect(rendered).toContain('"type": "[Child!]"');
    expect(rendered).toContain('"description": "child description"');
    expect(rendered).toContain('"defaultValue": 4');
    expect(rendered).toContain('"name": "FAST"');
    expect(rendered).toContain('"required": false');
  });
});
