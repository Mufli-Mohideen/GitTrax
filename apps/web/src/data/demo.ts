/**
 * Demonstration data for the GitTrax research prototype.
 *
 * Every value in this module is fictional sample data for a single developer.
 * It is not a research finding or a validated model prediction.
 */

export interface DeveloperProfile {
  name: string
  username: string
  initials: string
  email: string
  location: string
}

export interface AnalysisSummary {
  repositories: number
  commits: number
  pullRequests: number
  periodLabel: string
  periodStart: string
  periodEnd: string
  lastAnalysed: string
}

export const developer: DeveloperProfile = {
  name: 'Alex Morgan',
  username: 'alexmorgan-dev',
  initials: 'AM',
  email: 'alex.morgan@example.com',
  location: 'Demonstration profile',
}

export const analysis: AnalysisSummary = {
  repositories: 8,
  commits: 312,
  pullRequests: 74,
  periodLabel: 'January–December 2025',
  periodStart: '2025-01-01',
  periodEnd: '2025-12-31',
  lastAnalysed: '2026-01-06',
}

export interface Repository {
  name: string
  language: string
  commits: number
  pullRequests: number
}

/** Repositories included in the analysis. Totals match `analysis`. */
export const repositories: Repository[] = [
  { name: 'taskflow-api', language: 'C#', commits: 86, pullRequests: 21 },
  { name: 'taskflow-web', language: 'TypeScript', commits: 64, pullRequests: 16 },
  { name: 'pantry-planner', language: 'Python', commits: 48, pullRequests: 11 },
  { name: 'ledger-cli', language: 'Go', commits: 37, pullRequests: 8 },
  { name: 'weather-insights', language: 'TypeScript', commits: 29, pullRequests: 7 },
  { name: 'markdown-notes', language: 'Rust', commits: 22, pullRequests: 5 },
  { name: 'open-transit-sdk', language: 'Kotlin', commits: 18, pullRequests: 4 },
  { name: 'budget-sync', language: 'Python', commits: 8, pullRequests: 2 },
]
