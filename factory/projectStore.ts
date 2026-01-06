import crypto from "crypto";
import type { Project, ProjectApp } from "./project.js";

const projects: Project[] = [];

export function createProject(name: string): Project {
  const project: Project = {
    id: crypto.randomUUID(),
    name,
    apps: [],
  };
  projects.push(project);
  return project;
}

export function createProjectApp(
  project: Project,
  name: string,
  blueprint: any
): ProjectApp {
  const app: ProjectApp = {
    id: crypto.randomUUID(),
    name,
    blueprint,
  };
  project.apps.push(app);
  return app;
}

export function getProjects(): Project[] {
  return projects;
}
