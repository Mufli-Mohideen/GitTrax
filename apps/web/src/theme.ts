import { createTheme } from '@mui/material/styles'

/**
 * Colour tokens modelled on GitHub's dark default palette, so the prototype
 * feels familiar to developers who use GitHub every day.
 */
export const gh = {
  canvas: {
    inset: '#010409',
    default: '#0d1117',
    subtle: '#161b22',
    overlay: '#161b22',
  },
  border: {
    default: '#30363d',
    muted: '#21262d',
  },
  fg: {
    default: '#e6edf3',
    muted: '#9198a1',
    subtle: '#6e7681',
  },
  accent: {
    fg: '#4493f8',
    emphasis: '#1f6feb',
    light: '#79c0ff',
    subtle: 'rgba(56, 139, 253, 0.1)',
    muted: 'rgba(56, 139, 253, 0.4)',
  },
  success: {
    fg: '#3fb950',
    emphasis: '#238636',
    hover: '#2ea043',
    subtle: 'rgba(46, 160, 67, 0.15)',
    muted: 'rgba(46, 160, 67, 0.4)',
  },
  attention: {
    fg: '#d29922',
    subtle: 'rgba(187, 128, 9, 0.15)',
    muted: 'rgba(187, 128, 9, 0.4)',
  },
  severe: { fg: '#db6d28' },
  danger: { fg: '#f85149' },
  neutral: {
    subtle: 'rgba(110, 118, 129, 0.1)',
    muted: 'rgba(110, 118, 129, 0.4)',
    hover: 'rgba(177, 186, 196, 0.08)',
    selected: 'rgba(177, 186, 196, 0.12)',
  },
  button: {
    bg: '#21262d',
    hoverBg: '#30363d',
    border: 'rgba(240, 246, 252, 0.1)',
    hoverBorder: '#8b949e',
  },
} as const

export const monospaceFont =
  'ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, "Liberation Mono", monospace'

export const SIDEBAR_WIDTH = 256

export const chartColors = {
  primary: gh.accent.fg,
  positive: gh.success.fg,
  neutral: gh.fg.subtle,
  warning: gh.severe.fg,
  grid: gh.border.muted,
  axis: gh.fg.muted,
  axisLine: gh.border.default,
  background: gh.canvas.default,
} as const

