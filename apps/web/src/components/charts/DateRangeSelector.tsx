import { MenuItem, Stack, TextField, ToggleButton, ToggleButtonGroup } from '@mui/material'

export interface MonthRange {
  /** Inclusive index of the first month. */
  from: number
  /** Inclusive index of the last month. */
  to: number
}

interface DateRangeSelectorProps {
  months: { label: string }[]
  value: MonthRange
  onChange: (range: MonthRange) => void
}

export function DateRangeSelector({ months, value, onChange }: DateRangeSelectorProps) {
  const last = months.length - 1
  const presets: { key: string; label: string; range: MonthRange }[] = [
    { key: 'all', label: 'Full period', range: { from: 0, to: last } },
    { key: 'half', label: 'Last 6 months', range: { from: Math.max(0, last - 5), to: last } },
    { key: 'quarter', label: 'Last quarter', range: { from: Math.max(0, last - 2), to: last } },
  ]
  const activePreset = presets.find((p) => p.range.from === value.from && p.range.to === value.to)?.key ?? null

  return (
    <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} sx={{ alignItems: { sm: 'center' } }}>
      <ToggleButtonGroup
        size="small"
        exclusive
        value={activePreset}
        onChange={(_, key: string | null) => {
          const preset = presets.find((p) => p.key === key)
          if (preset) onChange(preset.range)
        }}
        aria-label="Preset date range"
      >
        {presets.map((preset) => (
          <ToggleButton key={preset.key} value={preset.key} sx={{ textTransform: 'none', px: 1.5, py: 0.5 }}>
            {preset.label}
          </ToggleButton>
        ))}
      </ToggleButtonGroup>
      <Stack direction="row" spacing={1}>
        <TextField
          select
          size="small"
          label="From"
          value={value.from}
          onChange={(event) => {
            const from = Number(event.target.value)
            onChange({ from, to: Math.max(from, value.to) })
          }}
          sx={{ minWidth: 104 }}
        >
          {months.map((month, index) => (
            <MenuItem key={month.label} value={index}>
              {month.label} 2025
            </MenuItem>
          ))}
        </TextField>
        <TextField
          select
          size="small"
          label="To"
          value={value.to}
          onChange={(event) => {
            const to = Number(event.target.value)
            onChange({ from: Math.min(value.from, to), to })
          }}
          sx={{ minWidth: 104 }}
        >
          {months.map((month, index) => (
            <MenuItem key={month.label} value={index}>
              {month.label} 2025
            </MenuItem>
          ))}
        </TextField>
      </Stack>
    </Stack>
  )
}
