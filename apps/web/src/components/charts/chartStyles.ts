import { chartColors, gh } from '../../theme'

/** Shared Recharts props so every chart uses the same visual language. */
export const axisProps = {
  tick: { fontSize: 12, fill: chartColors.axis },
  tickLine: false,
  axisLine: false,
} as const

export const xAxisProps = {
  ...axisProps,
  axisLine: { stroke: chartColors.axisLine },
  tickMargin: 8,
} as const

export const gridProps = {
  stroke: chartColors.grid,
  vertical: false,
} as const

export const tooltipProps = {
  cursor: { fill: gh.neutral.hover, stroke: chartColors.axisLine },
  contentStyle: {
    backgroundColor: gh.canvas.overlay,
    borderRadius: 6,
    border: `1px solid ${gh.border.default}`,
    boxShadow: '0 8px 24px rgba(1, 4, 9, 0.75)',
    fontSize: 12,
    padding: '8px 12px',
  },
  labelStyle: { fontWeight: 600, color: gh.fg.default, marginBottom: 4 },
  itemStyle: { padding: 0 },
} as const

export const legendProps = {
  iconType: 'circle',
  iconSize: 8,
  wrapperStyle: { fontSize: 12, paddingTop: 8, color: gh.fg.muted },
} as const

export const chartMargin = { top: 8, right: 8, bottom: 0, left: -16 }
