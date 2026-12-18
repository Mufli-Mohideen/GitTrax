import { useMemo, useState } from 'react'
import {
  Box,
  Button,
  InputAdornment,
  MenuItem,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  TextField,
  Typography,
} from '@mui/material'
import { Search, SearchX } from 'lucide-react'
import { useSearchParams } from 'react-router'
import { DemoDataNotice } from '../components/DemoDataNotice'
import { EmptyState } from '../components/EmptyState'
import { EvidenceDrawer } from '../components/evidence/EvidenceDrawer'
import { SignalIcon } from '../components/evidence/SignalIcon'
import { PageHeader } from '../components/PageHeader'
import { assessments, getAssessment } from '../data/assessments'
import { repositories } from '../data/demo'
import { activityTypes, evidence, getEvidence, type EvidenceRecord } from '../data/evidence'
import { gh, monospaceFont as monospace } from '../theme'
import { formatDate } from '../utils/format'

const ROWS_PER_PAGE = 10
const ALL = 'all'

function matchesQuery(record: EvidenceRecord, query: string) {
  if (!query) return true
  const haystack = [record.id, record.repository, record.reference, record.title, record.observation]
    .join(' ')
    .toLowerCase()
  return haystack.includes(query.toLowerCase())
}

export function EvidencePage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [query, setQuery] = useState('')
  const [activityType, setActivityType] = useState(ALL)
  const [repository, setRepository] = useState(ALL)
  const [page, setPage] = useState(0)

  const areaParam = searchParams.get('area')
  const area = getAssessment(areaParam ?? undefined)?.id ?? ALL
  const selectedRecord = getEvidence(searchParams.get('record'))

  const updateParam = (key: string, value: string | null) => {
    setSearchParams(
      (params) => {
        if (value) params.set(key, value)
        else params.delete(key)
        return params
      },
      { replace: key === 'record' && value === null },
    )
  }

  const filtered = useMemo(
    () =>
      evidence
        .filter(
          (record) =>
            (area === ALL || record.area === area) &&
            (activityType === ALL || record.activityType === activityType) &&
            (repository === ALL || record.repository === repository) &&
            matchesQuery(record, query.trim()),
        )
        .sort((a, b) => b.date.localeCompare(a.date)),
    [area, activityType, repository, query],
  )

  const pageCount = Math.max(1, Math.ceil(filtered.length / ROWS_PER_PAGE))
  const currentPage = Math.min(page, pageCount - 1)
  const rows = filtered.slice(currentPage * ROWS_PER_PAGE, (currentPage + 1) * ROWS_PER_PAGE)
  const hasFilters = area !== ALL || activityType !== ALL || repository !== ALL || query !== ''

  const resetFilters = () => {
    setQuery('')
    setActivityType(ALL)
    setRepository(ALL)
    setPage(0)
    updateParam('area', null)
  }

  return (
    <>
      <PageHeader
        title="Evidence Explorer"
        description="The GitHub activity behind each assessment. Select a record to see what was observed."
      />
      <DemoDataNotice />

      <Paper variant="outlined">
        <Stack
          direction={{ xs: 'column', md: 'row' }}
          spacing={1.5}
          sx={{ p: 2, borderBottom: 1, borderColor: 'divider', alignItems: { md: 'center' }, bgcolor: gh.canvas.subtle }}
        >
          <TextField
            size="small"
            placeholder="Search by reference, repository or observation"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value)
              setPage(0)
            }}
            sx={{ flexGrow: 1, minWidth: { md: 260 } }}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <Search size={16} />
                  </InputAdornment>
                ),
              },
              htmlInput: { 'aria-label': 'Search evidence' },
            }}
          />
          <TextField
            select
            size="small"
            label="Assessment area"
            value={area}
            onChange={(event) => {
              updateParam('area', event.target.value === ALL ? null : event.target.value)
              setPage(0)
            }}
            sx={{ minWidth: 200 }}
          >
            <MenuItem value={ALL}>All areas</MenuItem>
            {assessments.map((item) => (
              <MenuItem key={item.id} value={item.id}>
                {item.title}
              </MenuItem>
            ))}
          </TextField>
          <TextField
            select
            size="small"
            label="Activity type"
            value={activityType}
            onChange={(event) => {
              setActivityType(event.target.value)
              setPage(0)
            }}
            sx={{ minWidth: 150 }}
          >
            <MenuItem value={ALL}>All types</MenuItem>
            {activityTypes.map((type) => (
              <MenuItem key={type} value={type}>
                {type}
              </MenuItem>
            ))}
          </TextField>
          <TextField
            select
            size="small"
            label="Repository"
            value={repository}
            onChange={(event) => {
              setRepository(event.target.value)
              setPage(0)
            }}
            sx={{ minWidth: 170 }}
          >
            <MenuItem value={ALL}>All repositories</MenuItem>
            {repositories.map((repo) => (
              <MenuItem key={repo.name} value={repo.name}>
                {repo.name}
              </MenuItem>
            ))}
          </TextField>
        </Stack>

        <Stack direction="row" sx={{ px: 2, py: 1.25, justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="body2" color="text.secondary" aria-live="polite">
            {filtered.length} of {evidence.length} records
          </Typography>
          {hasFilters && (
            <Button size="small" onClick={resetFilters}>
              Clear filters
            </Button>
          )}
        </Stack>

        {filtered.length === 0 ? (
          <Box sx={{ p: 2, pt: 0 }}>
            <EmptyState
              icon={SearchX}
              title="No matching evidence"
              description="Try a different search term or clear the filters."
              action={<Button variant="outlined" onClick={resetFilters}>Clear filters</Button>}
            />
          </Box>
        ) : (
          <>
            <TableContainer>
              <Table size="small" sx={{ minWidth: 900 }}>
                <TableHead>
                  <TableRow>
                    <TableCell sx={{ width: 110 }}>Date</TableCell>
                    <TableCell sx={{ width: 150 }}>Repository</TableCell>
                    <TableCell sx={{ width: 110 }}>Type</TableCell>
                    <TableCell sx={{ width: 100 }}>Reference</TableCell>
                    <TableCell sx={{ width: 190 }}>Assessment area</TableCell>
                    <TableCell>Observed evidence</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {rows.map((record) => (
                    <TableRow
                      key={record.id}
                      hover
                      tabIndex={0}
                      selected={record.id === selectedRecord?.id}
                      onClick={() => updateParam('record', record.id)}
                      onKeyDown={(event) => {
                        if (event.key === 'Enter' || event.key === ' ') {
                          event.preventDefault()
                          updateParam('record', record.id)
                        }
                      }}
                      sx={{
                        cursor: 'pointer',
                        '& td': { py: 1.25 },
                        '&:focus-visible': { outline: '2px solid', outlineColor: 'primary.main', outlineOffset: -2 },
                      }}
                    >
                      <TableCell sx={{ whiteSpace: 'nowrap', color: 'text.secondary' }}>{formatDate(record.date)}</TableCell>
                      <TableCell sx={{ fontFamily: monospace, fontSize: '0.8125rem' }}>{record.repository}</TableCell>
                      <TableCell>{record.activityType}</TableCell>
                      <TableCell sx={{ fontFamily: monospace, fontSize: '0.8125rem', whiteSpace: 'nowrap' }}>
                        {record.reference}
                      </TableCell>
                      <TableCell>{getAssessment(record.area)?.title}</TableCell>
                      <TableCell>
                        <Stack direction="row" spacing={1} sx={{ alignItems: 'flex-start' }}>
                          <Box sx={{ mt: '2px' }}>
                            <SignalIcon signal={record.signal} />
                          </Box>
                          <span>{record.observation}</span>
                        </Stack>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
            <TablePagination
              component="div"
              count={filtered.length}
              page={currentPage}
              rowsPerPage={ROWS_PER_PAGE}
              rowsPerPageOptions={[ROWS_PER_PAGE]}
              onPageChange={(_, next) => setPage(next)}
            />
          </>
        )}
      </Paper>

      <EvidenceDrawer record={selectedRecord} onClose={() => updateParam('record', null)} />
    </>
  )
}
