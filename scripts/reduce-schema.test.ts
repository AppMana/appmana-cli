import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { buildSchema, parse } from "graphql";
import { parse as parseYaml } from "yaml";
import { OPERATIONS_SNAPSHOT, SCHEMA_SNAPSHOT, reduceSchema, selectedRootFields } from "./reduce-schema";

const root = resolve(__dirname, "..");

describe("schema snapshot", () => {
  it("is what codegen and the generator read", () => {
    const codegen = parseYaml(readFileSync(resolve(root, "codegen.yml"), "utf8"));
    expect(codegen.schema).toEqual([`./${SCHEMA_SNAPSHOT}`]);
    expect(codegen.documents).toContain(`./${OPERATIONS_SNAPSHOT}/**/*.graphql`);
    expect(codegen.generates["src/__generated__/graphql.ts"].plugins).toEqual(["typescript-operations", "typed-document-node"]);
  });

  it("collects root fields through fragments and nested query fields", () => {
    const schema = buildSchema(`
      type Query { one: String two: String three: String four: String unused: String }
      type Mutation { five: Payload }
      type Payload { query: Query }
    `);
    const selected = selectedRootFields(schema, [...parse(`
      query a { one ...rest }
      fragment rest on Query { two ... on Query { three } }
      mutation b { five { query { four } } }
    `).definitions]);
    expect([...selected.get("Query")!].sort()).toEqual(["four", "one", "three", "two"]);
    expect([...selected.get("Mutation")!]).toEqual(["five"]);
  });

  it("keeps build resource fields and selected fields, and drops what neither reaches", () => {
    const schema = buildSchema(`
      type Query {
        readBuildNamespacedBuildProject(namespace: String!, name: String!, cluster: String!): BuildProject
        readBuildNamespacedBuildProjectMultiCluster(namespace: String!, name: String!, clusters: [String!]!): [BuildProject]
        listInternalThing(cluster: String!): Internal
        account: Account
      }
      type Mutation { createBuildEvent(input: InternalInput!): String deleteAccount: Boolean }
      type BuildProject { name: String }
      type Account { id: String }
      type Internal { secret: String }
      input InternalInput { value: String }
    `);
    const reduced = reduceSchema(schema, [...parse("query q { account { id } }").definitions]);
    expect(Object.keys(reduced.getQueryType()!.getFields()).sort()).toEqual(["account", "readBuildNamespacedBuildProject"]);
    expect(reduced.getMutationType()).toBeFalsy();
    expect(reduced.getType("Internal")).toBeUndefined();
    expect(reduced.getType("InternalInput")).toBeUndefined();
  });
});
