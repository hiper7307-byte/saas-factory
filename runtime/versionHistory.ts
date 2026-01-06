import fs from "fs";
import path from "path";
import crypto from "crypto";

type VersionRecord = {
  id: string;
  version: number;
  timestamp: string;
  ir: any;
};

const DATA_DIR = path.join(process.cwd(), ".saas-factory");
const VERSIONS_FILE = path.join(DATA_DIR, "versions.json");

let versions: VersionRecord[] = [];

// ---------- INIT ----------

function ensureStorage() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR);
  }

  if (fs.existsSync(VERSIONS_FILE)) {
    const raw = fs.readFileSync(VERSIONS_FILE, "utf-8");
    versions = JSON.parse(raw);
  } else {
    versions = [];
    fs.writeFileSync(VERSIONS_FILE, JSON.stringify(versions, null, 2));
  }
}

ensureStorage();

// ---------- API ----------

export function recordVersion(ir: any) {
  const record: VersionRecord = {
    id: crypto.randomUUID(),
    version: versions.length + 1,
    timestamp: new Date().toISOString(),
    ir,
  };

  versions.push(record);
  persist();
}

export function getVersionHistory() {
  return versions;
}

// ---------- INTERNAL ----------

function persist() {
  fs.writeFileSync(VERSIONS_FILE, JSON.stringify(versions, null, 2));
}
