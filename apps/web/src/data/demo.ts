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
