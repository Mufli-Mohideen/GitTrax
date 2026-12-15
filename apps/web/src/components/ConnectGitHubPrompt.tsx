import { Typography } from '@mui/material'
import { Unplug } from 'lucide-react'
import { ConnectGitHubButton } from './ConnectGitHubButton'
import { EmptyState } from './EmptyState'

export function ConnectGitHubPrompt() {
  return (
    <EmptyState
      icon={Unplug}
      title="Connect your GitHub account"
      description={
        <>
          GitTrax builds your assessment from your own GitHub activity. Only you can view your
          analysis.
          <Typography component="span" variant="body2" sx={{ display: 'block', mt: 1 }}>
            In this prototype the connection is simulated — no data is requested from GitHub.
          </Typography>
        </>
      }
      action={<ConnectGitHubButton />}
    />
  )
}
