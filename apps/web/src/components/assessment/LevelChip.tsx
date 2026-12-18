import { Chip } from '@mui/material'
import { levelLabels, type AssessmentLevel } from '../../data/assessments'
import { gh } from '../../theme'

const levelColors: Record<AssessmentLevel, { color: string; bg: string; border: string }> = {
  strength: { color: gh.success.fg, bg: gh.success.subtle, border: gh.success.muted },
  developing: { color: gh.fg.muted, bg: gh.neutral.subtle, border: gh.border.default },
  improvement: { color: gh.attention.fg, bg: gh.attention.subtle, border: gh.attention.muted },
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
        borderRadius: 999,
      }}
    />
  )
}
