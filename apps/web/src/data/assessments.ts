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
  },
  {
    id: 'code-quality',
    title: 'Code Quality & Maintainability',
    icon: Bug,
    level: 'developing',
    headline: { value: '12', label: 'changes later associated with bug fixes' },
    summary:
      'A small share of your changes were later modified by commits that reference a bug fix, mostly in two repositories.',
  },
  {
    id: 'test-coverage',
    title: 'Test Coverage Maintenance',
    icon: FlaskConical,
    level: 'improvement',
    headline: { value: '72%', label: 'of changed production lines covered by tests' },
    summary:
      'Coverage of changed executable code is moderate. Larger feature pull requests were less likely to include tests.',
  },
  {
    id: 'review-follow-through',
    title: 'Code-Review Follow-Through',
    icon: MessageSquareReply,
    level: 'developing',
    headline: { value: '78%', label: 'of change requests followed by a new commit' },
    summary:
      'You usually respond to formal change requests with further commits, although some requests had no visible follow-up.',
  },
  {
    id: 'review-participation',
    title: 'Code-Review Participation',
    icon: MessagesSquare,
    level: 'developing',
    headline: { value: '36', label: 'reviews submitted on others’ pull requests' },
    summary:
      'You review regularly in three repositories. Review activity increased during the second half of the year.',
  },
]

export function getAssessment(id: string | undefined): Assessment | undefined {
  return assessments.find((assessment) => assessment.id === id)
}
