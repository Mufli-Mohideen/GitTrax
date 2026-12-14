import { Hammer } from 'lucide-react'
import { EmptyState } from '../components/EmptyState'
import { PageHeader } from '../components/PageHeader'

export function OverviewPage() {
  return (
    <>
      <PageHeader title="Overview" description="A summary of what your GitHub activity suggests about your engineering practices." />
      <EmptyState icon={Hammer} title="In development" description="This section of the prototype is being built." />
    </>
  )
}
