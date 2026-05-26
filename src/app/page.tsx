'use client';

import { useState } from 'react';
import type { ReactNode } from 'react';
import { StatusBar } from '@/components/native/StatusBar';
import { PageHeader } from '@/components/native/PageHeader';
import { BottomNavBar } from '@/components/native/BottomNavBar';
import { SplitTrigger } from '@/components/native/SplitTrigger';
import { NextCta } from '@/components/native/NextCta';
import { Button } from '@/components/ui/Button';
import { Allocation } from '@/components/ui/Allocation';
import { Receipt } from '@/components/ui/Receipt';

type Step = 1 | 2 | 3;
type AmountOption = 'statement' | 'current' | 'minimum' | 'other';
type Account = 'chase-college' | 'total-checking';

// ── Icon / logo primitives ───────────────────────────────────────

function ChaseLogo() {
  return (
    <div style={{
      width: 32, height: 32, borderRadius: 6, flexShrink: 0,
      backgroundColor: 'var(--color-bg-brand)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
    }}>
      <svg viewBox="0 0 24 24" width="16" height="16" fill="none">
        <polygon points="12,2 20,7 20,17 12,22 4,17 4,7" stroke="white" strokeWidth="2" />
      </svg>
    </div>
  );
}

function RewardsLogo() {
  return (
    <div style={{
      width: 32, height: 32, borderRadius: '50%', flexShrink: 0,
      border: '2px solid var(--color-bg-brand)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
    }}>
      <svg viewBox="0 0 24 24" width="16" height="16" fill="var(--color-bg-brand)">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
      </svg>
    </div>
  );
}

function RadioDot({ selected }: { selected: boolean }) {
  return (
    <div style={{
      width: 22, height: 22, borderRadius: '50%', flexShrink: 0,
      border: `2px solid ${selected ? 'var(--color-border-input-active)' : 'var(--color-border-track)'}`,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
    }}>
      {selected && (
        <div style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: 'var(--color-border-input-active)' }} />
      )}
    </div>
  );
}

function Checkmark() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" style={{ flexShrink: 0 }}>
      <path d="M5 13l4 4L19 7" stroke="var(--color-bg-brand)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function InfoIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={{ flexShrink: 0 }}>
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
      <line x1="12" y1="11" x2="12" y2="17" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="12" cy="7" r="1.5" fill="currentColor" />
    </svg>
  );
}

// ── Layout primitives ────────────────────────────────────────────

function Divider({ indent = true }: { indent?: boolean }) {
  return (
    <div style={{
      height: 1,
      backgroundColor: 'var(--color-border-decorative)',
      marginLeft: indent ? 16 : 0,
      marginRight: indent ? 16 : 0,
    }} />
  );
}

function ListSectionHeader({ label }: { label: string }) {
  return (
    <div style={{ padding: '8px 16px', backgroundColor: 'var(--color-bg-secondary)' }}>
      <span style={{
        fontSize: '0.75rem', fontWeight: 600, lineHeight: '1rem',
        color: 'var(--color-text-subdued)', fontFamily: 'var(--font-sans)',
      }}>
        {label}
      </span>
    </div>
  );
}

// ── Row components ───────────────────────────────────────────────

function AmountRow({ label, sublabel, amount, selected, onClick }: {
  label: string; sublabel?: string; amount?: string; selected: boolean; onClick: () => void;
}) {
  return (
    <div style={{ backgroundColor: 'var(--color-bg-primary)', cursor: 'pointer' }} onClick={onClick}>
      <div className="flex items-center gap-2" style={{ padding: '16px 16px 15px' }}>
        <div className="flex flex-1 items-center justify-between gap-2 min-w-0">
          <div className="flex flex-col">
            <span style={{ fontSize: '0.875rem', lineHeight: '1.25rem', color: 'var(--color-text-regular)', fontFamily: 'var(--font-sans)' }}>
              {label}
            </span>
            {sublabel && (
              <span style={{ fontSize: '0.75rem', lineHeight: '1rem', color: 'var(--color-text-subdued)', fontFamily: 'var(--font-sans)' }}>
                {sublabel}
              </span>
            )}
          </div>
          {amount && (
            <span style={{ fontSize: '0.875rem', lineHeight: '1.25rem', color: 'var(--color-text-regular)', fontFamily: 'var(--font-sans)', whiteSpace: 'nowrap' }}>
              {amount}
            </span>
          )}
        </div>
        <RadioDot selected={selected} />
      </div>
      <Divider />
    </div>
  );
}

