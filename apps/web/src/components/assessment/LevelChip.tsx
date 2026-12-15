import { Chip } from '@mui/material'
import { levelLabels, type AssessmentLevel } from '../../data/assessments'

const levelColors: Record<AssessmentLevel, { color: string; bg: string; border: string }> = {
  strength: { color: '#115e59', bg: '#f0f9f8', border: '#b7e0db' },
  developing: { color: '#3f4954', bg: '#f4f5f7', border: '#dde1e6' },
  improvement: { color: '#9a3412', bg: '#fff7ed', border: '#fbd5b5' },
}

export function LevelChip({ level }: { level: AssessmentLevel }) {
  const colors = levelColors[level]
  return (
    <Chip
      size="small"
      label={levelLabels[level]}
      sx={{
        color: colors.color,
        bgcolor: colors.bg,
        border: 1,
        borderColor: colors.border,
        fontSize: '0.75rem',
      }}
    />
  )
}
