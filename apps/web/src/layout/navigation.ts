import {
  ClipboardCheck,
  FileSearch,
  LayoutDashboard,
  Lightbulb,
  Settings,
  TrendingUp,
  type LucideIcon,
} from 'lucide-react'

export interface NavItem {
  label: string
  path: string
  icon: LucideIcon
}

export const navItems: NavItem[] = [
  { label: 'Overview', path: '/', icon: LayoutDashboard },
  { label: 'Engineering Practices', path: '/practices', icon: ClipboardCheck },
  { label: 'Historical Trends', path: '/trends', icon: TrendingUp },
  { label: 'Evidence Explorer', path: '/evidence', icon: FileSearch },
  { label: 'Recommendations', path: '/recommendations', icon: Lightbulb },
  { label: 'Settings', path: '/settings', icon: Settings },
]
