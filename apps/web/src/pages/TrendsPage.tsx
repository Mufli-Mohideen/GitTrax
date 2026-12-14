import { Hammer } from 'lucide-react'
import { EmptyState } from '../components/EmptyState'
import { PageHeader } from '../components/PageHeader'

export function TrendsPage() {
  return (
    <>
      <PageHeader title="Historical Trends" description="How observed patterns have changed across the analysis period." />
      <EmptyState icon={Hammer} title="In development" description="This section of the prototype is being built." />
    </>
  )
}
