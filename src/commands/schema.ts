import { inputTypes } from "../__generated__/input-types";
import { Kind, print } from "graphql";
import { usageError } from "../errors";
import type { CommandSpec } from "./registry";

export const schemaCommands: CommandSpec[] = [
  {
    noun: "schema", verb: "input",
    summary: "Describe an input object, scalar or enum from the bundled API schema, offline. Nested field types can be inspected with the same command.",
    positionals: [{ name: "type", required: true }],
    run: async (_context, parsed) => {
      const name = parsed.positionals[0].replace(/[!\[\]]/g, "");
      if (!Object.hasOwn(inputTypes, name)) throw usageError(`unknown input or enum type ${name}; run appmana schema list`);
      return { name, ...inputTypes[name], ...(inputTypes[name].kind === "scalar" ? {
        note: "Scalar input; the GraphQL schema does not describe nested fields. Server validation remains authoritative.",
      } : {}) };
    },
  },
  {
    noun: "schema", verb: "list", summary: "List bundled GraphQL input objects, scalars and enums, offline.",
    run: async () => Object.keys(inputTypes).sort(),
  },
  {
    noun: "schema", verb: "operation", summary: "Describe variables and input types for a generated operation, offline.",
    positionals: [{ name: "operation", required: true }],
    run: async (context, parsed) => {
      const name = parsed.positionals[0];
      const document = Object.hasOwn(context.documents, name) ? context.documents[name] : undefined;
      if (!document) throw usageError(`unknown operation ${name}; run appmana operation list`);
      const operation = document.definitions.find(node => node.kind === Kind.OPERATION_DEFINITION);
      if (!operation || operation.kind !== Kind.OPERATION_DEFINITION) throw usageError("document has no operation");
      return { name, kind: operation.operation, variables: operation.variableDefinitions?.map(variable => ({
        name: variable.variable.name.value, type: print(variable.type),
        required: variable.type.kind === Kind.NON_NULL_TYPE && !variable.defaultValue,
        ...(variable.defaultValue ? { defaultValue: print(variable.defaultValue) } : {}),
      })) ?? [] };
    },
  },
];
