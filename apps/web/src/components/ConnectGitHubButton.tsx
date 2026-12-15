import { Button, CircularProgress } from '@mui/material'
import { GitBranch } from 'lucide-react'
import { useGitHubConnection } from '../context/githubConnection'

export function ConnectGitHubButton() {
  const { status, connect } = useGitHubConnection()
  const connecting = status === 'connecting'

  return (
    <Button
      variant="contained"
      onClick={connect}
      disabled={connecting}
      startIcon={connecting ? <CircularProgress size={16} color="inherit" /> : <GitBranch size={16} />}
    >
      {connecting ? 'Connecting…' : 'Connect GitHub account'}
    </Button>
  )
}
