/**
 * Monthly demonstration data for January–December 2025.
 * Totals are consistent with the overview and assessment pages.
 */

export interface MonthlyActivity {
  /** ISO month, e.g. "2025-01". */
  month: string
  /** Short label for chart axes. */
  label: string
  /** Share of changed executable production lines covered by tests (%). */
  coverage: number
  issuesClosed: number
  issuesReopened: number
  commits: number
  /** Changes made this month that were later associated with a bug fix. */
  bugFixAssociated: number
  changeRequests: number
  changeRequestsFollowed: number
  reviewsSubmitted: number
  pullRequests: number
}

const rows: [string, number, number, number, number, number, number, number, number, number][] = [
  // label, coverage, closed, reopened, commits, bugFix, requests, followed, reviews, PRs
  ['Jan', 64, 3, 1, 22, 2, 2, 1, 1, 5],
  ['Feb', 67, 4, 1, 25, 1, 1, 1, 2, 6],
  ['Mar', 68, 5, 0, 28, 2, 3, 2, 2, 7],
  ['Apr', 70, 4, 1, 24, 1, 2, 2, 3, 6],
  ['May', 71, 3, 0, 26, 1, 2, 1, 2, 6],
  ['Jun', 72, 5, 2, 30, 2, 2, 2, 3, 7],
  ['Jul', 73, 4, 0, 27, 0, 1, 1, 4, 6],
  ['Aug', 74, 6, 1, 29, 1, 3, 3, 3, 7],
  ['Sep', 76, 4, 0, 31, 1, 2, 1, 4, 7],
  ['Oct', 74, 5, 1, 25, 0, 2, 2, 4, 6],
  ['Nov', 76, 4, 1, 24, 1, 2, 2, 5, 6],
  ['Dec', 75, 3, 0, 21, 0, 1, 0, 3, 5],
]

export const monthlyActivity: MonthlyActivity[] = rows.map(
  ([label, coverage, issuesClosed, issuesReopened, commits, bugFixAssociated, changeRequests, changeRequestsFollowed, reviewsSubmitted, pullRequests], index) => ({
    month: `2025-${String(index + 1).padStart(2, '0')}`,
    label,
    coverage,
    issuesClosed,
    issuesReopened,
    commits,
    bugFixAssociated,
    changeRequests,
    changeRequestsFollowed,
    reviewsSubmitted,
    pullRequests,
  }),
)

export function sumBy(data: MonthlyActivity[], key: keyof Omit<MonthlyActivity, 'month' | 'label'>): number {
  return data.reduce((total, row) => total + row[key], 0)
}
