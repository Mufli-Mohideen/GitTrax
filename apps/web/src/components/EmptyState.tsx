import type { ReactNode } from 'react'
import { Box, Paper, Typography } from '@mui/material'
import type { LucideIcon } from 'lucide-react'

interface EmptyStateProps {
  icon: LucideIcon
  title: string
  description: ReactNode
  action?: ReactNode
}

export function EmptyState({ icon: Icon, title, description, action }: EmptyStateProps) {
  return (
    <Paper
      variant="outlined"
      sx={{ py: 8, px: 3, textAlign: 'center', borderStyle: 'dashed', bgcolor: 'transparent' }}
    >
      <Box sx={{ color: 'text.secondary', mb: 1.5 }}>
        <Icon size={28} />
      </Box>
      <Typography variant="h3">{title}</Typography>
      <Typography color="text.secondary" sx={{ mt: 0.75, maxWidth: 460, mx: 'auto' }}>
        {description}
      </Typography>
      {action && <Box sx={{ mt: 3 }}>{action}</Box>}
    </Paper>
  )
}
