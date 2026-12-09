import { stringify } from "yaml";
import type { OutputFormat } from "./config";

type Row = Record<string, unknown>;

const isObject = (value: unknown): value is Row => typeof value === "object" && value !== null && !Array.isArray(value);

/** Kubernetes objects and lists render as `kubectl get` style rows. */
const kubernetesRows = (value: unknown): Row[] | undefined => {
  if (!isObject(value)) return undefined;
  if (Array.isArray(value.items) && (value.items as unknown[]).every(isObject)) {
    const rows = (value.items as Row[]).map(kubernetesRow).filter((row): row is Row => row !== undefined);
    return rows.length === (value.items as unknown[]).length ? rows : undefined;
  }
  const row = kubernetesRow(value);
  return row ? [row] : undefined;
};

const kubernetesRow = (value: Row): Row | undefined => {
  const metadata = value.metadata;
  if (!isObject(metadata) || typeof metadata.name !== "string") return undefined;
  const status = isObject(value.status) ? value.status : {};
  return {
    NAMESPACE: metadata.namespace ?? "",
    NAME: metadata.name,
    PHASE: status.phase ?? "",
    AGE: typeof metadata.creationTimestamp === "string" ? age(metadata.creationTimestamp) : "",
  };
};

export const age = (timestamp: string, now = Date.now()): string => {
  const seconds = Math.max(0, Math.floor((now - Date.parse(timestamp)) / 1000));
  if (seconds < 60) return `${seconds}s`;
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h`;
  return `${Math.floor(seconds / 86400)}d`;
};

const cell = (value: unknown): string =>
  value === undefined || value === null ? "" : typeof value === "object" ? JSON.stringify(value) : String(value);

export const table = (rows: Row[]): string => {
  if (rows.length === 0) return "";
  const columns = [...new Set(rows.flatMap((row) => Object.keys(row)))];
  const widths = columns.map((column) => Math.max(column.length, ...rows.map((row) => cell(row[column]).length)));
  const line = (values: string[]) => values.map((value, index) => value.padEnd(widths[index])).join("  ").trimEnd();
  return [line(columns), ...rows.map((row) => line(columns.map((column) => cell(row[column]))))].join("\n");
};

export const names = (value: unknown): string[] => {
  const rows = kubernetesRows(value);
  return rows ? rows.map((row) => String(row.NAME)) : [];
};

export const format = (value: unknown, output: OutputFormat, options: { quiet?: boolean } = {}): string => {
  if (options.quiet) return names(value).join("\n");
  if (value === undefined) return "";
  if (output === "yaml") return stringify(value).trimEnd();
  if (output === "table") {
    const rows = kubernetesRows(value);
    if (rows) return table(rows);
    if (Array.isArray(value) && value.every(isObject)) return table(value as Row[]);
    if (isObject(value)) return table([value]);
  }
  return JSON.stringify(value, null, 2);
};
