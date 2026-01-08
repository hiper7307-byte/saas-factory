export interface AppMeta {
  appId: string
  name: string
  createdAt: string
}

export interface VersionMeta {
  versionId: string
  createdAt: string
  hash: string
}

export type AppIR = any

export interface AppStore {
  listApps(): AppMeta[]
  getApp(appId: string): AppMeta | null

  listVersions(appId: string): VersionMeta[]
  loadVersion(appId: string, versionId: string): AppIR

  appendVersion(appId: string, ir: AppIR): VersionMeta
}
