'use client';

import type { ReactNode } from 'react';

interface ButtonProps {
  children: ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary';
  disabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
  fullWidth?: boolean;
}

export function Button({
  children,
  onClick,
  variant = 'primary',
  disabled = false,
  type = 'button',
  fullWidth = true,
}: ButtonProps) {
  const isPrimary = variant === 'primary';

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      style={{
        width: fullWidth ? '100%' : 'auto',
        height: '36px',
        paddingTop: '6px',
        paddingBottom: '6px',
        paddingLeft: '16px',
        paddingRight: '16px',
        backgroundColor: isPrimary
          ? disabled
            ? 'var(--color-border-decorative)'
            : 'var(--color-bg-brand)'
          : 'var(--color-bg-primary)',
        color: isPrimary
          ? 'var(--color-text-regular-inverse)'
          : disabled
            ? 'var(--color-border-decorative)'
            : 'var(--color-bg-brand)',
        border: isPrimary
          ? 'none'
          : `1px solid ${disabled ? 'var(--color-border-decorative)' : 'var(--color-border-brand-interactive)'}`,
        borderRadius: 'var(--radius-x-small)',
        fontFamily: 'var(--font-sans)',
        fontSize: '1rem',
        fontWeight: 600,
        lineHeight: '1.5rem',
        cursor: disabled ? 'not-allowed' : 'pointer',
        transition: 'background-color 0.15s ease, border-color 0.15s ease, color 0.15s ease',
      }}
    >
      {children}
    </button>
  );
}