function AccountRow({ logo, primary, secondary, selected, selectionType = 'check', onClick }: {
  logo?: ReactNode; primary: string; secondary?: string;
  selected: boolean; selectionType?: 'check' | 'radio' | 'none'; onClick?: () => void;
}) {
  return (
    <div style={{ backgroundColor: 'var(--color-bg-primary)', cursor: onClick ? 'pointer' : 'default' }} onClick={onClick}>
      <div className="flex items-center gap-2" style={{ padding: '16px 16px 15px' }}>
        {logo}
        <div className="flex flex-col flex-1 min-w-0">
          <span style={{ fontSize: '0.875rem', lineHeight: '1.25rem', color: 'var(--color-text-regular)', fontFamily: 'var(--font-sans)' }}>
            {primary}
          </span>
          {secondary && (
            <span style={{ fontSize: '0.75rem', lineHeight: '1rem', color: 'var(--color-text-subdued)', fontFamily: 'var(--font-sans)' }}>
              {secondary}
            </span>
          )}
        </div>
        {selectionType === 'check' && selected && <Checkmark />}
        {selectionType === 'radio' && <RadioDot selected={selected} />}
      </div>
      <Divider />
    </div>
  );
}

function SplitInfoAlert() {
  return (
    <div className="flex items-start gap-2" style={{ padding: '8px 16px', backgroundColor: 'var(--color-bg-primary)' }}>
      <div style={{
        width: 12, height: 12, borderRadius: '50%', flexShrink: 0,
        backgroundColor: 'var(--color-bg-brand)', marginTop: 2,
      }} />
      <span style={{ fontSize: '0.75rem', lineHeight: '1rem', color: 'var(--color-text-regular)', fontFamily: 'var(--font-sans)' }}>
        You can split your payment between one Chase checking account and Ultimate Rewards points.
      </span>
    </div>
  );
}

