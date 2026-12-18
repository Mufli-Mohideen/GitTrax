import type { AssessmentAreaId } from './assessments'

/** Demonstration recommendations derived from the sample evidence. */

export interface Recommendation {
  id: string
  title: string
  area: AssessmentAreaId
  /** The observed pattern this recommendation responds to. */
  observation: string
  actions: string[]
  /** Evidence record ids (see data/evidence.ts). */
  evidenceIds: string[]
}

export const recommendations: Recommendation[] = [
  {
    id: 'improve-test-coverage',
    title: 'Maintain test coverage on larger feature changes',
    area: 'test-coverage',
    observation:
      'Pull requests with more than 400 changed lines had 58% coverage of changed code, compared with 81% for pull requests under 100 lines.',
    actions: [
      'Split large features into smaller pull requests that each include their own tests.',
      'Check the coverage report on new lines before requesting review.',
      'Add tests for error handling and edge cases, not only the expected path.',
    ],
    evidenceIds: ['EV-006', 'EV-015', 'EV-020'],
  },
  {
    id: 'review-reopening',
    title: 'Review issue reopening patterns in input validation',
    area: 'problem-resolution',
    observation:
      'Six of the eight reopened issues were in taskflow-api and involved input-validation edge cases that the first fix did not cover.',
    actions: [
      'Reproduce the reported problem in a failing test before writing the fix.',
      'List boundary cases (empty, whitespace-only, unusual formats) in the pull request description.',
      'Ask the issue reporter to confirm the fix before closing when the cause is unclear.',
    ],
    evidenceIds: ['EV-009', 'EV-010', 'EV-019', 'EV-004'],
  },
  {
    id: 'respond-to-change-requests',
    title: 'Respond to every formal change request',
    area: 'review-follow-through',
    observation:
      'Five of 23 formal change requests had no subsequent commit. Three of those pull requests were later closed without merging.',
    actions: [
      'Reply to each change request with a follow-up commit or a comment explaining your decision.',
      'If you no longer plan to continue a pull request, close it with a short note for the reviewer.',
      'Review open pull requests with pending change requests at the start of each week.',
    ],
    evidenceIds: ['EV-007', 'EV-017', 'EV-023', 'EV-014'],
  },
  {
    id: 'increase-review-participation',
    title: 'Broaden your code-review participation',
    area: 'review-participation',
    observation:
      '29 of your 36 reviews were in two repositories, and some large pull requests were approved without written feedback.',
    actions: [
      'Review pull requests in other repositories you contribute to, such as pantry-planner and ledger-cli.',
      'Leave at least a short summary comment when approving large pull requests.',
      'Set a regular time each week for reviewing teammates’ pull requests.',
    ],
    evidenceIds: ['EV-003', 'EV-018', 'EV-012'],
  },
  {
    id: 'date-handling-regressions',
    title: 'Add regression checks for date-handling changes',
    area: 'code-quality',
    observation:
      'Three changes involving date-handling code were later associated with bug fixes, two of them in taskflow-api.',
    actions: [
      'Add tests for boundary dates such as month ends, leap years and daylight-saving transitions.',
      'Prefer shared, well-tested date utilities over new date arithmetic.',
      'Ask reviewers to pay particular attention to date logic in large changes.',
    ],
    evidenceIds: ['EV-002', 'EV-008', 'EV-016'],
  },
]

export function getRecommendationForArea(area: AssessmentAreaId): Recommendation | undefined {
  return recommendations.find((recommendation) => recommendation.area === area)
}
