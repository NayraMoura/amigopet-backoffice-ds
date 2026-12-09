export const tokens = {
  colors: {
    bg: {
      canvas: 'var(--color-bg-canvas)',
      surface: 'var(--color-bg-surface)',
      subtle: 'var(--color-bg-subtle)',
      brandSubtle: 'var(--color-bg-brand-subtle)',
    },
    text: {
      primary: 'var(--color-text-primary)',
      secondary: 'var(--color-text-secondary)',
      muted: 'var(--color-text-muted)',
      onBrand: 'var(--color-text-on-brand)',
    },
    border: {
      default: 'var(--color-border-default)',
    },
    action: {
      primary: 'var(--color-action-primary)',
      primaryHover: 'var(--color-action-primary-hover)',
    },
    status: {
      successBg: 'var(--color-status-success-bg)',
      successText: 'var(--color-status-success-text)',
      warningBg: 'var(--color-status-warning-bg)',
      warningText: 'var(--color-status-warning-text)',
      dangerBg: 'var(--color-status-danger-bg)',
      dangerText: 'var(--color-status-danger-text)',
      infoBg: 'var(--color-status-info-bg)',
      infoText: 'var(--color-status-info-text)',
    },
  },
  spacing: {
    1: 'var(--space-1)',
    2: 'var(--space-2)',
    3: 'var(--space-3)',
    4: 'var(--space-4)',
    6: 'var(--space-6)',
    8: 'var(--space-8)',
    12: 'var(--space-12)',
  },
  radius: {
    sm: 'var(--radius-sm)',
    md: 'var(--radius-md)',
    full: 'var(--radius-full)',
  },
  shadow: {
    sm: 'var(--shadow-sm)',
    md: 'var(--shadow-md)',
    lg: 'var(--shadow-lg)',
  },
} as const;

export type DesignTokens = typeof tokens;
