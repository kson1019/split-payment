'use client';

import type { ReactNode } from 'react';

interface ListItemProps {
  /** Full display name, e.g. "TOTAL CHECKING (...9876)" */
  primaryText: string;
  /** Balance or points description, e.g. "$10,557.47 available balance" */
  secondaryText?: string;
  /** Inline badge, e.g. "Chase Pay Over Time℠ available" */
  tag?: string;
  /** 40×40 logo element; omit for accounts without logos */
  logo?: ReactNode;
  selected?: boolean;
  /** When true, radio button is hidden (single method of payment context) */
  singleMop?: boolean;
  onClick?: () => void;
}

export function ListItem({
  primaryText,
  secondaryText,
  tag,
  logo,
  selected = false,
  singleMop = false,
  onClick,
}: ListItemProps) {
  return (
    <button
      onClick={onClick}
      className="flex items-center w-full text-left"
      style={{
        minHeight: '73px',
        padding: '12px 16px',
        gap: '12px',
        backgroundColor: 'var(--color-bg-primary)',
        borderTop: 'none',
        borderLeft: 'none',
        borderRight: 'none',
        borderBottom: '1px solid var(--color-border-decorative)',
        cursor: 'pointer',
      }}
    >
      {/* Logo slot */}
      {logo && (
        <div
          style={{
            width: '40px',
            height: '40px',
            flexShrink: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {logo}
        </div>
      )}

      {/* Account info */}
      <div
        className="flex flex-col flex-1 min-w-0"
        style={{ gap: '2px' }}
      >
        <span
          style={{
            fontSize: '0.875rem',
            fontWeight: 600,
            lineHeight: '1.25rem',
            color: 'var(--color-text-regular)',
            fontFamily: 'var(--font-sans)',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
          }}
        >
          {primaryText}
        </span>

        {secondaryText && (
          <span
            style={{
              fontSize: '0.75rem',
              fontWeight: 400,
              lineHeight: '1rem',
              color: 'var(--color-text-subdued)',
              fontFamily: 'var(--font-sans)',
            }}
          >
            {secondaryText}
          </span>
        )}

        {tag && (
          <span
            style={{
              display: 'inline-block',
              fontSize: '0.75rem',
              fontWeight: 400,
              lineHeight: '1rem',
              color: 'var(--color-text-subdued)',
              fontFamily: 'var(--font-sans)',
            }}
          >
            {tag}
          </span>
        )}
      </div>

      {/* Radio button */}
      {!singleMop && (
        <div
          style={{
            flexShrink: 0,
            width: '22px',
            height: '22px',
            borderRadius: '50%',
            border: `2px solid ${selected ? 'var(--color-border-input-active)' : 'var(--color-border-track)'}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {selected && (
            <div
              style={{
                width: '12px',
                height: '12px',
                borderRadius: '50%',
                backgroundColor: 'var(--color-border-input-active)',
              }}
            />
          )}
        </div>
      )}
    </button>
  );
}
