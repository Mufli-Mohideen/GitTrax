import type { ReactNode } from 'react'
import { Box, Button, Divider, Paper, Stack, Table, TableBody, TableCell, TableHead, TableRow, Typography } from '@mui/material'
import { Lock } from 'lucide-react'
import { ApiStatus } from '../components/ApiStatus'
import { ConnectGitHubButton } from '../components/ConnectGitHubButton'
import { PageHeader } from '../components/PageHeader'
import { useGitHubConnection } from '../context/githubConnection'
import { analysis, developer, repositories } from '../data/demo'
import { monospaceFont } from '../theme'
import { formatDate } from '../utils/format'

export function SettingsPage() {
  const { status, disconnect } = useGitHubConnection()
  const connected = status === 'connected'

  return (
    <>
      <PageHeader title="Settings" description="Manage your GitHub connection and review what is included in your analysis." />

      <Paper variant="outlined">
        <Section title="GitHub connection" description="The connection is simulated in this prototype. No GitHub data is requested.">
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ justifyContent: 'space-between', alignItems: { sm: 'center' } }}>
            <Box>
              <Typography variant="body2" sx={{ fontWeight: 600 }}>
                {connected ? `Connected as @${developer.username}` : 'No account connected'}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {connected ? `Last analysed ${formatDate(analysis.lastAnalysed)}` : 'Connect an account to view your assessment.'}
              </Typography>
            </Box>
            {connected ? (
              <Button variant="outlined" color="inherit" onClick={disconnect}>
                Disconnect
              </Button>
            ) : (
              <ConnectGitHubButton />
            )}
          </Stack>
        </Section>

        <Divider />

        <Section title="Analysis scope" description={`Activity from ${analysis.periodLabel} across ${analysis.repositories} repositories.`}>
          <Box sx={{ overflowX: 'auto' }}>
            <Table size="small">
              <TableHead>
                <TableRow>
                  <TableCell>Repository</TableCell>
                  <TableCell>Language</TableCell>
                  <TableCell align="right">Commits</TableCell>
                  <TableCell align="right">Pull requests</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {repositories.map((repo) => (
                  <TableRow key={repo.name}>
                    <TableCell sx={{ fontFamily: monospaceFont, fontSize: '0.8125rem' }}>
                      {repo.name}
                    </TableCell>
                    <TableCell>{repo.language}</TableCell>
                    <TableCell align="right">{repo.commits}</TableCell>
                    <TableCell align="right">{repo.pullRequests}</TableCell>
                  </TableRow>
                ))}
                <TableRow>
                  <TableCell sx={{ fontWeight: 600 }}>Total</TableCell>
                  <TableCell />
                  <TableCell align="right" sx={{ fontWeight: 600 }}>{analysis.commits}</TableCell>
                  <TableCell align="right" sx={{ fontWeight: 600 }}>{analysis.pullRequests}</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </Box>
        </Section>

        <Divider />

        <Section title="Privacy">
          <Stack direction="row" spacing={1.5} sx={{ alignItems: 'flex-start' }}>
            <Box sx={{ color: 'text.secondary', mt: 0.25 }}>
              <Lock size={16} />
            </Box>
            <Typography variant="body2" color="text.secondary">
              Your assessment is visible only to you. GitTrax does not rank developers, compare you
              with others or share your analysis with third parties.
            </Typography>
          </Stack>
        </Section>

        <Divider />

        <Section title="System status">
          <ApiStatus />
        </Section>
      </Paper>
    </>
  )
}

function Section({ title, description, children }: { title: string; description?: string; children: ReactNode }) {
  return (
    <Box sx={{ display: 'grid', gap: { xs: 1.5, md: 4 }, gridTemplateColumns: { xs: '1fr', md: '240px 1fr' }, p: 3 }}>
      <Box>
        <Typography variant="h4">{title}</Typography>
        {description && (
          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
            {description}
          </Typography>
        )}
      </Box>
      <Box sx={{ minWidth: 0 }}>{children}</Box>
    </Box>
  )
}
