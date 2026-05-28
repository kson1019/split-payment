import { useState, useRef, useEffect, useLayoutEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Keyboard,
} from 'react-native';
import { ChevronRight, Info, Plus } from 'lucide-react-native';
import { StatusBar } from '../components/StatusBar';
import { PageHeader } from '../components/PageHeader';
import { SplitTrigger } from '../components/SplitTrigger';
import { Allocation } from '../components/Allocation';
import { Receipt } from '../components/Receipt';
import { Button } from '../components/Button';
import { ListHeader } from '../components/ListHeader';
import { ListItemSingleSelect } from '../components/ListItemSingleSelect';
import { Alert } from '../components/Alert';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, fontSize } from '../tokens';

type Step = 1 | 2 | 3;
type AmountOption = 'statement' | 'current' | 'minimum' | 'other';
type Account = 'chase-college' | 'total-checking';

// ── Primitives ───────────────────────────────────────────────────

function RadioDot({ selected }: { selected: boolean }) {
  return (
    <View style={[
      styles.radioDotOuter,
      { borderColor: selected ? colors.border.inputActive : colors.border.track },
    ]}>
      {selected && <View style={styles.radioDotInner} />}
    </View>
  );
}

function Divider({ indent = true }: { indent?: boolean }) {
  return (
    <View style={[
      styles.divider,
      indent && styles.dividerIndent,
    ]} />
  );
}

// ── Row components ────────────────────────────────────────────────

function AmountRow({
  label, sublabel, amount, selected, onPress,
}: {
  label: string; sublabel?: string; amount?: string; selected: boolean; onPress: () => void;
}) {
  return (
    <TouchableOpacity onPress={onPress} style={styles.rowContainer} activeOpacity={0.7}>
      <View style={styles.rowInner}>
        <View style={styles.rowTextBlock}>
          <Text style={styles.rowLabel}>{label}</Text>
          {sublabel && <Text style={styles.rowSublabel}>{sublabel}</Text>}
        </View>
        {amount && <Text style={[styles.rowLabel, styles.rowAmount]}>{amount}</Text>}
        <RadioDot selected={selected} />
      </View>
      <Divider />
    </TouchableOpacity>
  );
}


function DetailRow({ label, value, subValue, labelBold }: {
  label: string; value: string; subValue?: string; labelBold?: boolean;
}) {
  return (
    <View style={styles.detailRow}>
      <Text style={[styles.detailLabel, labelBold && { fontWeight: '600' }]}>{label}</Text>
      <View style={styles.detailValueBlock}>
        <Text style={styles.detailValue}>{value}</Text>
        {subValue && <Text style={styles.detailSubValue}>{subValue}</Text>}
      </View>
    </View>
  );
}

// ── Screen ────────────────────────────────────────────────────────

interface Props {
  onDone?: () => void;
  onScrollStart?: () => void;
  onScrollEnd?: () => void;
}

