import {
  Bug,
  CircleCheck,
  FlaskConical,
  MessageSquareReply,
  MessagesSquare,
  type LucideIcon,
} from 'lucide-react'

/** Demonstration data only — see data/demo.ts. */

export type AssessmentAreaId =
  | 'problem-resolution'
  | 'code-quality'
  | 'test-coverage'
  | 'review-follow-through'
  | 'review-participation'

export type AssessmentLevel = 'strength' | 'developing' | 'improvement'

export const levelLabels: Record<AssessmentLevel, string> = {
  strength: 'Strength observed',
  developing: 'Developing pattern',
  improvement: 'Area for improvement',
}

export interface AssessmentMetric {
  label: string
  value: string
  context?: string
}

export interface Assessment {
  id: AssessmentAreaId
  title: string
  icon: LucideIcon
  level: AssessmentLevel
  headline: {
    value: string
    label: string
  }
  summary: string
  /** What the practice area looks at, in plain language. */
  whatIsAssessed: string
  /** Which GitHub artifacts the assessment is based on. */
  sources: string[]
  metrics: AssessmentMetric[]
  /** The current assessment, written as an interpretation rather than a verdict. */
  assessment: string
  observations: string[]
  /** What the evidence cannot tell us. */
  limitations: string
}

export const assessments: Assessment[] = [
  {
    id: 'problem-resolution',
    title: 'Problem Resolution',
    icon: CircleCheck,
    level: 'strength',
    headline: { value: '84%', label: 'of associated issues remained closed' },
    summary:
      'Most issues closed through your commits and pull requests were not reopened during the observation period.',
    whatIsAssessed:
      'Whether issues you close through your commits and pull requests stay resolved, or are later reopened because the problem was not fully fixed.',
    sources: ['Issues and issue history', 'Commits and pull requests that close issues'],
    metrics: [
      { label: 'Issues closed through your work', value: '50' },
      { label: 'Remained closed', value: '42', context: '84% of closed issues' },
      { label: 'Reopened', value: '8', context: '16% of closed issues' },
      { label: 'Median days until reopening', value: '6' },
    ],
    assessment:
      'Your fixes generally appear to resolve the reported problem. Reopened issues were concentrated in one repository and in a specific kind of change, which suggests a focused area to review rather than a broad pattern.',
    observations: [
      'Six of the eight reopened issues were in taskflow-api and involved input-validation edge cases.',
      'Issues closed by a pull request that also changed tests were reopened less often (2 of 31) than those closed without test changes (6 of 19).',
      'No issue was reopened more than once.',
    ],
    limitations:
      'An issue can be reopened for reasons unrelated to the original fix, such as changed requirements. Issues that were never linked to a commit or pull request are not included.',
  },
  {
    id: 'code-quality',
    title: 'Code Quality & Maintainability',
    icon: Bug,
    level: 'developing',
    headline: { value: '12', label: 'changes later associated with bug fixes' },
    summary:
      'A small share of your changes were later modified by commits that reference a bug fix, mostly in two repositories.',
    whatIsAssessed:
      'Whether your changes are later modified by commits that describe a bug fix. Frequent follow-up fixes can indicate code that is harder to maintain or less thoroughly checked.',
    sources: ['Commits and code changes', 'Bug-fix commits and the lines they modify'],
    metrics: [
      { label: 'Commits analysed', value: '312' },
      { label: 'Changes later associated with bug fixes', value: '12', context: '3.8% of commits' },
      { label: 'Median days until associated fix', value: '23' },
      { label: 'Repositories involved', value: '4' },
    ],
    assessment:
      'Most of your changes were not followed by bug fixes. The associated changes tend to be large and are concentrated in two repositories, which makes them a practical starting point for improvement.',
    observations: [
      'Nine of the twelve associated changes modified more than 200 lines.',
      'taskflow-api (5) and pantry-planner (4) account for most of the associated changes.',
      'Changes to date-handling utilities were associated with later fixes on three occasions.',
    ],
    limitations:
      'Bug-fix associations are inferred from commit messages and changed lines. A later fix to the same lines does not prove the original change introduced the defect.',
  },
  {
    id: 'test-coverage',
    title: 'Test Coverage Maintenance',
    icon: FlaskConical,
    level: 'improvement',
    headline: { value: '72%', label: 'of changed production lines covered by tests' },
    summary:
      'Coverage of changed executable code is moderate. Larger feature pull requests were less likely to include tests.',
    whatIsAssessed:
      'How much of the executable production code you changed was exercised by automated tests, based on coverage reports attached to your pull requests.',
    sources: ['Pull request code changes', 'Test coverage reports from continuous integration'],
    metrics: [
      { label: 'Changed executable lines', value: '9,840' },
      { label: 'Covered by tests', value: '7,085', context: '72% of changed lines' },
      { label: 'Pull requests with test changes', value: '49 of 74', context: '66% of pull requests' },
      { label: 'Monthly range', value: '64–76%' },
    ],
    assessment:
      'Coverage of your changed code is moderate and improved over the year. Larger feature pull requests were noticeably less likely to include tests, which is the clearest opportunity for improvement.',
    observations: [
      'Pull requests with fewer than 100 changed lines had 81% coverage; those with more than 400 changed lines had 58%.',
      'taskflow-api had the highest coverage of changed lines (84%) and pantry-planner the lowest (55%).',
      'Monthly coverage rose from 64% in January to 75% in December.',
    ],
    limitations:
      'Coverage shows which lines were executed by tests, not whether the tests check meaningful behaviour. Repositories without coverage reports are excluded from this area.',
  },
  {
    id: 'review-follow-through',
    title: 'Code-Review Follow-Through',
    icon: MessageSquareReply,
    level: 'developing',
    headline: { value: '78%', label: 'of change requests followed by a new commit' },
    summary:
      'You usually respond to formal change requests with further commits, although some requests had no visible follow-up.',
    whatIsAssessed:
      'How you respond when a reviewer formally requests changes on your pull request — specifically, whether at least one further commit follows the request.',
    sources: ['Code-review states on your pull requests', 'Commits made after a change request'],
    metrics: [
      { label: 'Formal change requests received', value: '23' },
      { label: 'Followed by a new commit', value: '18', context: '78% of requests' },
      { label: 'No visible follow-up', value: '5' },
      { label: 'Median time to follow-up commit', value: '1.6 days' },
    ],
    assessment:
      'You usually act on formal change requests, often within two days. A few requests had no visible follow-up, mainly on pull requests that were later closed.',
    observations: [
      'Three of the five requests without follow-up were on pull requests that were closed without merging.',
      'Follow-up commit messages often referred directly to the reviewer’s comments.',
      'All three change requests received in August were followed by a new commit.',
    ],
    limitations:
      'A follow-up commit shows a response, not whether it fully addressed the reviewer’s concern. Discussion that happened outside GitHub is not visible.',
  },
  {
    id: 'review-participation',
    title: 'Code-Review Participation',
    icon: MessagesSquare,
    level: 'developing',
    headline: { value: '36', label: 'reviews submitted on others’ pull requests' },
    summary:
      'You review regularly in three repositories. Review activity increased during the second half of the year.',
    whatIsAssessed:
      'How often you review other people’s pull requests and what kind of feedback you give. Reviewing is an important part of collaborative engineering.',
    sources: ['Reviews you submitted', 'Review comments you wrote'],
    metrics: [
      { label: 'Reviews submitted', value: '36' },
      { label: 'Approvals / change requests / comments', value: '21 / 9 / 6' },
      { label: 'Review comments written', value: '58' },
      { label: 'Repositories reviewed in', value: '3' },
    ],
    assessment:
      'You review regularly in the repositories you work on most, and your activity grew during the year. Reviews are concentrated in a small number of repositories.',
    observations: [
      'Reviews increased from 1–2 per month in the first quarter to 3–5 per month in the last quarter.',
      'Most reviews (29 of 36) were in taskflow-api and taskflow-web.',
      'About a quarter of your reviews (9) requested changes, usually with specific comments.',
    ],
    limitations:
      'Review counts do not reflect review depth or quality. Informal feedback outside GitHub reviews is not captured.',
  },
]

export function getAssessment(id: string | undefined): Assessment | undefined {
  return assessments.find((assessment) => assessment.id === id)
}
