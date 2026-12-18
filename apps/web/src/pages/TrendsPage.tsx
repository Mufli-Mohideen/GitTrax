import { useState } from 'react'
import { Box, Typography } from '@mui/material'
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { ChartPanel } from '../components/charts/ChartPanel'
import { DateRangeSelector, type MonthRange } from '../components/charts/DateRangeSelector'
import { axisProps, chartMargin, gridProps, legendProps, tooltipProps, xAxisProps } from '../components/charts/chartStyles'
import { DemoDataNotice } from '../components/DemoDataNotice'
import { PageHeader } from '../components/PageHeader'
import { monthlyActivity, sumBy, type MonthlyActivity } from '../data/trends'
import { chartColors } from '../theme'

export function TrendsPage() {
  const [range, setRange] = useState<MonthRange>({ from: 0, to: monthlyActivity.length - 1 })
  const data = monthlyActivity.slice(range.from, range.to + 1)
  const rangeLabel =
    range.from === range.to
      ? `${data[0].label} 2025`
      : `${data[0].label}–${data[data.length - 1].label} 2025`

  return (
    <>
      <PageHeader
        title="Historical Trends"
        description="How observed engineering-practice patterns changed across the analysis period."
      />
      <DemoDataNotice />

      <Box
        sx={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: 2,
          justifyContent: 'space-between',
          alignItems: 'center',
          mb: 2.5,
        }}
      >
        <DateRangeSelector months={monthlyActivity} value={range} onChange={setRange} />
        <Typography variant="body2" color="text.secondary" aria-live="polite">
          Showing {rangeLabel} · {data.length} {data.length === 1 ? 'month' : 'months'}
        </Typography>
      </Box>

      <Box sx={{ display: 'grid', gap: 2.5, gridTemplateColumns: { xs: '1fr', lg: '1fr 1fr' } }}>
        <Box sx={{ gridColumn: { lg: '1 / -1' } }}>
          <CoverageChart data={data} />
        </Box>
        <ReopeningChart data={data} />
        <BugFixChart data={data} />
        <FollowThroughChart data={data} />
        <ParticipationChart data={data} />
      </Box>
    </>
  )
}

interface ChartProps {
  data: MonthlyActivity[]
}

const percent = (value: number) => `${value}%`

