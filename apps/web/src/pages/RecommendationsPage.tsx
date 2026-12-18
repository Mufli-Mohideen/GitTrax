import { useEffect } from 'react'
import { Box, Chip, Paper, Stack, Typography } from '@mui/material'
import { Check } from 'lucide-react'
import { Link, useLocation } from 'react-router'
import { AreaIcon } from '../components/assessment/AreaIcon'
import { LevelChip } from '../components/assessment/LevelChip'
import { SignalIcon } from '../components/evidence/SignalIcon'
import { DemoDataNotice } from '../components/DemoDataNotice'
import { PageHeader } from '../components/PageHeader'
import { getAssessment } from '../data/assessments'
import { getEvidence } from '../data/evidence'
import { recommendations, type Recommendation } from '../data/recommendations'
import { gh, monospaceFont } from '../theme'

export function RecommendationsPage() {
  const { hash } = useLocation()

  useEffect(() => {
    if (hash) {
      document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView({ block: 'start' })
    }
  }, [hash])

  return (
    <>
      <PageHeader
        title="Recommendations"
        description="Practical suggestions based on patterns observed in your GitHub activity. Each one links to the evidence it is based on."
      />
      <DemoDataNotice />

      <Paper variant="outlined">
        {recommendations.map((recommendation, index) => (
          <RecommendationItem key={recommendation.id} recommendation={recommendation} first={index === 0} />
        ))}
      </Paper>

      <Typography variant="caption" color="text.secondary" component="p" sx={{ mt: 2 }}>
        Recommendations are suggestions for reflection, not judgements of ability. GitHub activity
        shows only part of how you work.
      </Typography>
    </>
  )
}

function RecommendationItem({ recommendation, first }: { recommendation: Recommendation; first: boolean }) {
  const area = getAssessment(recommendation.area)
  if (!area) return null

  return (
    <Box
      component="section"
      id={recommendation.id}
      aria-labelledby={`${recommendation.id}-title`}
      sx={{
        display: 'grid',
        gap: { xs: 2, md: 4 },
        gridTemplateColumns: { xs: '1fr', md: 'minmax(0, 1fr) 300px' },
        p: { xs: 2.5, sm: 3 },
        borderTop: first ? 0 : 1,
        borderColor: 'divider',
        scrollMarginTop: 24,
      }}
    >
      <Box>
        <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center', mb: 1.5, flexWrap: 'wrap', rowGap: 1 }}>
          <AreaIcon icon={area.icon} size={30} />
          <Typography
            component={Link}
            to={`/practices/${area.id}`}
            variant="body2"
            color="text.secondary"
            sx={{ textDecoration: 'none', '&:hover': { color: 'primary.main', textDecoration: 'underline' } }}
          >
            {area.title}
          </Typography>
          <LevelChip level={area.level} />
        </Stack>

        <Typography id={`${recommendation.id}-title`} variant="h3">
          {recommendation.title}
        </Typography>

        <Box sx={{ mt: 1.5, pl: 1.5, borderLeft: 3, borderColor: gh.border.default }}>
          <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
            Observed pattern
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {recommendation.observation}
          </Typography>
        </Box>

        <Typography variant="subtitle2" sx={{ mt: 2.5, mb: 1 }}>
          Suggested actions
        </Typography>
        <Stack component="ul" spacing={1} sx={{ m: 0, p: 0, listStyle: 'none' }}>
          {recommendation.actions.map((action) => (
            <Stack component="li" direction="row" spacing={1} key={action} sx={{ alignItems: 'flex-start' }}>
              <Box sx={{ color: 'primary.main', mt: '3px', flexShrink: 0 }}>
                <Check size={15} />
              </Box>
              <Typography variant="body2">{action}</Typography>
            </Stack>
          ))}
        </Stack>
      </Box>

      <Box>
        <Typography variant="subtitle2" sx={{ mb: 1 }}>
          Supporting evidence
        </Typography>
        <Stack spacing={1}>
          {recommendation.evidenceIds.map((id) => {
            const record = getEvidence(id)
            if (!record) return null
            return (
              <Box
                key={id}
                component={Link}
                to={`/evidence?record=${id}`}
                sx={{
                  display: 'flex',
                  gap: 1,
                  alignItems: 'flex-start',
                  p: 1.25,
                  border: 1,
                  borderColor: 'divider',
                  borderRadius: 1,
                  color: 'inherit',
                  textDecoration: 'none',
                  transition: 'border-color 120ms ease',
                  bgcolor: gh.canvas.subtle,
                  '&:hover': { borderColor: gh.button.hoverBorder },
                }}
              >
                <Box sx={{ mt: '2px' }}>
                  <SignalIcon signal={record.signal} size={15} />
                </Box>
                <Box sx={{ minWidth: 0 }}>
                  <Stack direction="row" spacing={0.75} sx={{ alignItems: 'center' }}>
                    <Chip label={record.id} size="small" sx={{ height: 20, fontSize: '0.6875rem' }} />
                    <Typography variant="caption" color="text.secondary" noWrap sx={{ fontFamily: monospaceFont }}>
                      {record.repository} {record.reference}
                    </Typography>
                  </Stack>
                  <Typography variant="body2" sx={{ mt: 0.5 }}>
                    {record.observation}
                  </Typography>
                </Box>
              </Box>
            )
          })}
        </Stack>
      </Box>
    </Box>
  )
}