export function PayCardScreen({ onDone, onScrollStart, onScrollEnd }: Props) {
  const { bottom: bottomInset } = useSafeAreaInsets();
  const [step, setStep] = useState<Step>(1);

  const scrollRef = useRef<ScrollView>(null);
  // Tile's y and height in scroll-content coordinates, set by onLayout.
  const allocationLayoutRef = useRef({ y: 0, height: 0 });
  // Scroll view's top-of-screen position, measured once after layout.
  const scrollViewPageYRef = useRef(0);
  // Target scroll offset queued while waiting for paddingBottom re-render.
  const pendingScrollRef = useRef<number | null>(null);
  // Extra paddingBottom added to scroll content when keyboard is visible,
  // so the tile can scroll high enough above the keyboard.
  const [kbPadding, setKbPadding] = useState(0);

  // Fire the queued scroll *after* the content has expanded with kbPadding.
  // useLayoutEffect runs synchronously after native layout commits, so by the
  // time it fires the extra paddingBottom is already applied and scrollTo can
  // reach the target.
  useLayoutEffect(() => {
    const target = pendingScrollRef.current;
    if (target === null) return;
    pendingScrollRef.current = null;
    scrollRef.current?.scrollTo({ y: target, animated: true });
  }, [kbPadding]);

  useEffect(() => {
    if (step !== 2) return;
    const show = Keyboard.addListener('keyboardWillShow', (e) => {
      const { y, height } = allocationLayoutRef.current;
      if (!height) return;
      // Formula: scroll so that (tileBottom + 16) aligns with the keyboard top.
      // Uses screen-space coordinates:
      //   scrollViewPageY + tileContentY + tileHeight + 16 = kbTop + scrollOffset
      //   → scrollOffset = scrollViewPageY + tileContentY + tileHeight + 16 - kbTop
      const target = scrollViewPageYRef.current + y + height + 12 - e.endCoordinates.screenY;
      if (target > 0) pendingScrollRef.current = target;
      // Extend content by keyboardHeight so max-scroll >= target.
      setKbPadding(e.endCoordinates.height);
    });
    const hide = Keyboard.addListener('keyboardWillHide', () => setKbPadding(0));
    return () => { show.remove(); hide.remove(); };
  }, [step]);

  const [amountOption, setAmountOption] = useState<AmountOption>('statement');
  const [selectedAccount, setSelectedAccount] = useState<Account>('total-checking');
  const [splitEnabled, setSplitEnabled] = useState(false);
  const [splitAccount, setSplitAccount] = useState<Account>('total-checking');
  const [pointsAmount, setPointsAmount] = useState('');

  const TOTAL = 712.52;
  const CENTS_PER_POINT = 0.01;

  const payAmount =
    amountOption === 'statement' ? '$712.52'
    : amountOption === 'current' ? '$1,250.32'
    : amountOption === 'minimum' ? '$25.00'
    : '—';

  const pointsValue = parseFloat(pointsAmount) || 0;
  const redeemedPoints = Math.round(pointsValue / CENTS_PER_POINT);
  const cardAmount = Math.max(0, TOTAL - pointsValue);

  const splitAccountLabel =
    splitAccount === 'chase-college' ? 'CHASE COLLEGE (…3434)' : 'TOTAL CHECKING (…1212)';

  const receiptLines = [
    {
      label: splitAccountLabel,
      amount: pointsValue > 0 ? `$${cardAmount.toFixed(2)}` : '—',
    },
    {
      label: 'Ultimate Rewards',
      amount: pointsValue > 0 ? `$${pointsValue.toFixed(2)}` : '—',
      pointsLabel: pointsValue > 0
        ? `equals ${redeemedPoints.toLocaleString()} points`
        : undefined,
    },
  ];

  const scrollProps = onScrollStart ? {
    scrollEventThrottle: 16,
    onScroll: onScrollStart,
    onScrollEndDrag: onScrollEnd,
    onMomentumScrollEnd: onScrollEnd,
  } : {};

  // ── Step 1: Choose amount ──────────────────────────────────────
  if (step === 1) {
    return (
      <View style={styles.screen}>
        <StatusBar platform="ios" />
        <PageHeader title="Pay Card" onClose={onDone ?? (() => {})} />
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.scrollContent}
          {...scrollProps}
        >
          <View style={styles.cardHero}>
            <Text style={styles.cardName}>Sapphire Preferred (...4555)</Text>
            <Text style={styles.cardSub}>Last paid $657.26 on Jan 25, 2024</Text>
            <Text style={styles.cardSub}>$25.00 due on Feb 29, 2024</Text>
            <TouchableOpacity style={styles.autoPayRow} activeOpacity={0.7}>
              <View style={styles.autoPayDot} />
              <Text style={styles.autoPayText}>Automatic payments: Off</Text>
              <ChevronRight size={14} color={colors.icon.interactive} strokeWidth={2} />
            </TouchableOpacity>
          </View>

          <View style={styles.gap8} />

          <AmountRow
            label="Statement balance" sublabel="as of Feb 1, 2024" amount="$712.52"
            selected={amountOption === 'statement'} onPress={() => setAmountOption('statement')}
          />
          <AmountRow
            label="Current balance" sublabel="as of Feb 27, 2024" amount="$1,250.32"
            selected={amountOption === 'current'} onPress={() => setAmountOption('current')}
          />
          <AmountRow
            label="Minimum payment due" sublabel="on Feb 29, 2024" amount="$25.00"
            selected={amountOption === 'minimum'} onPress={() => setAmountOption('minimum')}
          />
          <AmountRow
            label="Other amount" sublabel="Tap to enter amount"
            selected={amountOption === 'other'} onPress={() => setAmountOption('other')}
          />

          <TouchableOpacity style={styles.infoLinkRow} activeOpacity={0.7}>
            <Text style={styles.infoLinkText}>More about these payment amounts</Text>
            <Info size={14} color={colors.icon.interactive} strokeWidth={2} />
          </TouchableOpacity>
        </ScrollView>

        <View style={[styles.step1Cta, { paddingBottom: 16 + bottomInset }]}>
          <Button onPress={() => setStep(2)}>Pay today</Button>
          <Button variant="secondary">Schedule for later</Button>
        </View>
      </View>
    );
  }

  // ── Step 2: Choose payment source ─────────────────────────────
  if (step === 2) {
    return (
      <View style={styles.screen}>
        <StatusBar platform="ios" />
        <PageHeader title="Pay Card" onBack={() => setStep(1)} onClose={onDone ?? (() => {})} />
        <ScrollView
          ref={scrollRef}
          style={styles.scroll}
          contentContainerStyle={kbPadding > 0 ? [styles.scrollContent, { paddingBottom: kbPadding }] : styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          onLayout={() => {
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            (scrollRef.current as any)?.measureInWindow((_: number, pageY: number) => {
              scrollViewPageYRef.current = pageY;
            });
          }}
          {...scrollProps}
        >
          <View style={styles.payHero}>
            <Text style={styles.cardName}>Sapphire Preferred (...4555)</Text>
            <Text style={[styles.cardSub, { marginTop: 4 }]}>Pay statement balance</Text>
            <Text style={styles.heroAmount}>{payAmount}</Text>
          </View>

          <ListHeader label="Pay from" />
          <SplitTrigger value={splitEnabled} onValueChange={setSplitEnabled} />

          {!splitEnabled ? (
            <>
              <ListItemSingleSelect
                logoType="chase"
                primary="CHASE COLLEGE (...3434)" secondary="$1,275.21 available balance"
                selected={selectedAccount === 'chase-college'}
                onPress={() => setSelectedAccount('chase-college')}
              />
              <ListItemSingleSelect
                logoType="chase"
                primary="TOTAL CHECKING (...1212)" secondary="$3,208.46 available balance"
                selected={selectedAccount === 'total-checking'}
                onPress={() => setSelectedAccount('total-checking')}
              />
              <ListItemSingleSelect
                logoType="citi"
                primary="Citi Basic Banking (...5252)"
                selected={false}
                onPress={() => {}}
              />
              <ListItemSingleSelect
                logoType="rewards"
                primary="Ultimate Rewards® points (...4555)"
                secondary="20,000 points (equals $200.00)"
                selected={false}
                onPress={() => {}}
              />

              <TouchableOpacity style={styles.linkAccountRow} activeOpacity={0.7}>
                <Plus size={16} color={colors.icon.interactive} strokeWidth={2.5} />
                <Text style={styles.linkAccountText}>Link an external account</Text>
              </TouchableOpacity>
              <Divider indent={false} />

              <TouchableOpacity style={styles.infoLinkRow} activeOpacity={0.7}>
                <Text style={styles.infoLinkText}>How we calculate your available balance</Text>
                <Info size={14} color={colors.icon.interactive} strokeWidth={2} />
              </TouchableOpacity>
            </>
          ) : (
            <>
              <Alert
                variant="info"
                title="You can split your payment between one Chase checking account and Ultimate Rewards points."
              />
              <ListItemSingleSelect
                logoType="chase"
                primary="CHASE COLLEGE (...3434)" secondary="$1,275.21 available balance"
                selected={splitAccount === 'chase-college'}
                onPress={() => setSplitAccount('chase-college')}
              />
              <ListItemSingleSelect
                logoType="chase"
                primary="TOTAL CHECKING (...1212)" secondary="$3,208.46 available balance"
                selected={splitAccount === 'total-checking'}
                onPress={() => setSplitAccount('total-checking')}
              />

              <View
                style={{ backgroundColor: colors.background.primary }}
                onLayout={(e) => {
                  allocationLayoutRef.current = {
                    y: e.nativeEvent.layout.y,
                    height: e.nativeEvent.layout.height,
                  };
                }}
              >
                <Allocation
                  accountName="Ultimate Rewards® points (...4555)"
                  value={pointsAmount}
                  availablePoints={20000}
                  redeemedPoints={Math.round(parseFloat(pointsAmount || '0') * 100)}
                  onChangeText={setPointsAmount}
                />
              </View>

              <Receipt
                lines={receiptLines}
                total={`$${TOTAL.toFixed(2)}`}
              />
              <Divider indent={false} />

              <TouchableOpacity style={styles.infoLinkRow} activeOpacity={0.7}>
                <Text style={styles.infoLinkText}>How we calculate your available balance</Text>
                <Info size={14} color={colors.icon.interactive} strokeWidth={2} />
              </TouchableOpacity>
            </>
          )}

          <View style={styles.spacer} />
        </ScrollView>

        <View style={[styles.step1Cta, styles.stickyCtaShadow, { paddingBottom: 16 + bottomInset }]}>
          <Button onPress={() => { Keyboard.dismiss(); setStep(3); }}>Next</Button>
        </View>
      </View>
    );
  }

  // ── Step 3: Review & confirm ───────────────────────────────────
  return (
    <View style={styles.screen}>
      <StatusBar platform="ios" />
      <PageHeader title="Pay Card" onBack={() => setStep(2)} onClose={onDone ?? (() => {})} />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        {...scrollProps}
      >
        <View style={styles.confirmHeader}>
          <Text style={styles.confirmTitle}>Does everything look OK?</Text>
          <Text style={styles.confirmAmount}>$712.52</Text>
        </View>

        <View style={[styles.detailsCard, { marginTop: 8 }]}>
          <View style={styles.detailsSectionLabel}>
            <Text style={styles.detailsSectionLabelText}>Pay from</Text>
          </View>
          <DetailRow label="TOTAL CHECKING (...1212)" value="$662.52" />
          <Divider />
          <DetailRow label="Ultimate Rewards® points (...4555)" value="$50.00" subValue="5,000 pts" />
          <Divider />
          <DetailRow label="Pay to" value="Sapphire Preferred (...4555)" labelBold />
          <Divider />
          <DetailRow label="Payment date" value="Feb 27, 2024" labelBold />
          <Divider />
        </View>

        <View style={styles.disclaimer}>
          <Text style={styles.disclaimerText}>
            {'By tapping "Make payment," you authorize the one-time payment as shown above.'}
          </Text>
          <Text style={styles.disclaimerText}>
            {"If you're paying between 8 PM and 11:59 PM ET, we'll credit your account for the date you choose, but you might not see it for 1 to 2 days."}
          </Text>
          <Text style={styles.disclaimerText}>
            {'You can cancel your payment before it begins processing on the payment date by going to "Payment activity" or calling the number on the back of your card.'}
          </Text>
        </View>

        <View style={styles.spacer} />
      </ScrollView>

      <View style={[styles.step1Cta, styles.stickyCtaShadow, { paddingBottom: 16 + bottomInset }]}>
        <Button onPress={() => setStep(1)}>Make payment</Button>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background.primary,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  gap8: {
    height: 8,
  },
  spacer: {
    minHeight: 16,
    flex: 1,
  },

  cardHero: {
    height: 152,
    paddingHorizontal: 16,
    backgroundColor: colors.background.primary,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  cardName: {
    fontSize: fontSize.bodyLarge,
    fontWeight: '600',
    color: colors.text.regular,
    textAlign: 'center',
  },
  cardSub: {
    fontSize: fontSize.bodyMedium,
    color: colors.text.subdued,
    textAlign: 'center',
  },
  autoPayRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 4,
  },
  autoPayDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.text.subdued,
  },
  autoPayText: {
    fontSize: fontSize.bodyMedium,
    color: colors.icon.interactive,
  },

  rowContainer: {
    backgroundColor: colors.background.primary,
  },
  rowInner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 15,
  },
  rowTextBlock: {
    flex: 1,
  },
  rowLabel: {
    fontSize: fontSize.bodyMedium,
    color: colors.text.regular,
    lineHeight: 20,
  },
  rowSublabel: {
    fontSize: fontSize.bodySmall,
    color: colors.text.subdued,
    lineHeight: 16,
  },
  rowAmount: {
    flexShrink: 0,
  },

  radioDotOuter: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  radioDotInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: colors.border.inputActive,
  },

  divider: {
    height: 1,
    backgroundColor: colors.border.decorative,
  },
  dividerIndent: {
    marginHorizontal: 16,
  },

  infoLinkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: colors.background.primary,
  },
  infoLinkText: {
    fontSize: fontSize.bodyMedium,
    color: colors.icon.interactive,
    lineHeight: 20,
  },

  step1Cta: {
    padding: 16,
    backgroundColor: colors.background.primary,
    gap: 16,
  },
  stickyCtaShadow: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 4,
  },

  payHero: {
    height: 152,
    paddingHorizontal: 16,
    backgroundColor: colors.background.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroAmount: {
    fontSize: 36,
    color: colors.text.regular,
    marginTop: 4,
  },

  linkAccountRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: colors.background.primary,
    borderBottomWidth: 1,
    borderBottomColor: colors.border.decorative,
  },
  linkAccountText: {
    fontSize: fontSize.bodyMedium,
    fontWeight: '600',
    color: colors.icon.interactive,
    lineHeight: 20,
  },

  confirmHeader: {
    paddingHorizontal: 16,
    paddingTop: 24,
    paddingBottom: 16,
    backgroundColor: colors.background.primary,
    alignItems: 'center',
    gap: 8,
  },
  confirmTitle: {
    fontSize: 24,
    fontWeight: '600',
    color: colors.text.regular,
    textAlign: 'center',
    lineHeight: 32,
  },
  confirmAmount: {
    fontSize: 36,
    color: colors.text.regular,
  },
  detailsCard: {
    backgroundColor: colors.background.primary,
  },
  detailsSectionLabel: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 8,
  },
  detailsSectionLabelText: {
    fontSize: fontSize.bodyMedium,
    fontWeight: '600',
    color: colors.text.regular,
    lineHeight: 20,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  detailLabel: {
    flex: 1,
    fontSize: fontSize.bodyMedium,
    color: colors.text.regular,
    lineHeight: 20,
    fontWeight: '400',
  },
  detailValueBlock: {
    alignItems: 'flex-end',
    marginLeft: 8,
  },
  detailValue: {
    fontSize: fontSize.bodyMedium,
    color: colors.text.regular,
    lineHeight: 20,
    textAlign: 'right',
  },
  detailSubValue: {
    fontSize: fontSize.bodySmall,
    color: colors.text.subdued,
    lineHeight: 16,
  },

  disclaimer: {
    marginTop: 8,
    padding: 16,
    backgroundColor: colors.background.primary,
    gap: 12,
  },
  disclaimerText: {
    fontSize: fontSize.bodySmall,
    color: colors.text.regular,
    lineHeight: 16,
  },
});
