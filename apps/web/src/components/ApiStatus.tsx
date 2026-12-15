import { useEffect, useState } from 'react'
import { Box, Stack, Typography } from '@mui/material'
import { getHealth, type HealthResponse } from '../api/health'

type Status =
  | { state: 'loading' }
  | { state: 'online'; health: HealthResponse }
  | { state: 'offline' }

const dotColor = { loading: 'text.disabled', online: 'success.main', offline: 'error.main' }

/** Shows whether the local GitTrax API (apps/api) is reachable. */
export function ApiStatus() {
  const [status, setStatus] = useState<Status>({ state: 'loading' })

  useEffect(() => {
    const controller = new AbortController()
    getHealth(controller.signal)
      .then((health) => setStatus({ state: 'online', health }))
      .catch(() => {
        if (!controller.signal.aborted) setStatus({ state: 'offline' })
      })
    return () => controller.abort()
  }, [])

  return (
    <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }} aria-live="polite">
      <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: dotColor[status.state] }} />
      <Typography variant="body2" color="text.secondary">
        {status.state === 'loading' && 'Checking local API…'}
        {status.state === 'online' &&
          `${status.health.service} is ${status.health.status.toLowerCase()} (v${status.health.version})`}
        {status.state === 'offline' && 'Local API is not running. The prototype uses local demonstration data.'}
      </Typography>
    </Stack>
  )
}
