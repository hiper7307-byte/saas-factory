import crypto from "crypto";
import type { ApplicationIR } from "../ir/index.js";

export type VersionRecord = {
  id: string;
  version: number;
  ir: ApplicationIR;
};

const appVersions = new Map<string, VersionRecord[]>();

export function recordVersion(appId: string, ir: ApplicationIR) {
  const list = appVersions.get(appId) ?? [];
  const record: VersionRecord = {
    id: crypto.randomUUID(),
    version: list.length + 1,
    ir,
  };
  list.push(record);
  appVersions.set(appId, list);
}

export function getVersionHistory(appId: string): VersionRecord[] {
  return appVersions.get(appId) ?? [];
}
