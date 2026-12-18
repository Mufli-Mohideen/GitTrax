import { Alert } from '@mui/material'
import { Info } from 'lucide-react'
import { gh } from '../theme'

export function DemoDataNotice() {
  return (
    <Alert
      severity="info"
      icon={<Info size={18} />}
      sx={{
        mb: 3,
        bgcolor: gh.accent.subtle,
        color: 'text.primary',
        border: 1,
        borderColor: gh.accent.muted,
        '& .MuiAlert-icon': { color: 'primary.main' },
      }}
    >
      <strong>Demonstration data.</strong> All values are fictional sample data for a single
      developer. They are not research findings or validated model predictions.
    </Alert>
  )
}