function BalanceInfoLink() {
  return (
    <button
      className="flex items-center gap-1"
      style={{ padding: '14px 16px', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-icon-interactive)' }}
    >
      <span style={{ fontSize: '0.875rem', lineHeight: '1.25rem', color: 'var(--color-icon-interactive)', fontFamily: 'var(--font-sans)' }}>
        How we calculate your available balance
      </span>
      <InfoIcon />
    </button>
  );
}

function DetailRow({ label, value, subValue, labelBold }: {
  label: string; value: string; subValue?: string; labelBold?: boolean;
}) {
  return (
    <div className="flex items-start justify-between" style={{ padding: '8px 16px' }}>
      <span style={{ fontSize: '0.875rem', lineHeight: '1.25rem', fontWeight: labelBold ? 600 : 400, color: 'var(--color-text-regular)', fontFamily: 'var(--font-sans)' }}>
        {label}
      </span>
      <div className="flex flex-col items-end" style={{ marginLeft: 8 }}>
        <span style={{ fontSize: '0.875rem', lineHeight: '1.25rem', color: 'var(--color-text-regular)', fontFamily: 'var(--font-sans)', textAlign: 'right' }}>
          {value}
        </span>
        {subValue && (
          <span style={{ fontSize: '0.75rem', lineHeight: '1rem', color: 'var(--color-text-subdued)', fontFamily: 'var(--font-sans)' }}>
            {subValue}
          </span>
        )}
      </div>
    </div>
  );
}

// ── Phone frame ──────────────────────────────────────────────────

function PhoneFrame({ children }: { children: ReactNode }) {
  return (
    <div className="flex items-center justify-center min-h-screen" style={{ backgroundColor: 'var(--color-bg-tertiary)' }}>
      <div className="flex flex-col overflow-hidden" style={{
        width: 375, height: 812,
        backgroundColor: 'var(--color-bg-secondary)',
        boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
        borderRadius: 40,
      }}>
        {children}
      </div>
    </div>
  );
}

// ── Main ─────────────────────────────────────────────────────────

export default function Home() {
  const [step, setStep] = useState<Step>(1);
  const [amountOption, setAmountOption] = useState<AmountOption>('statement');
  const [selectedAccount, setSelectedAccount] = useState<Account>('total-checking');
  const [splitEnabled, setSplitEnabled] = useState(false);
  const [splitAccount, setSplitAccount] = useState<Account>('total-checking');
  const [pointsAmount, setPointsAmount] = useState('0.00');

  const payAmount =
    amountOption === 'statement' ? '$712.52'
    : amountOption === 'current' ? '$1,250.32'
    : amountOption === 'minimum' ? '$25.00'
    : '—';

  // ── Step 1: Choose amount ──────────────────────────────────────
  if (step === 1) {
    return (
      <PhoneFrame>
        <StatusBar />
        <PageHeader title="Pay Card" onClose={() => {}} />
        <div className="flex flex-col flex-1 overflow-y-auto">
          {/* Account card */}
          <div className="flex flex-col items-center" style={{ padding: '24px 16px 16px', backgroundColor: 'var(--color-bg-primary)', gap: 4 }}>
            <span style={{ fontSize: '1rem', fontWeight: 600, lineHeight: '1.5rem', color: 'var(--color-text-regular)', fontFamily: 'var(--font-sans)', textAlign: 'center' }}>
              Sapphire Preferred (...4555)
            </span>
            <span style={{ fontSize: '0.875rem', lineHeight: '1.25rem', color: 'var(--color-text-subdued)', fontFamily: 'var(--font-sans)', textAlign: 'center' }}>
              Last paid $657.26 on Jan 25, 2024
            </span>
            <span style={{ fontSize: '0.875rem', lineHeight: '1.25rem', color: 'var(--color-text-subdued)', fontFamily: 'var(--font-sans)', textAlign: 'center' }}>
              $25.00 due on Feb 29, 2024
            </span>
            <button className="flex items-center gap-1" style={{ background: 'none', border: 'none', cursor: 'pointer', marginTop: 4 }}>
              <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: 'var(--color-text-subdued)' }} />
              <span style={{ fontSize: '0.875rem', color: 'var(--color-icon-interactive)', fontFamily: 'var(--font-sans)' }}>
                Automatic payments: Off
              </span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                <path d="M9 18l6-6-6-6" stroke="var(--color-icon-interactive)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>

          <div style={{ height: 8 }} />

          {/* Amount selection */}
          <AmountRow label="Statement balance" sublabel="as of Feb 1, 2024" amount="$712.52" selected={amountOption === 'statement'} onClick={() => setAmountOption('statement')} />
          <AmountRow label="Current balance" sublabel="as of Feb 27, 2024" amount="$1,250.32" selected={amountOption === 'current'} onClick={() => setAmountOption('current')} />
          <AmountRow label="Minimum payment due" sublabel="on Feb 29, 2024" amount="$25.00" selected={amountOption === 'minimum'} onClick={() => setAmountOption('minimum')} />
          <AmountRow label="Other amount" sublabel="Tap to enter amount" selected={amountOption === 'other'} onClick={() => setAmountOption('other')} />

          <div style={{ padding: '14px 16px', backgroundColor: 'var(--color-bg-primary)' }}>
            <button className="flex items-center gap-1" style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-icon-interactive)' }}>
              <span style={{ fontSize: '0.875rem', lineHeight: '1.25rem', color: 'var(--color-icon-interactive)', fontFamily: 'var(--font-sans)' }}>
                More about these payment amounts
              </span>
              <InfoIcon />
            </button>
          </div>

          <div style={{ flex: 1 }} />
        </div>

        <div style={{ padding: '16px', backgroundColor: 'var(--color-bg-primary)', display: 'flex', flexDirection: 'column', gap: 16, boxShadow: '0 -2px 8px rgba(0,0,0,0.08)' }}>
          <Button onClick={() => setStep(2)}>Pay today</Button>
          <Button variant="secondary">Schedule for later</Button>
        </div>
        <BottomNavBar />
      </PhoneFrame>
    );
  }

  // ── Step 2: Choose payment source ─────────────────────────────
  if (step === 2) {
    return (
      <PhoneFrame>
        <StatusBar />
        <PageHeader title="Pay Card" onBack={() => setStep(1)} onClose={() => {}} />
        <div className="flex flex-col flex-1 overflow-y-auto">

          {/* Pay amount hero */}
          <div className="flex flex-col items-center" style={{ padding: '20px 16px 16px', backgroundColor: 'var(--color-bg-primary)' }}>
            <span style={{ fontSize: '1rem', fontWeight: 600, lineHeight: '1.5rem', color: 'var(--color-text-regular)', fontFamily: 'var(--font-sans)' }}>
              Sapphire Preferred (...4555)
            </span>
            <span style={{ fontSize: '0.875rem', lineHeight: '1.25rem', color: 'var(--color-text-subdued)', fontFamily: 'var(--font-sans)', marginTop: 4 }}>
              Pay statement balance
            </span>
            <span style={{ fontSize: '2.25rem', lineHeight: '3rem', color: 'var(--color-text-regular)', fontFamily: 'var(--font-sans)', marginTop: 4 }}>
              {payAmount}
            </span>
          </div>

          <ListSectionHeader label="Pay from" />
          <SplitTrigger checked={splitEnabled} onChange={setSplitEnabled} />

          {!splitEnabled ? (
            <>
              <AccountRow logo={<ChaseLogo />} primary="CHASE COLLEGE (...3434)" secondary="$1,275.21 available balance" selected={selectedAccount === 'chase-college'} selectionType="check" onClick={() => setSelectedAccount('chase-college')} />
              <AccountRow logo={<ChaseLogo />} primary="TOTAL CHECKING (...1212)" secondary="$3,208.46 available balance" selected={selectedAccount === 'total-checking'} selectionType="check" onClick={() => setSelectedAccount('total-checking')} />
              <AccountRow primary="Wells Fargo Everyday Checking (...5252)" selected={false} selectionType="none" />
              <AccountRow logo={<RewardsLogo />} primary="Ultimate Rewards® points (...4555)" secondary="20,000 points (equals $200.00)" selected={false} selectionType="none" />

              <div style={{ padding: '14px 16px', backgroundColor: 'var(--color-bg-primary)', borderBottom: '1px solid var(--color-border-decorative)' }}>
                <button className="flex items-center gap-2" style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" style={{ color: 'var(--color-icon-interactive)', flexShrink: 0 }}>
                    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
                    <line x1="12" y1="7" x2="12" y2="17" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                    <line x1="7" y1="12" x2="17" y2="12" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                  </svg>
                  <span style={{ fontSize: '0.875rem', fontWeight: 600, lineHeight: '1.25rem', color: 'var(--color-icon-interactive)', fontFamily: 'var(--font-sans)' }}>
                    Link an external account
                  </span>
                </button>
              </div>

              <Divider />
              <BalanceInfoLink />
            </>
          ) : (
            <>
              <SplitInfoAlert />
              <AccountRow logo={<ChaseLogo />} primary="CHASE COLLEGE (...3434)" secondary="$1,275.21 available balance" selected={splitAccount === 'chase-college'} selectionType="radio" onClick={() => setSplitAccount('chase-college')} />
              <AccountRow logo={<ChaseLogo />} primary="TOTAL CHECKING (...1212)" secondary="$3,208.46 available balance" selected={splitAccount === 'total-checking'} selectionType="radio" onClick={() => setSplitAccount('total-checking')} />

              <div style={{ padding: '8px', backgroundColor: 'var(--color-bg-secondary)' }}>
                <Allocation
                  accountName="Ultimate Rewards® points (...4555)"
                  value={pointsAmount}
                  availablePoints={20000}
                  redeemedPoints={Math.round(parseFloat(pointsAmount || '0') * 100)}
                  onChange={setPointsAmount}
                />
              </div>

              <Receipt
                lines={[
                  { label: 'TOTAL CHECKING (…1212)', amount: '—' },
                  { label: 'Ultimate Rewards', amount: '—' },
                ]}
                total="$712.52"
              />
              <Divider />
              <BalanceInfoLink />
            </>
          )}

          <div style={{ flex: 1, minHeight: 16 }} />
        </div>

        <NextCta label="Next" variant="sticky" onClick={() => setStep(3)} />
        <BottomNavBar />
      </PhoneFrame>
    );
  }

  // ── Step 3: Review & confirm ───────────────────────────────────
  return (
    <PhoneFrame>
      <StatusBar />
      <PageHeader title="Pay Card" onBack={() => setStep(2)} onClose={() => {}} />
      <div className="flex flex-col flex-1 overflow-y-auto">

        {/* Confirmation header */}
        <div className="flex flex-col items-center" style={{ padding: '24px 16px 16px', backgroundColor: 'var(--color-bg-primary)', gap: 8 }}>
          <span style={{ fontSize: '1.5rem', fontWeight: 600, lineHeight: '2rem', color: 'var(--color-text-regular)', fontFamily: 'var(--font-sans)', textAlign: 'center' }}>
            Does everything look OK?
          </span>
          <span style={{ fontSize: '2.25rem', lineHeight: '3rem', color: 'var(--color-text-regular)', fontFamily: 'var(--font-sans)' }}>
            $712.52
          </span>
        </div>

        {/* Payment details */}
        <div style={{ marginTop: 8, backgroundColor: 'var(--color-bg-primary)' }}>
          <div style={{ padding: '12px 16px 8px' }}>
            <span style={{ fontSize: '0.875rem', fontWeight: 600, lineHeight: '1.25rem', color: 'var(--color-text-regular)', fontFamily: 'var(--font-sans)' }}>
              Pay from
            </span>
          </div>
          <DetailRow label="TOTAL CHECKING (...1212)" value="$662.52" />
          <Divider />
          <DetailRow label="Ultimate Rewards® points (...4555)" value="$50.00" subValue="5,000 pts" />
          <Divider />
          <DetailRow label="Pay to" value="Sapphire Preferred (...4555)" labelBold />
          <Divider />
          <DetailRow label="Payment date" value="Feb 27, 2024" labelBold />
          <Divider />
        </div>

        {/* Disclaimer */}
        <div style={{ marginTop: 8, padding: '16px', backgroundColor: 'var(--color-bg-primary)', display: 'flex', flexDirection: 'column', gap: 12 }}>
          <p style={{ margin: 0, fontSize: '0.75rem', lineHeight: '1rem', color: 'var(--color-text-regular)', fontFamily: 'var(--font-sans)' }}>
            By tapping "Make payment," you authorize the one-time payment as shown above.
          </p>
          <p style={{ margin: 0, fontSize: '0.75rem', lineHeight: '1rem', color: 'var(--color-text-regular)', fontFamily: 'var(--font-sans)' }}>
            If you're paying between 8 PM and 11:59 PM ET, we'll credit your account for the date you choose, but you might not see it for 1 to 2 days.
          </p>
          <p style={{ margin: 0, fontSize: '0.75rem', lineHeight: '1rem', color: 'var(--color-text-regular)', fontFamily: 'var(--font-sans)' }}>
            You can cancel your payment before it begins processing on the payment date by going to "Payment activity" or calling the number on the back of your card.
          </p>
        </div>

        <div style={{ flex: 1, minHeight: 16 }} />
      </div>

      <div style={{ padding: '8px 16px', backgroundColor: 'var(--color-bg-primary)', boxShadow: '0 -2px 8px rgba(0,0,0,0.10)' }}>
        <Button onClick={() => setStep(1)}>Make payment</Button>
      </div>
      <BottomNavBar />
    </PhoneFrame>
  );
}
