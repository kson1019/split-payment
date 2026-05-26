'use client';

interface SplitTriggerProps {
  label?: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  platform?: 'ios' | 'android';
}

export function SplitTrigger({
  label = 'Split payment',
  checked,
  onChange,
  platform = 'ios',
}: SplitTriggerProps) {
  const isIos = platform === 'ios';

  const trackW = isIos ? 51 : 48;
  const trackH = isIos ? 31 : 28;
  const thumbSize = isIos ? 27 : 24;
  const thumbTravel = trackW - thumbSize - 2; // px from left edge when ON

  return (
    <label
      className="flex items-center justify-between w-full cursor-pointer"
      style={{
        height: isIos ? '55px' : '56px',
        padding: '0 16px',
        backgroundColor: 'var(--color-bg-primary)',
        borderBottom: '1px solid var(--color-border-decorative)',
      }}
    >
      <span
        style={{
          fontSize: '1rem',
          fontWeight: 400,
          lineHeight: '1.5rem',
          color: 'var(--color-text-regular)',
          fontFamily: 'var(--font-sans)',
        }}
      >
        {label}
      </span>

      <div style={{ position: 'relative', flexShrink: 0, width: trackW, height: trackH }}>
        <input
          type="checkbox"
          checked={checked}
          onChange={e => onChange(e.target.checked)}
          className="sr-only"
          aria-label={label}
        />
        {/* Track */}
        <div
          style={{
            width: trackW,
            height: trackH,
            borderRadius: trackH / 2,
            backgroundColor: checked ? 'var(--color-bg-brand)' : '#cfd5db',
            transition: 'background-color 0.2s ease',
          }}
        />
        {/* Thumb */}
        <div
          style={{
            position: 'absolute',
            top: 2,
            left: checked ? thumbTravel : 2,
            width: thumbSize,
            height: thumbSize,
            borderRadius: '50%',
            backgroundColor: 'white',
            boxShadow: '0 1px 3px rgba(0,0,0,0.25)',
            transition: 'left 0.2s ease',
          }}
        />
      </div>
    </label>
  );
}
