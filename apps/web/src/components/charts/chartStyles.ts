import { chartColors } from '../../theme'

/** Shared Recharts props so every chart uses the same visual language. */
export const axisProps = {
  tick: { fontSize: 12, fill: chartColors.axis },
  tickLine: false,
  axisLine: false,
} as const

export const xAxisProps = {
  ...axisProps,
  axisLine: { stroke: '#d0d5db' },
  tickMargin: 8,
} as const

export const gridProps = {
  stroke: chartColors.grid,
  vertical: false,
} as const

export const tooltipProps = {
  cursor: { fill: 'rgba(15, 118, 110, 0.06)', stroke: '#d0d5db' },
  contentStyle: {
    borderRadius: 6,
    border: '1px solid #e4e7eb',
    boxShadow: '0 4px 12px rgba(31, 35, 40, 0.08)',
    fontSize: 12,
    padding: '8px 12px',
  },
  labelStyle: { fontWeight: 600, color: '#1f2328', marginBottom: 4 },
  itemStyle: { padding: 0 },
} as const

export const legendProps = {
  iconType: 'circle',
  iconSize: 8,
  wrapperStyle: { fontSize: 12, paddingTop: 8 },
} as const

export const chartMargin = { top: 8, right: 8, bottom: 0, left: -16 }
