import { Hammer } from 'lucide-react'
import { EmptyState } from '../components/EmptyState'
import { PageHeader } from '../components/PageHeader'

export function PracticesPage() {
  return (
    <>
      <PageHeader title="Engineering Practices" description="How each engineering practice is assessed and what the evidence shows." />
      <EmptyState icon={Hammer} title="In development" description="This section of the prototype is being built." />
    </>
  )
}
