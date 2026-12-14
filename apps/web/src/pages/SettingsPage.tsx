import { Hammer } from 'lucide-react'
import { EmptyState } from '../components/EmptyState'
import { PageHeader } from '../components/PageHeader'

export function SettingsPage() {
  return (
    <>
      <PageHeader title="Settings" description="Manage your GitHub connection and analysis preferences." />
      <EmptyState icon={Hammer} title="In development" description="This section of the prototype is being built." />
    </>
  )
}
