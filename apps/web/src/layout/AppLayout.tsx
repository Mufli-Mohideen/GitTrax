import { useEffect, useState } from 'react'
import { AppBar, Box, Drawer, IconButton, Toolbar } from '@mui/material'
import { Menu } from 'lucide-react'
import { Outlet, useLocation } from 'react-router'
import { ConnectGitHubPrompt } from '../components/ConnectGitHubPrompt'
import { useGitHubConnection } from '../context/githubConnection'
import { gh, SIDEBAR_WIDTH } from '../theme'
import { Logo } from './Logo'
import { Sidebar } from './Sidebar'

export function AppLayout() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const { status } = useGitHubConnection()
  const { pathname, hash } = useLocation()
  const requiresConnection = status !== 'connected' && pathname !== '/settings'

  useEffect(() => {
    if (!hash) window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash])

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh' }}>
      <AppBar
        position="fixed"
        color="inherit"
        elevation={0}
        sx={{
          display: { md: 'none' },
          borderBottom: 1,
          borderColor: 'divider',
          bgcolor: gh.canvas.inset,
        }}
      >
        <Toolbar variant="dense" sx={{ gap: 1 }}>
          <IconButton edge="start" aria-label="Open navigation" onClick={() => setMobileOpen(true)}>
            <Menu size={20} />
          </IconButton>
          <Logo showTagline={false} />
        </Toolbar>
      </AppBar>

      <Box component="aside" sx={{ width: { md: SIDEBAR_WIDTH }, flexShrink: { md: 0 } }}>
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={() => setMobileOpen(false)}
          ModalProps={{ keepMounted: true }}
          sx={{
            display: { xs: 'block', md: 'none' },
            '& .MuiDrawer-paper': { width: SIDEBAR_WIDTH, bgcolor: gh.canvas.inset },
          }}
        >
          <Sidebar onNavigate={() => setMobileOpen(false)} />
        </Drawer>
        <Drawer
          variant="permanent"
          open
          sx={{
            display: { xs: 'none', md: 'block' },
            '& .MuiDrawer-paper': {
              width: SIDEBAR_WIDTH,
              bgcolor: gh.canvas.inset,
              borderRight: 1,
              borderColor: 'divider',
            },
          }}
        >
          <Sidebar />
        </Drawer>
      </Box>

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          minWidth: 0,
          px: { xs: 2, sm: 3, lg: 5 },
          pt: { xs: 9, md: 4 },
          pb: 6,
        }}
      >
        <Box sx={{ maxWidth: 1200, mx: 'auto' }}>
          {requiresConnection ? <ConnectGitHubPrompt /> : <Outlet />}
        </Box>
      </Box>
    </Box>
  )
}
