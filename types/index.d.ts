export type Comment = string | null

declare module 'claude-code' {
  interface PluginState {
    diosito: { comment: Comment; isMuted: boolean }
  }
}
