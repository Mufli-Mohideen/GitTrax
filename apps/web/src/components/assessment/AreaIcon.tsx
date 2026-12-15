import { Box } from '@mui/material'
import type { LucideIcon } from 'lucide-react'

export function AreaIcon({ icon: Icon, size = 36 }: { icon: LucideIcon; size?: number }) {
  return (
    <Box
      sx={{
        width: size,
        height: size,
        flexShrink: 0,
        borderRadius: 1.5,
        border: 1,
        borderColor: 'divider',
        color: 'primary.main',
        display: 'grid',
        placeItems: 'center',
      }}
    >
      <Icon size={Math.round(size * 0.5)} />
    </Box>
  )
}
