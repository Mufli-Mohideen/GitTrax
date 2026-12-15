import { Alert } from '@mui/material'
import { Info } from 'lucide-react'

export function DemoDataNotice() {
  return (
    <Alert
      severity="info"
      icon={<Info size={18} />}
      sx={{
        mb: 3,
        bgcolor: '#f6f8fa',
        color: 'text.secondary',
        border: 1,
        borderColor: 'divider',
        '& .MuiAlert-icon': { color: 'text.secondary' },
      }}
    >
      <strong>Demonstration data.</strong> All values are fictional sample data for a single
      developer. They are not research findings or validated model predictions.
    </Alert>
  )
}
