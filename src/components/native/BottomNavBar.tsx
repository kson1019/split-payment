export function BottomNavBar() {
  return (
    <div
      className="flex flex-col items-center justify-center gap-1.5"
      style={{
        height: '34px',
        backgroundColor: 'var(--color-bg-primary)',
      }}
    >
      {/* Home indicator pill */}
      <div
        style={{
          width: '134px',
          height: '5px',
          borderRadius: '9999px',
          backgroundColor: 'var(--color-text-regular)',
        }}
      />
    </div>
  );
}
