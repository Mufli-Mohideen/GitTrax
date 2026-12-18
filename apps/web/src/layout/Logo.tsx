import { Box, Stack, Typography } from '@mui/material'
import { Waypoints } from 'lucide-react'
import { gh } from '../theme'

export function Logo({ showTagline = true }: { showTagline?: boolean }) {
  return (
    <Stack direction="row" spacing={1.25} sx={{ alignItems: 'center' }}>
      <Box
        sx={{
          width: 30,
          height: 30,
          borderRadius: 1.5,
          bgcolor: gh.accent.emphasis,
          color: '#ffffff',
          display: 'grid',
          placeItems: 'center',
          flexShrink: 0,
        }}
      >
        <Waypoints size={17} strokeWidth={2.25} />
      </Box>
      <Box>
        <Typography sx={{ fontWeight: 700, fontSize: '1.05rem', lineHeight: 1.2 }}>GitTrax</Typography>
        {showTagline && (
          <Typography variant="caption" color="text.secondary">
            Research prototype
          </Typography>
        )}
      </Box>
    </Stack>
  )
}
