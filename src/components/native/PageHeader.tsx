'use client';

import { ChevronLeft, ArrowLeft, X } from 'lucide-react';

type PageHeaderVariant = 'chevron-cancel' | 'arrow-close';

interface PageHeaderProps {
  title: string;
  variant?: PageHeaderVariant;
  onBack?: () => void;
  onClose?: () => void;
  closeLabel?: string;
}

export function PageHeader({
  title,
  variant = 'chevron-cancel',
  onBack,
  onClose,
  closeLabel = 'Cancel',
}: PageHeaderProps) {
  const isIos = variant === 'chevron-cancel';

  return (
    <div
      className="flex items-center"
      style={{
        height: '44px',
        backgroundColor: 'var(--color-bg-header)',
        borderBottom: '1px solid var(--color-border-decorative)',
        paddingInline: '4px',
      }}
    >
      {/* Back button */}
      <button
        onClick={onBack}
        className="flex items-center justify-center"
        style={{
          minWidth: '44px',
          height: '44px',
          color: 'var(--color-icon-regular)',
          background: 'none',
          border: 'none',
          cursor: 'pointer',
        }}
        aria-label="Go back"
      >
        {isIos ? (
          <ChevronLeft size={24} strokeWidth={2} />
        ) : (
          <ArrowLeft size={22} strokeWidth={2} />
        )}
      </button>

      {/* Title */}
      <span
        className={isIos ? 'flex-1 text-center' : 'flex-1'}
        style={{
          fontSize: '17px',
          fontWeight: 600,
          color: 'var(--color-text-regular)',
          fontFamily: 'var(--font-sans)',
          overflow: 'hidden',
          whiteSpace: 'nowrap',
          textOverflow: 'ellipsis',
        }}
      >
        {title}
      </span>

      {/* Close / Cancel */}
      <div style={{ minWidth: '44px', display: 'flex', justifyContent: 'flex-end' }}>
        {isIos ? (
          <button
            onClick={onClose}
            style={{
              fontSize: '17px',
              fontWeight: 400,
              color: 'var(--color-icon-interactive)',
              fontFamily: 'var(--font-sans)',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: '0 8px',
              height: '44px',
            }}
          >
            {closeLabel}
          </button>
        ) : (
          <button
            onClick={onClose}
            className="flex items-center justify-center"
            style={{
              width: '44px',
              height: '44px',
              color: 'var(--color-icon-regular)',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
            }}
            aria-label="Close"
          >
            <X size={22} strokeWidth={2} />
          </button>
        )}
      </div>
    </div>
  );
}