function CoverageChart({ data }: ChartProps) {
  const average = Math.round(data.reduce((total, row) => total + row.coverage, 0) / data.length)

  return (
    <ChartPanel
      title="Test coverage of changed code"
      description="Share of changed executable production lines covered by tests, by month."
      summary={{ value: `${average}%`, label: 'average for range' }}
    >
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={chartMargin}>
          <CartesianGrid {...gridProps} />
          <XAxis dataKey="label" {...xAxisProps} />
          <YAxis {...axisProps} domain={[50, 100]} tickFormatter={percent} />
          <Tooltip {...tooltipProps} formatter={(value) => [`${value}%`, 'Coverage']} />
          <ReferenceLine
            y={average}
            stroke={chartColors.neutral}
            strokeDasharray="4 4"
            label={{ value: 'Period average', position: 'insideTopRight', fontSize: 11, fill: chartColors.axis }}
          />
          <Line
            type="monotone"
            dataKey="coverage"
            name="Coverage"
            stroke={chartColors.primary}
            strokeWidth={2}
            dot={{ r: 3, fill: chartColors.primary }}
            activeDot={{ r: 5, stroke: chartColors.background, strokeWidth: 2 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </ChartPanel>
  )
}

function ReopeningChart({ data }: ChartProps) {
  const chartData = data.map((row) => ({
    label: row.label,
    remainedClosed: row.issuesClosed - row.issuesReopened,
    reopened: row.issuesReopened,
  }))
  const closed = sumBy(data, 'issuesClosed')
  const reopened = sumBy(data, 'issuesReopened')

  return (
    <ChartPanel
      title="Issue reopening"
      description="Issues closed through your work each month, and how many were later reopened."
      summary={{ value: `${reopened} of ${closed}`, label: 'issues reopened' }}
    >
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={chartData} margin={chartMargin}>
          <CartesianGrid {...gridProps} />
          <XAxis dataKey="label" {...xAxisProps} />
          <YAxis {...axisProps} allowDecimals={false} />
          <Tooltip {...tooltipProps} />
          <Legend {...legendProps} />
          <Bar dataKey="remainedClosed" name="Remained closed" stackId="issues" fill={chartColors.positive} maxBarSize={28} />
          <Bar dataKey="reopened" name="Reopened" stackId="issues" fill={chartColors.warning} maxBarSize={28} radius={[3, 3, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </ChartPanel>
  )
}

function BugFixChart({ data }: ChartProps) {
  const associated = sumBy(data, 'bugFixAssociated')
  const commits = sumBy(data, 'commits')

  return (
    <ChartPanel
      title="Changes later associated with bug fixes"
      description="Changes made each month that were later modified by a bug-fix commit."
      summary={{ value: `${associated} of ${commits}`, label: 'commits' }}
    >
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={chartMargin}>
          <CartesianGrid {...gridProps} />
          <XAxis dataKey="label" {...xAxisProps} />
          <YAxis {...axisProps} allowDecimals={false} />
          <Tooltip
            {...tooltipProps}
            formatter={(value, _name, item) => [`${value} of ${(item.payload as MonthlyActivity).commits} commits`, 'Associated with a later fix']}
          />
          <Bar dataKey="bugFixAssociated" name="Associated with a later fix" fill={chartColors.warning} maxBarSize={28} radius={[3, 3, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </ChartPanel>
  )
}

function FollowThroughChart({ data }: ChartProps) {
  const requests = sumBy(data, 'changeRequests')
  const followed = sumBy(data, 'changeRequestsFollowed')

  return (
    <ChartPanel
      title="Code-review follow-through"
      description="Formal change requests received, and those followed by at least one new commit."
      summary={{ value: `${followed} of ${requests}`, label: 'requests followed up' }}
    >
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={chartMargin} barGap={2}>
          <CartesianGrid {...gridProps} />
          <XAxis dataKey="label" {...xAxisProps} />
          <YAxis {...axisProps} allowDecimals={false} />
          <Tooltip {...tooltipProps} />
          <Legend {...legendProps} />
          <Bar dataKey="changeRequests" name="Change requests" fill={chartColors.neutral} maxBarSize={16} radius={[3, 3, 0, 0]} />
          <Bar dataKey="changeRequestsFollowed" name="Followed by a commit" fill={chartColors.primary} maxBarSize={16} radius={[3, 3, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </ChartPanel>
  )
}

function ParticipationChart({ data }: ChartProps) {
  const reviews = sumBy(data, 'reviewsSubmitted')

  return (
    <ChartPanel
      title="Review participation"
      description="Reviews you submitted on others’ pull requests, alongside pull requests you opened."
      summary={{ value: String(reviews), label: 'reviews submitted' }}
    >
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={chartMargin}>
          <CartesianGrid {...gridProps} />
          <XAxis dataKey="label" {...xAxisProps} />
          <YAxis {...axisProps} allowDecimals={false} />
          <Tooltip {...tooltipProps} />
          <Legend {...legendProps} />
          <Line
            type="monotone"
            dataKey="reviewsSubmitted"
            name="Reviews submitted"
            stroke={chartColors.primary}
            strokeWidth={2}
            dot={{ r: 3, fill: chartColors.primary }}
            activeDot={{ r: 5, stroke: chartColors.background, strokeWidth: 2 }}
          />
          <Line
            type="monotone"
            dataKey="pullRequests"
            name="Pull requests opened"
            stroke={chartColors.neutral}
            strokeWidth={2}
            strokeDasharray="4 4"
            dot={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </ChartPanel>
  )
}
