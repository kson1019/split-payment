import { SignalHigh, Wifi, BatteryFull } from 'lucide-react';

type Platform = 'ios' | 'android';

interface StatusBarProps {
  platform?: Platform;
  time?: string;
}

export function StatusBar({ platform = 'ios', time }: StatusBarProps) {
  const displayTime = time ?? (platform === 'ios' ? '9:41' : '12:00');

  return (
    <div
      className="flex items-center justify-between px-5"
      style={{
        height: '44px',
        backgroundColor:
          platform === 'ios'
            ? 'var(--color-bg-primary)'
            : 'var(--color-bg-secondary)',
      }}
    >
      <span
        style={{
          fontSize: '15px',
          fontWeight: 600,
          letterSpacing: '-0.3px',
          color: 'var(--color-text-regular)',
          fontFamily: 'var(--font-sans)',
        }}
      >
        {displayTime}
      </span>
      <div
        className="flex items-center gap-1"
        style={{ color: 'var(--color-text-regular)' }}
      >
        <SignalHigh size={16} strokeWidth={2} />
        <Wifi size={16} strokeWidth={2} />
        <BatteryFull size={20} strokeWidth={2} />
      </div>
    </div>
  );
}