export const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: { main: gh.accent.fg, light: gh.accent.light, dark: gh.accent.emphasis, contrastText: '#ffffff' },
    success: { main: gh.success.fg },
    warning: { main: gh.attention.fg },
    error: { main: gh.danger.fg },
    info: { main: gh.accent.fg },
    text: { primary: gh.fg.default, secondary: gh.fg.muted, disabled: gh.fg.subtle },
    divider: gh.border.default,
    background: { default: gh.canvas.default, paper: gh.canvas.default },
    action: { hover: gh.neutral.hover, selected: gh.neutral.selected },
  },
  shape: { borderRadius: 6 },
  spacing: 8,
  typography: {
    fontFamily:
      '-apple-system, BlinkMacSystemFont, "Segoe UI", "Noto Sans", Helvetica, Arial, sans-serif',
    h1: { fontSize: '1.75rem', fontWeight: 600, letterSpacing: '-0.01em' },
    h2: { fontSize: '1.375rem', fontWeight: 600 },
    h3: { fontSize: '1.125rem', fontWeight: 600 },
    h4: { fontSize: '1rem', fontWeight: 600 },
    subtitle1: { fontSize: '0.9375rem', fontWeight: 500 },
    subtitle2: { fontSize: '0.8125rem', fontWeight: 600 },
    body1: { fontSize: '0.9375rem' },
    body2: { fontSize: '0.875rem' },
    caption: { fontSize: '0.75rem' },
    overline: { fontSize: '0.6875rem', fontWeight: 600, letterSpacing: '0.08em' },
    button: { textTransform: 'none', fontWeight: 500 },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: { WebkitFontSmoothing: 'antialiased' },
      },
    },
    MuiPaper: {
      defaultProps: { elevation: 0 },
      styleOverrides: {
        // MUI lightens dark-mode surfaces with a gradient; GitHub uses flat surfaces.
        root: { backgroundImage: 'none' },
        outlined: { borderColor: gh.border.default },
      },
    },
    MuiCard: {
      defaultProps: { variant: 'outlined' },
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: {
          borderRadius: 6,
          variants: [
            {
              // GitHub's primary buttons are green.
              props: { variant: 'contained', color: 'primary' },
              style: {
                backgroundColor: gh.success.emphasis,
                color: '#ffffff',
                border: `1px solid ${gh.button.border}`,
                '&:hover': { backgroundColor: gh.success.hover },
                '&.Mui-disabled': { backgroundColor: 'rgba(35, 134, 54, 0.6)', color: 'rgba(255, 255, 255, 0.7)' },
              },
            },
          ],
        },
        outlined: {
          backgroundColor: gh.button.bg,
          borderColor: gh.button.border,
          color: gh.fg.default,
          '&:hover': { backgroundColor: gh.button.hoverBg, borderColor: gh.button.hoverBorder },
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          backgroundColor: gh.canvas.default,
          '& .MuiOutlinedInput-notchedOutline': { borderColor: gh.border.default },
          '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: gh.button.hoverBorder },
          '&.Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: gh.accent.emphasis, borderWidth: 1 },
          '&.Mui-focused': { boxShadow: `0 0 0 3px ${gh.accent.subtle}` },
        },
      },
    },
    MuiToggleButton: {
      styleOverrides: {
        root: {
          borderColor: gh.border.default,
          color: gh.fg.muted,
          backgroundColor: gh.button.bg,
          '&:hover': { backgroundColor: gh.button.hoverBg },
          '&.Mui-selected': { backgroundColor: gh.canvas.default, color: gh.fg.default, fontWeight: 600 },
          '&.Mui-selected:hover': { backgroundColor: gh.canvas.subtle },
        },
      },
    },
    MuiPopover: {
      styleOverrides: {
        paper: { backgroundColor: gh.canvas.overlay, border: `1px solid ${gh.border.default}` },
      },
    },
    MuiMenu: {
      styleOverrides: {
        paper: { backgroundColor: gh.canvas.overlay, border: `1px solid ${gh.border.default}` },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: { fontWeight: 500 },
        sizeSmall: { height: 24 },
        outlined: { borderColor: gh.border.default },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        head: { fontWeight: 600, color: gh.fg.muted, fontSize: '0.8125rem', backgroundColor: gh.canvas.subtle },
        root: { borderColor: gh.border.muted },
      },
    },
    MuiTableRow: {
      styleOverrides: {
        root: {
          '&.Mui-selected, &.Mui-selected:hover': { backgroundColor: gh.accent.subtle },
        },
      },
    },
    MuiTooltip: {
      styleOverrides: {
        tooltip: { backgroundColor: '#3d444d', color: gh.fg.default, fontSize: '0.75rem' },
      },
    },
    MuiListItemButton: {
      styleOverrides: {
        root: {
          borderRadius: 6,
          '&:hover': { backgroundColor: gh.neutral.hover },
          '&.Mui-selected': { backgroundColor: gh.neutral.selected },
          '&.Mui-selected:hover': { backgroundColor: gh.neutral.selected },
        },
      },
    },
    MuiTab: {
      styleOverrides: {
        root: { color: gh.fg.muted, '&.Mui-selected': { color: gh.fg.default, fontWeight: 600 } },
      },
    },
    MuiTabs: {
      styleOverrides: {
        // GitHub's underline navigation uses a coral indicator.
        indicator: { backgroundColor: '#f78166' },
      },
    },
    MuiLinearProgress: {
      styleOverrides: {
        root: { backgroundColor: gh.accent.subtle },
      },
    },
  },
})
