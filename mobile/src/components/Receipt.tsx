import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../tokens';

export interface ReceiptLine {
  label: string;
  amount: string;
  pointsLabel?: string;
}

interface ReceiptProps {
  lines: ReceiptLine[];
  total: string;
}

export function Receipt({ lines, total }: ReceiptProps) {
  return (
    <View style={styles.container}>
      {lines.map((line, i) => (
        <View key={i}>
          <View style={styles.row}>
            <Text style={styles.rowText}>{line.label}</Text>
            <Text style={styles.rowText}>{line.amount}</Text>
          </View>
          {line.pointsLabel && (
            <View style={styles.pointsRow}>
              <Text style={styles.pointsText}>{line.pointsLabel}</Text>
            </View>
          )}
        </View>
      ))}
      <View style={styles.row}>
        <Text style={styles.totalText}>Total payment</Text>
        <Text style={styles.totalText}>{total}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    backgroundColor: colors.background.primary,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  rowText: {
    fontSize: 14,
    fontWeight: '400',
    color: colors.text.regular,
  },
  pointsRow: {
    paddingHorizontal: 16,
    paddingBottom: 8,
    alignItems: 'flex-end',
  },
  pointsText: {
    fontSize: 12,
    color: colors.text.subdued,
  },
  totalText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text.regular,
  },
});
