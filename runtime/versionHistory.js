import crypto from "crypto";
const appVersions = new Map();
export function recordVersion(appId, ir) {
    const list = appVersions.get(appId) ?? [];
    const record = {
        id: crypto.randomUUID(),
        version: list.length + 1,
        ir,
    };
    list.push(record);
    appVersions.set(appId, list);
}
export function getVersionHistory(appId) {
    return appVersions.get(appId) ?? [];
}
