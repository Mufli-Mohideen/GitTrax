import { Box, Button, Chip, Divider, Drawer, IconButton, Stack, Typography } from '@mui/material'
import { ArrowRight, X } from 'lucide-react'
import { Link } from 'react-router'
import { getAssessment } from '../../data/assessments'
import { signalLabels, type EvidenceRecord } from '../../data/evidence'
import { gh, monospaceFont } from '../../theme'
import { formatDate } from '../../utils/format'
import { SignalIcon } from './SignalIcon'

interface EvidenceDrawerProps {
  record: EvidenceRecord | undefined
  onClose: () => void
}

export function EvidenceDrawer({ record, onClose }: EvidenceDrawerProps) {
  return (
    <Drawer
      anchor="right"
      open={Boolean(record)}
      onClose={onClose}
      slotProps={{ paper: { sx: { width: { xs: '100%', sm: 440 }, bgcolor: gh.canvas.overlay, borderLeft: 1, borderColor: 'divider' } } }}
    >
      {record && <EvidenceDetail record={record} onClose={onClose} />}
    </Drawer>
  )
}

function EvidenceDetail({ record, onClose }: { record: EvidenceRecord; onClose: () => void }) {
  const area = getAssessment(record.area)

  return (
    <Box component="article" aria-labelledby="evidence-title">
      <Stack direction="row" sx={{ alignItems: 'center', justifyContent: 'space-between', px: 3, py: 2 }}>
        <Typography variant="overline" color="text.secondary">
          Evidence {record.id}
        </Typography>
        <IconButton onClick={onClose} aria-label="Close evidence details" size="small">
          <X size={18} />
        </IconButton>
      </Stack>
      <Divider />

      <Box sx={{ p: 3 }}>
        <Typography variant="caption" color="text.secondary" sx={{ fontFamily: monospaceFont }}>
          {record.repository} · {record.reference}
        </Typography>
        <Typography id="evidence-title" variant="h3" sx={{ mt: 0.5 }}>
          {record.title}
        </Typography>
        <Stack direction="row" spacing={1} sx={{ mt: 1.5, flexWrap: 'wrap', rowGap: 1 }}>
          <Chip size="small" variant="outlined" label={record.activityType} />
          <Chip size="small" variant="outlined" label={formatDate(record.date)} />
        </Stack>

        <Typography variant="subtitle2" sx={{ mt: 3, mb: 0.75 }}>
          Observed evidence
        </Typography>
        <Stack direction="row" spacing={1} sx={{ alignItems: 'flex-start' }}>
          <Box sx={{ mt: 0.25 }}>
            <SignalIcon signal={record.signal} />
          </Box>
          <Box>
            <Typography variant="body2">{record.observation}</Typography>
            <Typography variant="caption" color="text.secondary">
              {signalLabels[record.signal]}
            </Typography>
          </Box>
        </Stack>

        <Typography variant="subtitle2" sx={{ mt: 3, mb: 0.75 }}>
          Details
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {record.details}
        </Typography>

        <Box component="dl" sx={{ mt: 3, mb: 0, border: 1, borderColor: 'divider', borderRadius: 1, bgcolor: gh.canvas.default }}>
          {record.facts.map((fact, index) => (
            <Stack
              key={fact.label}
              direction="row"
              sx={{
                justifyContent: 'space-between',
                gap: 2,
                px: 2,
                py: 1.25,
                borderTop: index ? 1 : 0,
                borderColor: 'divider',
              }}
            >
              <Typography component="dt" variant="body2" color="text.secondary">
                {fact.label}
              </Typography>
              <Typography component="dd" variant="body2" sx={{ m: 0, fontWeight: 500, textAlign: 'right' }}>
                {fact.value}
              </Typography>
            </Stack>
          ))}
        </Box>

        {area && (
          <>
            <Typography variant="subtitle2" sx={{ mt: 3, mb: 0.75 }}>
              Related assessment area
            </Typography>
            <Button
              component={Link}
              to={`/practices/${area.id}`}
              variant="outlined"
              size="small"
              endIcon={<ArrowRight size={14} />}
              onClick={onClose}
            >
              {area.title}
            </Button>
          </>
        )}

        <Typography variant="caption" color="text.secondary" component="p" sx={{ mt: 4 }}>
          Demonstration record. The repository and reference are fictional and are not linked to
          GitHub.
        </Typography>
      </Box>
    </Box>
  )
}
