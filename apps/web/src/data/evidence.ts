import type { AssessmentAreaId } from './assessments'

/**
 * Demonstration evidence records. References are fictional and are not linked
 * to real GitHub repositories, issues or pull requests.
 */

export type ActivityType = 'Commit' | 'Pull request' | 'Issue' | 'Review'

/** How a record relates to its assessment area. */
export type EvidenceSignal = 'supports' | 'improvement' | 'context'

export const signalLabels: Record<EvidenceSignal, string> = {
  supports: 'Supports an observed strength',
  improvement: 'Suggests an area for improvement',
  context: 'Context',
}

export interface EvidenceRecord {
  id: string
  date: string
  repository: string
  activityType: ActivityType
  reference: string
  title: string
  area: AssessmentAreaId
  signal: EvidenceSignal
  observation: string
  details: string
  facts: { label: string; value: string }[]
}

export const activityTypes: ActivityType[] = ['Commit', 'Pull request', 'Issue', 'Review']

export const evidence: EvidenceRecord[] = [
  {
    id: 'EV-001',
    date: '2025-01-20',
    repository: 'taskflow-api',
    activityType: 'Issue',
    reference: '#160',
    title: 'Reminder emails are sent twice',
    area: 'problem-resolution',
    signal: 'improvement',
    observation: 'Issue reopened 4 days after it was closed by your pull request.',
    details:
      'The original fix de-duplicated reminders for single tasks but not for recurring tasks. A second pull request resolved the remaining case and the issue stayed closed afterwards.',
    facts: [
      { label: 'Closed by', value: 'Pull request #162' },
      { label: 'Reopened after', value: '4 days' },
      { label: 'Finally resolved by', value: 'Pull request #165' },
    ],
  },
  {
    id: 'EV-002',
    date: '2025-02-11',
    repository: 'pantry-planner',
    activityType: 'Commit',
    reference: '4e1b9c2',
    title: 'Refactor expiry date calculation',
    area: 'code-quality',
    signal: 'improvement',
    observation: 'Lines from this change were later modified by a bug-fix commit.',
    details:
      'A follow-up commit titled “Fix off-by-one in expiry dates” changed 14 of the lines introduced here. This is one of three associated changes involving date-handling code.',
    facts: [
      { label: 'Lines changed', value: '312' },
      { label: 'Associated fix', value: '9ad03f1' },
      { label: 'Days until fix', value: '19' },
    ],
  },
  {
    id: 'EV-003',
    date: '2025-02-26',
    repository: 'taskflow-api',
    activityType: 'Review',
    reference: 'PR #172',
    title: 'Review: Introduce task labels',
    area: 'review-participation',
    signal: 'context',
    observation: 'Approved a 640-line pull request without written comments.',
    details:
      'The review was an approval with no inline or summary comments. Approvals without comments are common for small changes but provide less visible feedback on larger ones.',
    facts: [
      { label: 'Review state', value: 'Approved' },
      { label: 'Comments', value: '0' },
      { label: 'Lines in pull request', value: '640' },
    ],
  },
  {
    id: 'EV-004',
    date: '2025-03-18',
    repository: 'ledger-cli',
    activityType: 'Issue',
    reference: '#57',
    title: 'Import fails for CSV files with a byte-order mark',
    area: 'problem-resolution',
    signal: 'supports',
    observation: 'Closed by a pull request that added a regression test; not reopened.',
    details:
      'The closing pull request reproduced the problem in a test before fixing it. The issue remained closed for the rest of the analysis period.',
    facts: [
      { label: 'Closed by', value: 'Pull request #58' },
      { label: 'Tests changed', value: 'Yes' },
      { label: 'Reopened', value: 'No' },
    ],
  },
  {
    id: 'EV-005',
    date: '2025-03-25',
    repository: 'taskflow-api',
    activityType: 'Pull request',
    reference: '#188',
    title: 'Add pagination to task lists',
    area: 'review-follow-through',
    signal: 'supports',
    observation: 'Change request followed by a new commit the next day.',
    details:
      'The reviewer requested changes to the page-size limits. Your follow-up commit referenced both review comments and the pull request was approved afterwards.',
    facts: [
      { label: 'Review state', value: 'Changes requested' },
      { label: 'Follow-up commits', value: '1' },
      { label: 'Time to follow-up', value: '0.8 days' },
    ],
  },
  {
    id: 'EV-006',
    date: '2025-04-09',
    repository: 'pantry-planner',
    activityType: 'Pull request',
    reference: '#63',
    title: 'Generate shopping lists from meal plans',
    area: 'test-coverage',
    signal: 'improvement',
    observation: '54% of changed executable lines were covered by tests.',
    details:
      'This large feature pull request added tests for the happy path only. Error handling and unit conversion code were not exercised by the test suite.',
    facts: [
      { label: 'Changed executable lines', value: '512' },
      { label: 'Covered lines', value: '276 (54%)' },
      { label: 'Test files changed', value: '1' },
    ],
  },
  {
    id: 'EV-007',
    date: '2025-05-14',
    repository: 'pantry-planner',
    activityType: 'Pull request',
    reference: '#59',
    title: 'Export meal plans as PDF',
    area: 'review-follow-through',
    signal: 'improvement',
    observation: 'No commit followed the change request; the pull request was later closed.',
    details:
      'The reviewer requested changes to the export layout. No further commits were pushed and the pull request was closed without merging three weeks later.',
    facts: [
      { label: 'Review state', value: 'Changes requested' },
      { label: 'Follow-up commits', value: '0' },
      { label: 'Outcome', value: 'Closed without merging' },
    ],
  },
  {
    id: 'EV-008',
    date: '2025-05-28',
    repository: 'taskflow-api',
    activityType: 'Commit',
    reference: 'c71f2ab',
    title: 'Add recurring task scheduler',
    area: 'code-quality',
    signal: 'improvement',
    observation: 'Large change later associated with a bug fix after 27 days.',
    details:
      'The scheduler was introduced in a single 486-line commit. A later bug-fix commit corrected how monthly recurrences were calculated at month end.',
    facts: [
      { label: 'Lines changed', value: '486' },
      { label: 'Associated fix', value: 'e02d7b4' },
      { label: 'Days until fix', value: '27' },
    ],
  },
  {
    id: 'EV-009',
    date: '2025-06-12',
    repository: 'taskflow-api',
    activityType: 'Issue',
    reference: '#214',
    title: 'Task due dates accept invalid formats',
    area: 'problem-resolution',
    signal: 'improvement',
    observation: 'Issue reopened 5 days after closing; an input-validation case was missed.',
    details:
      'The first fix rejected malformed dates but still accepted ISO week dates. The issue was reopened by the reporter and resolved by a second pull request.',
    facts: [
      { label: 'Closed by', value: 'Pull request #219' },
      { label: 'Reopened after', value: '5 days' },
      { label: 'Finally resolved by', value: 'Pull request #224' },
    ],
  },
  {
    id: 'EV-010',
    date: '2025-06-20',
    repository: 'taskflow-api',
    activityType: 'Issue',
    reference: '#231',
    title: 'Empty task titles bypass validation',
    area: 'problem-resolution',
    signal: 'improvement',
    observation: 'Issue reopened after whitespace-only titles were still accepted.',
    details:
      'The fix checked for empty strings but not whitespace-only titles. This is the second input-validation issue in taskflow-api reopened in June.',
    facts: [
      { label: 'Closed by', value: 'Pull request #233' },
      { label: 'Reopened after', value: '8 days' },
      { label: 'Tests changed in fix', value: 'No' },
    ],
  },
  {
    id: 'EV-011',
    date: '2025-07-15',
    repository: 'weather-insights',
    activityType: 'Pull request',
    reference: '#41',
    title: 'Extract forecast parser into its own module',
    area: 'code-quality',
    signal: 'supports',
    observation: 'Refactoring with no later bug-fix associations during the period.',
    details:
      'The parser was split into small functions with accompanying tests. None of the changed lines were modified by bug-fix commits in the following five months.',
    facts: [
      { label: 'Lines changed', value: '204' },
      { label: 'Later bug-fix associations', value: '0' },
      { label: 'Coverage of changed lines', value: '88%' },
    ],
  },
  {
    id: 'EV-012',
    date: '2025-07-24',
    repository: 'pantry-planner',
    activityType: 'Review',
    reference: 'PR #71',
    title: 'Review: Add dietary preference filters',
    area: 'review-participation',
    signal: 'supports',
    observation: 'Comment review with four specific suggestions on query performance.',
    details:
      'The review identified an N+1 query and suggested an index. The author adopted three of the four suggestions.',
    facts: [
      { label: 'Review state', value: 'Commented' },
      { label: 'Comments', value: '4' },
      { label: 'Suggestions adopted', value: '3' },
    ],
  },
  {
    id: 'EV-013',
    date: '2025-08-07',
    repository: 'taskflow-web',
    activityType: 'Issue',
    reference: '#133',
    title: 'Filter state is lost on page refresh',
    area: 'problem-resolution',
    signal: 'supports',
    observation: 'Closed with an end-to-end test; remained closed.',
    details:
      'The fix stored filter state in the URL and added an end-to-end test covering refresh and back navigation.',
    facts: [
      { label: 'Closed by', value: 'Pull request #135' },
      { label: 'Tests changed', value: 'Yes' },
      { label: 'Reopened', value: 'No' },
    ],
  },
  {
    id: 'EV-014',
    date: '2025-08-12',
    repository: 'taskflow-web',
    activityType: 'Pull request',
    reference: '#145',
    title: 'Accessible date picker',
    area: 'review-follow-through',
    signal: 'supports',
    observation: 'Two follow-up commits addressed all review comments within two days.',
    details:
      'The reviewer requested keyboard navigation and screen-reader labels. Both were added in follow-up commits and the pull request was approved.',
    facts: [
      { label: 'Review state', value: 'Changes requested' },
      { label: 'Follow-up commits', value: '2' },
      { label: 'Time to follow-up', value: '1.4 days' },
    ],
  },
  {
    id: 'EV-015',
    date: '2025-08-19',
    repository: 'taskflow-web',
    activityType: 'Pull request',
    reference: '#148',
    title: 'Configurable dashboard widgets',
    area: 'test-coverage',
    signal: 'improvement',
    observation: '57% of changed executable lines were covered by tests.',
    details:
      'Widget configuration logic was tested, but drag-and-drop ordering and persistence were not. This follows the pattern of lower coverage on large pull requests.',
    facts: [
      { label: 'Changed executable lines', value: '430' },
      { label: 'Covered lines', value: '245 (57%)' },
      { label: 'Test files changed', value: '2' },
    ],
  },
  {
    id: 'EV-016',
    date: '2025-09-03',
    repository: 'taskflow-api',
    activityType: 'Commit',
    reference: '18be6d0',
    title: 'Normalise time zones in reminder scheduling',
    area: 'code-quality',
    signal: 'improvement',
    observation: 'Date-handling change later associated with a bug fix.',
    details:
      'A later fix corrected reminders around daylight-saving transitions. This is the third associated change involving date-handling utilities.',
    facts: [
      { label: 'Lines changed', value: '238' },
      { label: 'Associated fix', value: '5c90e1a' },
      { label: 'Days until fix', value: '31' },
    ],
  },
  {
    id: 'EV-017',
    date: '2025-09-16',
    repository: 'markdown-notes',
    activityType: 'Pull request',
    reference: '#22',
    title: 'Syntax highlighting themes',
    area: 'review-follow-through',
    signal: 'improvement',
    observation: 'No commit followed the change request.',
    details:
      'The reviewer asked for theme contrast to be checked. The pull request was merged by a maintainer without further commits from you.',
    facts: [
      { label: 'Review state', value: 'Changes requested' },
      { label: 'Follow-up commits', value: '0' },
      { label: 'Outcome', value: 'Merged by maintainer' },
    ],
  },
  {
    id: 'EV-018',
    date: '2025-10-08',
    repository: 'taskflow-web',
    activityType: 'Review',
    reference: 'PR #156',
    title: 'Review: Migrate to the new routing library',
    area: 'review-participation',
    signal: 'supports',
    observation: 'Requested changes with six specific, actionable comments.',
    details:
      'The review highlighted broken deep links and missing redirects. The author addressed all six comments before merging.',
    facts: [
      { label: 'Review state', value: 'Changes requested' },
      { label: 'Comments', value: '6' },
      { label: 'Comments resolved', value: '6' },
    ],
  },
  {
    id: 'EV-019',
    date: '2025-10-22',
    repository: 'taskflow-api',
    activityType: 'Issue',
    reference: '#262',
    title: 'Bulk update returns 500 for archived tasks',
    area: 'problem-resolution',
    signal: 'improvement',
    observation: 'Issue reopened when archived subtasks still caused an error.',
    details:
      'The fix handled archived tasks but not archived subtasks. A second change resolved it, together with a validation test for both cases.',
    facts: [
      { label: 'Closed by', value: 'Pull request #264' },
      { label: 'Reopened after', value: '3 days' },
      { label: 'Finally resolved by', value: 'Pull request #266' },
    ],
  },
  {
    id: 'EV-020',
    date: '2025-11-04',
    repository: 'taskflow-api',
    activityType: 'Pull request',
    reference: '#271',
    title: 'Add audit log endpoint',
    area: 'test-coverage',
    signal: 'supports',
    observation: '93% of changed executable lines were covered by tests.',
    details:
      'A small, focused pull request with unit and integration tests for every response path.',
    facts: [
      { label: 'Changed executable lines', value: '88' },
      { label: 'Covered lines', value: '82 (93%)' },
      { label: 'Test files changed', value: '3' },
    ],
  },
  {
    id: 'EV-021',
    date: '2025-11-19',
    repository: 'taskflow-api',
    activityType: 'Review',
    reference: 'PR #276',
    title: 'Review: Rate limiting for public endpoints',
    area: 'review-participation',
    signal: 'supports',
    observation: 'Approved with two suggestions on configuration defaults.',
    details: 'The review approved the change while suggesting safer default limits, which the author adopted.',
    facts: [
      { label: 'Review state', value: 'Approved' },
      { label: 'Comments', value: '2' },
      { label: 'Suggestions adopted', value: '2' },
    ],
  },
  {
    id: 'EV-022',
    date: '2025-12-02',
    repository: 'ledger-cli',
    activityType: 'Pull request',
    reference: '#74',
    title: 'Support multiple currencies',
    area: 'test-coverage',
    signal: 'supports',
    observation: '86% of changed executable lines were covered by tests.',
    details:
      'Currency conversion and rounding were covered by table-driven tests. This reflects the higher coverage seen in later months.',
    facts: [
      { label: 'Changed executable lines', value: '164' },
      { label: 'Covered lines', value: '141 (86%)' },
      { label: 'Test files changed', value: '2' },
    ],
  },
  {
    id: 'EV-023',
    date: '2025-12-09',
    repository: 'open-transit-sdk',
    activityType: 'Pull request',
    reference: '#12',
    title: 'Retry policy for feed downloads',
    area: 'review-follow-through',
    signal: 'improvement',
    observation: 'No commit followed the change request; the pull request was closed.',
    details:
      'The reviewer requested configurable back-off. No further commits were pushed and the pull request was closed without merging.',
    facts: [
      { label: 'Review state', value: 'Changes requested' },
      { label: 'Follow-up commits', value: '0' },
      { label: 'Outcome', value: 'Closed without merging' },
    ],
  },
]

export function getEvidence(id: string | null | undefined): EvidenceRecord | undefined {
  return evidence.find((record) => record.id === id)
}
