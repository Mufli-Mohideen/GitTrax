import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { GitHubConnectionContext, type ConnectionStatus } from './githubConnection'

const STORAGE_KEY = 'gittrax.github-connection'
const SIMULATED_DELAY_MS = 1200

function readInitialStatus(): ConnectionStatus {
  return localStorage.getItem(STORAGE_KEY) === 'disconnected' ? 'disconnected' : 'connected'
}

/**
 * Simulates a GitHub account connection. No OAuth flow or API request is made:
 * the prototype only toggles a local state so the connected and disconnected
 * experiences can be demonstrated.
 */
export function GitHubConnectionProvider({ children }: { children: ReactNode }) {
  const [status, setStatus] = useState<ConnectionStatus>(readInitialStatus)
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => {
    if (status !== 'connecting') {
      localStorage.setItem(STORAGE_KEY, status)
    }
  }, [status])

  useEffect(() => () => window.clearTimeout(timer.current), [])

  const connect = useCallback(() => {
    setStatus('connecting')
    timer.current = window.setTimeout(() => setStatus('connected'), SIMULATED_DELAY_MS)
  }, [])

  const disconnect = useCallback(() => {
    window.clearTimeout(timer.current)
    setStatus('disconnected')
  }, [])

  const value = useMemo(() => ({ status, connect, disconnect }), [status, connect, disconnect])

  return <GitHubConnectionContext value={value}>{children}</GitHubConnectionContext>
}
