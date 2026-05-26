'use client';

import { CirclePlus } from 'lucide-react';

interface LinkWithIconProps {
  label: string;
  onClick?: () => void;
}

export function LinkWithIcon({ label, onClick }: LinkWithIconProps) {
  return (
    <button
      onClick={onClick}
      className="flex w-full items-center gap-3"
      style={{
        padding: '14px 16px',
        backgroundColor: 'var(--color-bg-primary)',
        borderBottom: '1px solid var(--color-border-decorative)',
        color: 'var(--color-icon-interactive)',
        border: 'none',
        borderBottomWidth: '1px',
        borderBottomStyle: 'solid',
        borderBottomColor: 'var(--color-border-decorative)',
        cursor: 'pointer',
        textAlign: 'left',
      }}
    >
      <CirclePlus size={20} strokeWidth={2} />
      <span
        style={{
          fontSize: '1rem',
          fontWeight: 400,
          lineHeight: '1.5rem',
          fontFamily: 'var(--font-sans)',
          color: 'var(--color-icon-interactive)',
        }}
      >
        {label}
      </span>
    </button>
  );
}
