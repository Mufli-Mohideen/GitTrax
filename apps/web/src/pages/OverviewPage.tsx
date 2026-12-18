import { Avatar, Box, Chip, Link, Paper, Stack, Typography } from '@mui/material'
import { CalendarRange, FolderGit2, GitCommitHorizontal, GitPullRequest } from 'lucide-react'
import { Link as RouterLink } from 'react-router'
import { AssessmentCard } from '../components/assessment/AssessmentCard'
import { DemoDataNotice } from '../components/DemoDataNotice'
import { PageHeader } from '../components/PageHeader'
import { assessments } from '../data/assessments'
import { analysis, developer } from '../data/demo'
import { gh } from '../theme'
import { formatDate } from '../utils/format'

const stats = [
  { label: 'Repositories analysed', value: analysis.repositories, icon: FolderGit2 },
  { label: 'Commits analysed', value: analysis.commits, icon: GitCommitHorizontal },
  { label: 'Pull requests analysed', value: analysis.pullRequests, icon: GitPullRequest },
  { label: 'Analysis period', value: analysis.periodLabel, icon: CalendarRange },
]

export function OverviewPage() {
  const strengths = assessments.filter((a) => a.level === 'strength')
  const improvements = assessments.filter((a) => a.level !== 'strength')

  return (
    <>
      <PageHeader
        title="Overview"
        description="A summary of what your historical GitHub activity suggests about your engineering practices."
      />
      <DemoDataNotice />

      <Paper variant="outlined" sx={{ mb: 4 }}>
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={2}
          sx={{ p: 2.5, alignItems: { sm: 'center' }, justifyContent: 'space-between' }}
        >
          <Stack direction="row" spacing={2} sx={{ alignItems: 'center' }}>
            <Avatar sx={{ width: 52, height: 52, bgcolor: gh.accent.subtle, color: 'primary.main', border: 1, borderColor: gh.accent.muted, fontWeight: 600 }}>
              {developer.initials}
            </Avatar>
            <Box>
              <Typography variant="h3">{developer.name}</Typography>
              <Typography variant="body2" color="text.secondary">
                @{developer.username}
              </Typography>
            </Box>
          </Stack>
          <Stack spacing={0.75} sx={{ alignItems: { sm: 'flex-end' } }}>
            <Chip
              size="small"
              variant="outlined"
              label="GitHub connected"
              icon={<Box component="span" sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: 'success.main', ml: '8px !important' }} />}
              sx={{ alignSelf: { xs: 'flex-start', sm: 'flex-end' } }}
            />
            <Typography variant="caption" color="text.secondary">
              Last analysed {formatDate(analysis.lastAnalysed)}
            </Typography>
          </Stack>
        </Stack>

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr 1fr', md: 'repeat(4, 1fr)' },
            borderTop: 1,
            borderColor: 'divider',
            bgcolor: gh.canvas.subtle,
          }}
        >
          {stats.map(({ label, value, icon: Icon }, index) => (
            <Box
              key={label}
              sx={{
                p: 2.5,
                borderColor: 'divider',
                borderLeft: { xs: index % 2 ? 1 : 0, md: index ? 1 : 0 },
                borderTop: { xs: index > 1 ? 1 : 0, md: 0 },
              }}
            >
              <Stack direction="row" spacing={0.75} sx={{ alignItems: 'center', color: 'text.secondary' }}>
                <Icon size={15} />
                <Typography variant="caption">{label}</Typography>
              </Stack>
              <Typography sx={{ mt: 0.75, fontWeight: 600, fontSize: typeof value === 'number' ? '1.5rem' : '1rem' }}>
                {value}
              </Typography>
            </Box>
          ))}
        </Box>
      </Paper>

      <Box sx={{ mb: 2 }}>
        <Typography variant="h2">Engineering practice assessment</Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
          Five practice areas are assessed separately. GitTrax does not combine them into an overall
          score.
        </Typography>
      </Box>

      <Box
        sx={{
          display: 'grid',
          gap: 2,
          gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', lg: 'repeat(3, 1fr)' },
          mb: 4,
        }}
      >
        {assessments.map((assessment) => (
          <AssessmentCard key={assessment.id} assessment={assessment} />
        ))}
      </Box>

      <Box sx={{ display: 'grid', gap: { xs: 3, md: 5 }, gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' } }}>
        <ObservationList title="Observed strengths" items={strengths} />
        <ObservationList title="Areas for improvement" items={improvements} />
      </Box>
    </>
  )
}

function ObservationList({ title, items }: { title: string; items: typeof assessments }) {
  return (
    <Box>
      <Typography variant="h3" sx={{ mb: 1 }}>
        {title}
      </Typography>
      <Box component="ul" sx={{ m: 0, pl: 2.5 }}>
        {items.map((item) => (
          <Typography component="li" variant="body2" color="text.secondary" key={item.id} sx={{ mb: 0.75 }}>
            <Link component={RouterLink} to={`/practices/${item.id}`} underline="hover" sx={{ fontWeight: 500 }}>
              {item.title}
            </Link>
            {' — '}
            {item.headline.value} {item.headline.label}.
          </Typography>
        ))}
      </Box>
    </Box>
  )
}
