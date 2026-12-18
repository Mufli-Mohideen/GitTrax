import { Box, Tooltip } from '@mui/material'
import { CircleAlert, CircleCheck, CircleDot } from 'lucide-react'
import { signalLabels, type EvidenceSignal } from '../../data/evidence'

const signalStyles = {
  supports: { icon: CircleCheck, color: 'success.main' },
  improvement: { icon: CircleAlert, color: 'warning.main' },
  context: { icon: CircleDot, color: 'text.secondary' },
} as const

export function SignalIcon({ signal, size = 16 }: { signal: EvidenceSignal; size?: number }) {
  const { icon: Icon, color } = signalStyles[signal]
  return (
    <Tooltip title={signalLabels[signal]}>
      <Box component="span" sx={{ color, display: 'inline-flex', flexShrink: 0 }} aria-label={signalLabels[signal]}>
        <Icon size={size} />
      </Box>
    </Tooltip>
  )
}
