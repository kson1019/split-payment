import { View, Text, TextInput, StyleSheet } from 'react-native';
import type { ReactNode } from 'react';
import { AlertTriangle } from 'lucide-react-native';
import { colors, radius } from '../tokens';

export type AllocationState = 'default' | 'focus' | 'error';

interface AllocationProps {
  accountName: string;
  logo?: ReactNode;
  value: string;
  availablePoints: number;
  redeemedPoints: number;
  state?: AllocationState;
  errorMessage?: string;
  onChangeText?: (text: string) => void;
  onFocus?: () => void;
  onBlur?: () => void;
  readOnly?: boolean;
}

const UNDERLINE: Record<AllocationState, string> = {
  default: colors.border.track,
  focus: colors.border.inputActive,
  error: colors.border.error,
};

export function Allocation({
  accountName, logo, value, availablePoints, redeemedPoints,
  state = 'default', errorMessage, onChangeText, onFocus, onBlur, readOnly = false,
}: AllocationProps) {
  const isError = state === 'error';

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        {logo && <View style={styles.logoSlot}>{logo}</View>}
        <Text style={styles.accountName}>{accountName}</Text>
      </View>

      <View style={styles.field}>
        <Text style={[styles.amountLabel, isError && { color: colors.text.error }]}>Amount</Text>

        <View style={[styles.inputRow, { borderBottomColor: UNDERLINE[state] }]}>
          <View style={styles.inputLeft}>
            <Text style={styles.dollar}>$</Text>
            <TextInput
              value={value}
              editable={!readOnly}
              onChangeText={onChangeText}
              onFocus={onFocus}
              onBlur={onBlur}
              keyboardType="decimal-pad"
              style={styles.input}
              accessibilityLabel="Amount in dollars"
            />
          </View>
          <Text style={styles.dollarRight}>$</Text>
        </View>

        {isError && errorMessage ? (
          <View style={styles.errorRow}>
            <AlertTriangle size={12} color={colors.icon.error} strokeWidth={2} />
            <Text style={styles.errorText}>{errorMessage}</Text>
          </View>
        ) : (
          <Text style={styles.helper}>
            Redeeming {redeemedPoints.toLocaleString()} of {availablePoints.toLocaleString()} points
          </Text>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.background.primary,
    borderRadius: radius.medium,
    padding: 16,
    gap: 8,
    width: '100%',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  logoSlot: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  accountName: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text.regular,
  },
  field: {
    gap: 4,
  },
  amountLabel: {
    fontSize: 12,
    fontWeight: '400',
    color: colors.text.subdued,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    paddingBottom: 6,
  },
  inputLeft: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 4,
    flex: 1,
  },
  dollar: {
    fontSize: 20,
    fontWeight: '400',
    color: colors.text.subdued,
  },
  dollarRight: {
    fontSize: 12,
    color: colors.text.subdued,
  },
  input: {
    fontSize: 20,
    fontWeight: '400',
    color: colors.text.regular,
    flex: 1,
    padding: 0,
  },
  errorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  errorText: {
    fontSize: 12,
    color: colors.text.error,
  },
  helper: {
    fontSize: 12,
    color: colors.text.subdued,
  },
});
