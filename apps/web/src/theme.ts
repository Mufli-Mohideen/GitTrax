import { alpha, createTheme } from '@mui/material/styles'

const charcoal = '#1f2328'
const slate = '#59636e'
const border = '#e4e7eb'
const accent = '#0f766e'

export const SIDEBAR_WIDTH = 256

export const chartColors = {
  primary: accent,
  primaryLight: '#5eaaa2',
  neutral: '#9aa4ae',
  warning: '#c2410c',
  grid: '#eef0f2',
  axis: slate,
} as const

export const theme = createTheme({
  palette: {
    mode: 'light',
    primary: { main: accent, dark: '#115e59', light: '#ccebe7', contrastText: '#ffffff' },
    success: { main: '#15803d' },
    warning: { main: '#b45309' },
    error: { main: '#b91c1c' },
    info: { main: '#0369a1' },
    text: { primary: charcoal, secondary: slate },
    divider: border,
    background: { default: '#fafbfb', paper: '#ffffff' },
  },
  shape: { borderRadius: 8 },
  spacing: 8,
  typography: {
    fontFamily:
      '"Inter", system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
    h1: { fontSize: '1.75rem', fontWeight: 600, letterSpacing: '-0.015em' },
    h2: { fontSize: '1.375rem', fontWeight: 600, letterSpacing: '-0.01em' },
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
    MuiButton: {
      defaultProps: { disableElevation: true },
    },
    MuiPaper: {
      defaultProps: { elevation: 0 },
      styleOverrides: {
        outlined: { borderColor: border },
      },
    },
    MuiCard: {
      defaultProps: { variant: 'outlined' },
    },
    MuiChip: {
      styleOverrides: {
        root: { fontWeight: 500 },
        sizeSmall: { height: 24 },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        head: { fontWeight: 600, color: slate, fontSize: '0.8125rem' },
        root: { borderColor: border },
      },
    },
    MuiTooltip: {
      styleOverrides: {
        tooltip: { backgroundColor: charcoal, fontSize: '0.75rem' },
      },
    },
    MuiListItemButton: {
      styleOverrides: {
        root: {
          borderRadius: 6,
          '&.Mui-selected': { backgroundColor: alpha(accent, 0.08) },
          '&.Mui-selected:hover': { backgroundColor: alpha(accent, 0.12) },
        },
      },
    },
  },
})
