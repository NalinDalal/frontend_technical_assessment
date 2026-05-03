// theme.js

export const theme = {
  colors: {
    background: '#0f172a',
    surface: '#1e293b',
    surfaceHover: '#334155',
    primary: '#6366f1',
    primaryHover: '#818cf8',
    accent: '#22d3ee',
    text: '#f1f5f9',
    textMuted: '#94a3b8',
    border: '#334155',
    success: '#22c55e',
    warning: '#f59e0b',
    error: '#ef4444',
  },
  shadows: {
    sm: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
    md: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
    lg: '0 10px 15px -3px rgb(0 0 0 / 0.1)',
    glow: '0 0 20px rgba(99, 102, 241, 0.3)',
  },
  fonts: {
    family: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    size: {
      xs: '11px',
      sm: '12px',
      md: '14px',
      lg: '16px',
      xl: '18px',
    },
  },
  spacing: {
    xs: '4px',
    sm: '8px',
    md: '12px',
    lg: '16px',
    xl: '24px',
  },
  borderRadius: {
    sm: '4px',
    md: '8px',
    lg: '12px',
  },
  transitions: {
    fast: '150ms ease',
    normal: '250ms ease',
  },
  nodeColors: {
    customInput: '#22d3ee',
    llm: '#a78bfa',
    customOutput: '#22c55e',
    text: '#fbbf24',
  },
};

export const nodeStyles = {
  container: {
    ...theme,
    minWidth: 200,
    borderRadius: theme.borderRadius.md,
    boxShadow: theme.shadows.md,
    fontFamily: theme.fonts.family,
  },
  header: {
    fontWeight: 600,
    fontSize: theme.fonts.size.md,
    padding: theme.spacing.sm,
    borderBottom: `1px solid ${theme.colors.border}`,
    marginBottom: theme.spacing.sm,
  },
  input: {
    backgroundColor: theme.colors.surface,
    border: `1px solid ${theme.colors.border}`,
    borderRadius: theme.borderRadius.sm,
    color: theme.colors.text,
    padding: theme.spacing.sm,
    fontSize: theme.fonts.size.sm,
    outline: 'none',
    transition: theme.transitions.fast,
    '&:focus': {
      borderColor: theme.colors.primary,
      boxShadow: theme.shadows.glow,
    },
  },
  label: {
    fontSize: theme.fonts.size.xs,
    color: theme.colors.textMuted,
    marginBottom: theme.spacing.xs,
    display: 'block',
  },
  select: {
    backgroundColor: theme.colors.surface,
    border: `1px solid ${theme.colors.border}`,
    borderRadius: theme.borderRadius.sm,
    color: theme.colors.text,
    padding: theme.spacing.sm,
    fontSize: theme.fonts.size.sm,
    outline: 'none',
    cursor: 'pointer',
  },
};

export default theme;