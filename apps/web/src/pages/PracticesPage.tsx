import type { ReactNode } from 'react'
import {
  Box,
  Button,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Paper,
  Stack,
  Tab,
  Tabs,
  Typography,
} from '@mui/material'
import { ArrowRight, Info } from 'lucide-react'
import { Link, Navigate, useNavigate, useParams } from 'react-router'
import { AreaIcon } from '../components/assessment/AreaIcon'
import { LevelChip } from '../components/assessment/LevelChip'
import { DemoDataNotice } from '../components/DemoDataNotice'
import { PageHeader } from '../components/PageHeader'
import { assessments, getAssessment, type Assessment } from '../data/assessments'
import { getRecommendationForArea } from '../data/recommendations'
import { gh } from '../theme'

export function PracticesPage() {
  const { areaId } = useParams()
  const navigate = useNavigate()

  if (!areaId) {
    return <Navigate to={`/practices/${assessments[0].id}`} replace />
  }

  const assessment = getAssessment(areaId)
  if (!assessment) {
    return <Navigate to="/practices" replace />
  }

  return (
    <>
      <PageHeader
        title="Engineering Practices"
        description="How each practice area is assessed, what the evidence shows and where it comes from."
      />
      <DemoDataNotice />

      <Tabs
        value={assessment.id}
        onChange={(_, value: string) => navigate(`/practices/${value}`)}
        variant="scrollable"
        allowScrollButtonsMobile
        sx={{ display: { md: 'none' }, mb: 2, borderBottom: 1, borderColor: 'divider' }}
      >
        {assessments.map((item) => (
          <Tab key={item.id} value={item.id} label={item.title} sx={{ textTransform: 'none' }} />
        ))}
      </Tabs>

      <Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: { xs: '1fr', md: '240px 1fr' }, alignItems: 'start' }}>
        <List
          component="nav"
          aria-label="Practice areas"
          sx={{ display: { xs: 'none', md: 'block' }, p: 0, position: 'sticky', top: 32 }}
        >
          {assessments.map(({ id, title, icon: Icon }) => (
            <ListItemButton
              key={id}
              component={Link}
              to={`/practices/${id}`}
              selected={id === assessment.id}
              sx={{ mb: 0.5, color: id === assessment.id ? 'text.primary' : 'text.secondary' }}
            >
              <ListItemIcon sx={{ minWidth: 32, color: 'inherit' }}>
                <Icon size={17} />
              </ListItemIcon>
              <ListItemText
                primary={title}
                slotProps={{ primary: { sx: { fontSize: '0.875rem', fontWeight: id === assessment.id ? 600 : 500 } } }}
              />
            </ListItemButton>
          ))}
        </List>

        <AssessmentDetail assessment={assessment} />
      </Box>
    </>
  )
}

function AssessmentDetail({ assessment }: { assessment: Assessment }) {
  const recommendation = getRecommendationForArea(assessment.id)

  return (
    <Paper variant="outlined" component="article">
      <Box sx={{ p: { xs: 2.5, sm: 3 } }}>
        <Stack direction="row" spacing={2} sx={{ alignItems: 'center', mb: 2 }}>
          <AreaIcon icon={assessment.icon} size={40} />
          <Box sx={{ flexGrow: 1 }}>
            <Typography variant="h2">{assessment.title}</Typography>
          </Box>
        </Stack>
        <LevelChip level={assessment.level} />

        <DetailSection title="What is being assessed">
          <Typography variant="body2" color="text.secondary">
            {assessment.whatIsAssessed}
          </Typography>
          <Typography variant="caption" color="text.secondary" component="p" sx={{ mt: 1 }}>
            Based on: {assessment.sources.join(' · ')}
          </Typography>
        </DetailSection>
      </Box>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr 1fr', lg: 'repeat(4, 1fr)' },
          borderTop: 1,
          borderBottom: 1,
          borderColor: 'divider',
          bgcolor: gh.canvas.subtle,
        }}
      >
        {assessment.metrics.map((metric, index) => (
          <Box
            key={metric.label}
            sx={{
              p: 2.5,
              borderColor: 'divider',
              borderLeft: { xs: index % 2 ? 1 : 0, lg: index ? 1 : 0 },
              borderTop: { xs: index > 1 ? 1 : 0, lg: 0 },
            }}
          >
            <Typography variant="caption" color="text.secondary">
              {metric.label}
            </Typography>
            <Typography sx={{ fontSize: '1.375rem', fontWeight: 600, mt: 0.5 }}>{metric.value}</Typography>
            {metric.context && (
              <Typography variant="caption" color="text.secondary">
                {metric.context}
              </Typography>
            )}
          </Box>
        ))}
      </Box>

      <Box sx={{ p: { xs: 2.5, sm: 3 } }}>
        <DetailSection title="Current assessment" first>
          <Typography variant="body2">{assessment.assessment}</Typography>
        </DetailSection>

        <DetailSection title="Supporting observations">
          <Box component="ul" sx={{ m: 0, pl: 2.5 }}>
            {assessment.observations.map((observation) => (
              <Typography component="li" variant="body2" color="text.secondary" key={observation} sx={{ mb: 0.75 }}>
                {observation}
              </Typography>
            ))}
          </Box>
        </DetailSection>

        <Stack
          direction="row"
          spacing={1.25}
          sx={{ mt: 3, p: 2, borderRadius: 1, border: 1, borderColor: 'divider', bgcolor: gh.canvas.subtle, color: 'text.secondary' }}
        >
          <Box sx={{ mt: 0.25, flexShrink: 0 }}>
            <Info size={16} />
          </Box>
          <Typography variant="body2">
            <strong>Interpreting this assessment.</strong> {assessment.limitations}
          </Typography>
        </Stack>

        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} sx={{ mt: 3 }}>
          <Button
            component={Link}
            to={`/evidence?area=${assessment.id}`}
            variant="outlined"
            endIcon={<ArrowRight size={16} />}
          >
            View related evidence
          </Button>
          {recommendation && (
            <Button component={Link} to={`/recommendations#${recommendation.id}`} endIcon={<ArrowRight size={16} />}>
              View recommendation
            </Button>
          )}
        </Stack>
      </Box>
    </Paper>
  )
}

function DetailSection({ title, first, children }: { title: string; first?: boolean; children: ReactNode }) {
  return (
    <Box component="section" sx={{ mt: first ? 0 : 3 }}>
      <Typography variant="subtitle2" sx={{ mb: 0.75 }}>
        {title}
      </Typography>
      {children}
    </Box>
  )
}
