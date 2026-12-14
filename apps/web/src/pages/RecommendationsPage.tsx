import { Hammer } from 'lucide-react'
import { EmptyState } from '../components/EmptyState'
import { PageHeader } from '../components/PageHeader'

export function RecommendationsPage() {
  return (
    <>
      <PageHeader title="Recommendations" description="Practical suggestions based on observed evidence." />
      <EmptyState icon={Hammer} title="In development" description="This section of the prototype is being built." />
    </>
  )
}
