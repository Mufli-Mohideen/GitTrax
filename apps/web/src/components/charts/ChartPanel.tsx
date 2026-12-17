import type { ReactNode } from 'react'
import { Box, Paper, Stack, Typography } from '@mui/material'

interface ChartPanelProps {
  title: string
  description: string
  summary?: { value: string; label: string }
  children: ReactNode
}

export function ChartPanel({ title, description, summary, children }: ChartPanelProps) {
  return (
    <Paper variant="outlined" component="figure" sx={{ m: 0, p: { xs: 2, sm: 2.5 }, minWidth: 0 }}>
      <Stack direction="row" spacing={2} sx={{ justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
        <Box component="figcaption">
          <Typography variant="h4">{title}</Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
            {description}
          </Typography>
        </Box>
        {summary && (
          <Box sx={{ textAlign: 'right', flexShrink: 0 }}>
            <Typography sx={{ fontSize: '1.25rem', fontWeight: 600, lineHeight: 1.2 }}>{summary.value}</Typography>
            <Typography variant="caption" color="text.secondary">
              {summary.label}
            </Typography>
          </Box>
        )}
      </Stack>
      <Box sx={{ height: 240 }}>{children}</Box>
    </Paper>
  )
}
