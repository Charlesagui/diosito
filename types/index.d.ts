export type Comment = string | null

declare module 'claude-code' {
  interface PluginState {
    escarcha: { comment: Comment; isMuted: boolean }
  }
}
