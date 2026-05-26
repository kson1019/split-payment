import { AlertTriangle, AlertCircle, CheckCircle2, Info } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export type AlertType = 'system-error' | 'list-error' | 'soft' | 'success' | 'info';

interface AlertProps {
  type: AlertType;
  title: string;
  /** Second line of text — rendered for system-error and list-error */
  message?: string;
}

const CONFIG: Record<
  AlertType,
  { Icon: LucideIcon; iconColor: string; titleColor: string; iconSize: number }
> = {
  'system-error': {
    Icon: AlertTriangle,
    iconColor: 'var(--color-icon-error)',
    titleColor: 'var(--color-text-error)',
    iconSize: 20,
  },
  'list-error': {
    Icon: AlertTriangle,
    iconColor: 'var(--color-icon-error)',
    titleColor: 'var(--color-text-error)',
    iconSize: 16,
  },
  soft: {
    Icon: AlertCircle,
    iconColor: 'var(--color-icon-warning)',
    titleColor: 'var(--color-text-warning)',
    iconSize: 16,
  },
  success: {
    Icon: CheckCircle2,
    iconColor: 'var(--color-icon-success)',
    titleColor: 'var(--color-text-success)',
    iconSize: 16,
  },
  info: {
    Icon: Info,
    iconColor: 'var(--color-icon-info)',
    titleColor: 'var(--color-text-info)',
    iconSize: 16,
  },
};

const PADDING: Record<AlertType, string> = {
  'system-error': '12px 16px',
  'list-error': '8px 16px',
  soft: '4px 16px',
  success: '4px 16px',
  info: '4px 16px',
};

export function Alert({ type, title, message }: AlertProps) {
  const { Icon, iconColor, titleColor, iconSize } = CONFIG[type];

  return (
    <div
      className="flex items-start gap-2 w-full"
      style={{
        padding: PADDING[type],
        backgroundColor: 'var(--color-bg-primary)',
      }}
      role="alert"
    >
      <Icon
        size={iconSize}
        strokeWidth={2}
        style={{ color: iconColor, flexShrink: 0, marginTop: '1px' }}
        aria-hidden
      />
      <div className="flex flex-col" style={{ gap: '2px' }}>
        <span
          style={{
            fontSize: iconSize === 20 ? '1rem' : '0.875rem',
            fontWeight: 600,
            lineHeight: '1.25rem',
            color: titleColor,
            fontFamily: 'var(--font-sans)',
          }}
        >
          {title}
        </span>
        {message && (
          <span
            style={{
              fontSize: '0.75rem',
              fontWeight: 400,
              lineHeight: '1rem',
              color: 'var(--color-text-subdued)',
              fontFamily: 'var(--font-sans)',
            }}
          >
            {message}
          </span>
        )}
      </div>
    </div>
  );
}
