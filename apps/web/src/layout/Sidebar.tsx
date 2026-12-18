import {
  Avatar,
  Box,
  Divider,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Stack,
  Typography,
} from '@mui/material'
import { GitBranch } from 'lucide-react'
import { NavLink, useLocation } from 'react-router'
import { useGitHubConnection } from '../context/githubConnection'
import { gh } from '../theme'
import { developer } from '../data/demo'
import { Logo } from './Logo'
import { navItems } from './navigation'

interface SidebarProps {
  onNavigate?: () => void
}

function isActive(pathname: string, path: string) {
  return path === '/' ? pathname === '/' : pathname.startsWith(path)
}

export function Sidebar({ onNavigate }: SidebarProps) {
  const { pathname } = useLocation()
  const { status } = useGitHubConnection()
  const connected = status === 'connected'

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <Box sx={{ px: 2.5, py: 2.5 }}>
        <Logo />
      </Box>

      <Divider />

      <List component="nav" aria-label="Main navigation" sx={{ px: 1.5, py: 1.5, flexGrow: 1 }}>
        {navItems.map(({ label, path, icon: Icon }) => {
          const active = isActive(pathname, path)
          return (
            <ListItemButton
              key={path}
              component={NavLink}
              to={path}
              selected={active}
              onClick={onNavigate}
              sx={{
                mb: 0.25,
                py: 0.875,
                position: 'relative',
                color: active ? 'text.primary' : 'text.secondary',
                '&::before': {
                  content: '""',
                  position: 'absolute',
                  left: -12,
                  top: 8,
                  bottom: 8,
                  width: 3,
                  borderRadius: '0 3px 3px 0',
                  bgcolor: active ? gh.accent.emphasis : 'transparent',
                },
              }}
            >
              <ListItemIcon sx={{ minWidth: 34, color: 'inherit' }}>
                <Icon size={18} />
              </ListItemIcon>
              <ListItemText
                primary={label}
                slotProps={{
                  primary: { sx: { fontSize: '0.875rem', fontWeight: active ? 600 : 500 } },
                }}
              />
            </ListItemButton>
          )
        })}
      </List>

      <Box sx={{ px: 2.5, pb: 2 }}>
        <Typography variant="overline" color="text.secondary">
          GitHub account
        </Typography>
        <Stack direction="row" spacing={1} sx={{ alignItems: 'center', mt: 0.5, mb: 2 }}>
          <GitBranch size={16} />
          <Typography variant="body2" sx={{ flexGrow: 1 }} noWrap>
            {connected ? developer.username : 'Not connected'}
          </Typography>
          <Box
            aria-label={connected ? 'Connected' : 'Not connected'}
            sx={{
              width: 8,
              height: 8,
              borderRadius: '50%',
              bgcolor: connected ? 'success.main' : 'text.disabled',
            }}
          />
        </Stack>
      </Box>

      <Divider />

      <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center', px: 2.5, py: 2 }}>
        <Avatar
          sx={{ width: 34, height: 34, bgcolor: gh.accent.subtle, color: 'primary.main', border: 1, borderColor: gh.accent.muted, fontSize: '0.8125rem', fontWeight: 600 }}
        >
          {developer.initials}
        </Avatar>
        <Box sx={{ minWidth: 0 }}>
          <Typography variant="body2" sx={{ fontWeight: 600 }} noWrap>
            {developer.name}
          </Typography>
          <Typography variant="caption" color="text.secondary" noWrap component="p">
            {developer.email}
          </Typography>
        </Box>
      </Stack>
    </Box>
  )
}
