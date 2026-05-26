export interface ReceiptLine {
  label: string;
  /** Dollar amount string, e.g. "$512.52", or "—" for unconfirmed */
  amount: string;
  /** Right-aligned subdued sublabel, e.g. "equals 2,000 points" */
  pointsLabel?: string;
}

interface ReceiptProps {
  lines: ReceiptLine[];
  total: string;
}

export function Receipt({ lines, total }: ReceiptProps) {
  return (
    <div
      className="flex flex-col w-full"
      style={{ backgroundColor: 'var(--color-bg-primary)' }}
    >
      {lines.map((line, i) => (
        <div key={i} className="flex flex-col">
          <div
            className="flex items-center justify-between"
            style={{ padding: '8px 16px' }}
          >
            <span
              style={{
                fontSize: '0.875rem',
                fontWeight: 400,
                lineHeight: '1.25rem',
                color: 'var(--color-text-regular)',
                fontFamily: 'var(--font-sans)',
              }}
            >
              {line.label}
            </span>
            <span
              style={{
                fontSize: '0.875rem',
                fontWeight: 400,
                lineHeight: '1.25rem',
                color: 'var(--color-text-regular)',
                fontFamily: 'var(--font-sans)',
              }}
            >
              {line.amount}
            </span>
          </div>
          {line.pointsLabel && (
            <div style={{ padding: '0 16px 8px', textAlign: 'right' }}>
              <span
                style={{
                  fontSize: '0.75rem',
                  fontWeight: 400,
                  lineHeight: '1rem',
                  color: 'var(--color-text-subdued)',
                  fontFamily: 'var(--font-sans)',
                }}
              >
                {line.pointsLabel}
              </span>
            </div>
          )}
        </div>
      ))}

      {/* Total row */}
      <div
        className="flex items-center justify-between"
        style={{ padding: '8px 16px' }}
      >
        <span
          style={{
            fontSize: '0.875rem',
            fontWeight: 600,
            lineHeight: '1.25rem',
            color: 'var(--color-text-regular)',
            fontFamily: 'var(--font-sans)',
          }}
        >
          Total payment
        </span>
        <span
          style={{
            fontSize: '0.875rem',
            fontWeight: 600,
            lineHeight: '1.25rem',
            color: 'var(--color-text-regular)',
            fontFamily: 'var(--font-sans)',
          }}
        >
          {total}
        </span>
      </div>
    </div>
  );
}
