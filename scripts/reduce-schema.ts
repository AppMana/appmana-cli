/** The website schema reduced to the root fields the CLI calls; see refresh-snapshot.ts. */
import { MapperKind, mapSchema, pruneSchema } from "@graphql-tools/utils";
import { Kind, TypeInfo, visit, visitWithTypeInfo, type DefinitionNode, type GraphQLObjectType, type GraphQLSchema } from "graphql";
import { CRD_FIELD } from "./generate-commands";

export const SCHEMA_SNAPSHOT = "schema/schema.graphql";
export const OPERATIONS_SNAPSHOT = "schema/operations";

/** Fields of each root type that the documents select anywhere, including a nested `query` field. */
export const selectedRootFields = (schema: GraphQLSchema, definitions: DefinitionNode[]): Map<string, Set<string>> => {
  const roots = [schema.getQueryType(), schema.getMutationType(), schema.getSubscriptionType()].flatMap((type) => (type ? [type.name] : []));
  const selected = new Map(roots.map((name) => [name, new Set<string>()]));
  const typeInfo = new TypeInfo(schema);
  visit({ kind: Kind.DOCUMENT, definitions }, visitWithTypeInfo(typeInfo, {
    Field(node) {
      const parent = typeInfo.getParentType();
      if (parent) selected.get(parent.name)?.add(node.name.value);
    },
  }));
  return selected;
};

/** The schema reduced to the CLI's root fields and the types they reach. */
export const reduceSchema = (schema: GraphQLSchema, definitions: DefinitionNode[]): GraphQLSchema => {
  const selected = selectedRootFields(schema, definitions);
  const reduced = mapSchema(schema, {
    [MapperKind.ROOT_FIELD]: (field, fieldName, typeName) => {
      const crd = !fieldName.endsWith("MultiCluster") && CRD_FIELD.test(fieldName) && field.args?.cluster !== undefined;
      // A root type that implements an interface (Query implements Node) keeps the interface's fields.
      const required = (schema.getType(typeName) as GraphQLObjectType).getInterfaces().some((face) => fieldName in face.getFields());
      return crd || required || selected.get(typeName)!.has(fieldName) ? field : null;
    },
  });
  return pruneSchema(reduced);
};
