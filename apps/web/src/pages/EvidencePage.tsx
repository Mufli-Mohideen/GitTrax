import { Hammer } from 'lucide-react'
import { EmptyState } from '../components/EmptyState'
import { PageHeader } from '../components/PageHeader'

export function EvidencePage() {
  return (
    <>
      <PageHeader title="Evidence Explorer" description="The GitHub activity behind each assessment." />
      <EmptyState icon={Hammer} title="In development" description="This section of the prototype is being built." />
    </>
  )
}
