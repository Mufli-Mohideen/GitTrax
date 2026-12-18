import { Box, Card, CardActionArea, Stack, Typography } from '@mui/material'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router'
import type { Assessment } from '../../data/assessments'
import { gh } from '../../theme'
import { AreaIcon } from './AreaIcon'
import { LevelChip } from './LevelChip'

export function AssessmentCard({ assessment }: { assessment: Assessment }) {
  return (
    <Card
      sx={{
        height: '100%',
        transition: 'border-color 120ms ease',
        '&:hover': { borderColor: gh.button.hoverBorder },
        '&:hover .explore-link': { color: 'primary.light' },
      }}
    >
      <CardActionArea
        component={Link}
        to={`/practices/${assessment.id}`}
        sx={{ height: '100%', p: 2.5, display: 'flex', flexDirection: 'column', alignItems: 'stretch' }}
      >
        <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
          <AreaIcon icon={assessment.icon} />
          <LevelChip level={assessment.level} />
        </Stack>

        <Typography variant="h4">{assessment.title}</Typography>

        <Stack direction="row" spacing={1} sx={{ alignItems: 'baseline', mt: 1.5 }}>
          <Typography sx={{ fontSize: '1.75rem', fontWeight: 600, lineHeight: 1 }}>
            {assessment.headline.value}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {assessment.headline.label}
          </Typography>
        </Stack>

        <Typography variant="body2" color="text.secondary" sx={{ mt: 1.5, flexGrow: 1 }}>
          {assessment.summary}
        </Typography>

        <Box
          className="explore-link"
          sx={{
            mt: 2,
            display: 'flex',
            alignItems: 'center',
            gap: 0.5,
            fontSize: '0.8125rem',
            fontWeight: 500,
            color: 'primary.main',
          }}
        >
          Explore assessment <ArrowRight size={14} />
        </Box>
      </CardActionArea>
    </Card>
  )
}
