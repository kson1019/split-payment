'use client';

import { Button } from '@/components/ui/Button';

interface NextCtaProps {
  label?: string;
  onClick?: () => void;
  variant?: 'default' | 'sticky';
  disabled?: boolean;
}

export function NextCta({
  label = 'Next',
  onClick,
  variant = 'default',
  disabled = false,
}: NextCtaProps) {
  const isSticky = variant === 'sticky';

  return (
    <div
      style={{
        padding: '8px 16px',
        backgroundColor: isSticky
          ? 'var(--color-bg-primary)'
          : 'var(--color-bg-secondary)',
        boxShadow: isSticky ? '0 -2px 8px rgba(0,0,0,0.10)' : 'none',
        width: '100%',
      }}
    >
      <Button onClick={onClick} disabled={disabled}>
        {label}
      </Button>
    </div>
  );
}
