import type { ApplicationIR } from "../ir/index.js";

export type ProjectApp = {
  id: string;
  name: string;
  blueprint: any;
  ir?: ApplicationIR;
};

export type Project = {
  id: string;
  name: string;
  apps: ProjectApp[];
};
