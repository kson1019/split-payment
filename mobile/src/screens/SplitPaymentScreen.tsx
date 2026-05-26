import { useState } from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import { StatusBar } from '../components/StatusBar';
import { PageHeader } from '../components/PageHeader';
import { SplitTrigger } from '../components/SplitTrigger';
import { Allocation, type AllocationState } from '../components/Allocation';
import { Receipt } from '../components/Receipt';
import { Alert } from '../components/Alert';
import { NextCta } from '../components/NextCta';
import { BottomNavBar } from '../components/BottomNavBar';
import { colors } from '../tokens';

const TOTAL = 512.52;
const AVAILABLE_POINTS = 25000;
const CENTS_PER_POINT = 0.01;

interface Props {
  onBack: () => void;
  onConfirm: () => void;
}

export function SplitPaymentScreen({ onBack, onConfirm }: Props) {
  const [splitEnabled, setSplitEnabled] = useState(false);
  const [pointsAmount, setPointsAmount] = useState('0.00');
  const [allocationState, setAllocationState] = useState<AllocationState>('default');

  const pointsValue = parseFloat(pointsAmount) || 0;
  const cardAmount = Math.max(0, TOTAL - pointsValue).toFixed(2);
  const redeemedPoints = Math.round(pointsValue / CENTS_PER_POINT);
  const maxPoints = Math.floor(TOTAL / CENTS_PER_POINT);
  const isOverMax = redeemedPoints > AVAILABLE_POINTS || pointsValue > TOTAL;

  const receiptLines = splitEnabled
    ? [
        { label: 'Ultimate Rewards® points (...4555)', amount: `-$${pointsValue.toFixed(2)}`, pointsLabel: `equals ${redeemedPoints.toLocaleString()} points` },
        { label: 'SAPPHIRE PREFERRED (...4555)', amount: `$${cardAmount}` },
      ]
    : [{ label: 'SAPPHIRE PREFERRED (...4555)', amount: `$${TOTAL.toFixed(2)}` }];

  return (
    <View style={styles.screen}>
      <StatusBar platform="ios" />
      <PageHeader title="Review payment" onBack={onBack} onClose={onBack} />

      <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
        <SplitTrigger value={splitEnabled} onValueChange={setSplitEnabled} />

        {splitEnabled && (
          <View style={styles.allocationWrapper}>
            {isOverMax && (
              <Alert type="list-error" title="Amount exceeds available points or total" />
            )}
            <Allocation
              accountName="Ultimate Rewards® points (...4555)"
              value={pointsAmount}
              availablePoints={AVAILABLE_POINTS}
              redeemedPoints={redeemedPoints}
              state={isOverMax ? 'error' : allocationState}
              errorMessage="Exceeds available points"
              onChangeText={setPointsAmount}
              onFocus={() => setAllocationState('focus')}
              onBlur={() => setAllocationState('default')}
            />
          </View>
        )}

        <View style={styles.receiptWrapper}>
          <Receipt lines={receiptLines} total={`$${TOTAL.toFixed(2)}`} />
        </View>
      </ScrollView>

      <NextCta label="Confirm payment" variant="sticky" onPress={onConfirm} disabled={isOverMax} />
      <BottomNavBar />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background.secondary,
  },
  scroll: {
    flex: 1,
  },
  content: {
    paddingTop: 16,
    gap: 16,
  },
  allocationWrapper: {
    paddingHorizontal: 16,
    gap: 8,
  },
  receiptWrapper: {
    backgroundColor: colors.background.primary,
  },
});
