import { createContext, useContext } from 'react'

export type ConnectionStatus = 'connected' | 'connecting' | 'disconnected'

export interface GitHubConnectionState {
  status: ConnectionStatus
  connect: () => void
  disconnect: () => void
}

export const GitHubConnectionContext = createContext<GitHubConnectionState | null>(null)

export function useGitHubConnection(): GitHubConnectionState {
  const context = useContext(GitHubConnectionContext)
  if (!context) {
    throw new Error('useGitHubConnection must be used within a GitHubConnectionProvider')
  }
  return context
}
