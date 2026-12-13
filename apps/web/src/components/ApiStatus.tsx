import { useEffect, useState } from 'react'
import { getHealth, type HealthResponse } from '../api/health'

type Status =
  | { state: 'loading' }
  | { state: 'online'; health: HealthResponse }
  | { state: 'offline'; error: string }

export function ApiStatus() {
  const [status, setStatus] = useState<Status>({ state: 'loading' })

  useEffect(() => {
    const controller = new AbortController()

    getHealth(controller.signal)
      .then((health) => setStatus({ state: 'online', health }))
      .catch((error: unknown) => {
        if (controller.signal.aborted) return
        setStatus({
          state: 'offline',
          error: error instanceof Error ? error.message : 'Unknown error',
        })
      })

    return () => controller.abort()
  }, [])

  return (
    <section className="api-status" aria-live="polite">
      <span className={`api-status__dot api-status__dot--${status.state}`} />
      {status.state === 'loading' && <span>Checking API…</span>}
      {status.state === 'online' && (
        <span>
          {status.health.service} is {status.health.status.toLowerCase()} (v{status.health.version})
        </span>
      )}
      {status.state === 'offline' && <span>API unreachable: {status.error}</span>}
    </section>
  )
}
