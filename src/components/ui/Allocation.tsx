'use client';

import { AlertTriangle } from 'lucide-react';
import type { ReactNode } from 'react';

export type AllocationState = 'default' | 'focus' | 'error';

interface AllocationProps {
  /** e.g. "Ultimate Rewards® points (...4555)" */
  accountName: string;
  logo?: ReactNode;
  /** Controlled dollar value string, e.g. "0.00" */
  value: string;
  availablePoints: number;
  redeemedPoints: number;
  state?: AllocationState;
  errorMessage?: string;
  onChange?: (value: string) => void;
  onFocus?: () => void;
  onBlur?: () => void;
  /** Set true when a number-pad controls input instead of the keyboard */
  readOnly?: boolean;
}

const UNDERLINE_COLOR: Record<AllocationState, string> = {
  default: 'var(--color-border-track)',
  focus: 'var(--color-border-input-active)',
  error: 'var(--color-border-error)',
};

export function Allocation({
  accountName,
  logo,
  value,
  availablePoints,
  redeemedPoints,
  state = 'default',
  errorMessage,
  onChange,
  onFocus,
  onBlur,
  readOnly = false,
}: AllocationProps) {
  const isError = state === 'error';

  return (
    <div
      style={{
        backgroundColor: 'var(--color-bg-primary)',
        borderRadius: 'var(--radius-medium)',
        padding: '16px',
        display: 'flex',
        flexDirection: 'column',
        gap: '8px',
        width: '100%',
      }}
    >
      {/* Account header */}
      <div className="flex items-center gap-2">
        {logo && (
          <div
            style={{
              width: '32px',
              height: '32px',
              flexShrink: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {logo}
          </div>
        )}
        <span
          style={{
            fontSize: '0.875rem',
            fontWeight: 600,
            lineHeight: '1.25rem',
            color: 'var(--color-text-regular)',
            fontFamily: 'var(--font-sans)',
          }}
        >
          {accountName}
        </span>
      </div>

      {/* Amount field */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
        {/* Label */}
        <span
          style={{
            fontSize: '0.75rem',
            fontWeight: 400,
            lineHeight: '1rem',
            color: isError ? 'var(--color-text-error)' : 'var(--color-text-subdued)',
            fontFamily: 'var(--font-sans)',
          }}
        >
          Amount
        </span>

        {/* Input row */}
        <div
          className="flex items-baseline justify-between"
          style={{
            borderBottom: `1px solid ${UNDERLINE_COLOR[state]}`,
            paddingBottom: '6px',
          }}
        >
          <div className="flex items-baseline gap-1">
            <span
              style={{
                fontSize: '1.25rem',
                fontWeight: 400,
                color: 'var(--color-text-subdued)',
                fontFamily: 'var(--font-sans)',
              }}
            >
              $
            </span>
            <input
              type="text"
              inputMode="decimal"
              value={value}
              readOnly={readOnly}
              onChange={e => onChange?.(e.target.value)}
              onFocus={onFocus}
              onBlur={onBlur}
              style={{
                fontSize: '1.25rem',
                fontWeight: 400,
                lineHeight: '1',
                color: 'var(--color-text-regular)',
                fontFamily: 'var(--font-sans)',
                border: 'none',
                outline: 'none',
                background: 'transparent',
                width: '100%',
                minWidth: 0,
              }}
              aria-label="Amount in dollars"
            />
          </div>
          <span
            style={{
              fontSize: '0.75rem',
              fontWeight: 400,
              color: 'var(--color-text-subdued)',
              fontFamily: 'var(--font-sans)',
              flexShrink: 0,
            }}
          >
            $
          </span>
        </div>

        {/* Error message or helper text */}
        {isError && errorMessage ? (
          <div className="flex items-center gap-1">
            <AlertTriangle
              size={12}
              strokeWidth={2}
              style={{ color: 'var(--color-icon-error)', flexShrink: 0 }}
              aria-hidden
            />
            <span
              style={{
                fontSize: '0.75rem',
                fontWeight: 400,
                lineHeight: '1rem',
                color: 'var(--color-text-error)',
                fontFamily: 'var(--font-sans)',
              }}
            >
              {errorMessage}
            </span>
          </div>
        ) : (
          <span
            style={{
              fontSize: '0.75rem',
              fontWeight: 400,
              lineHeight: '1rem',
              color: 'var(--color-text-subdued)',
              fontFamily: 'var(--font-sans)',
            }}
          >
            Redeeming {redeemedPoints.toLocaleString()} of{' '}
            {availablePoints.toLocaleString()} points
          </span>
        )}
      </div>
    </div>
  );
}
