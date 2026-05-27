import { View, Text, StyleSheet } from 'react-native';
import { colors, fontSize } from '../tokens';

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
            <Text style={styles.key} numberOfLines={1}>{line.label}</Text>
            <Text style={styles.value}>{line.amount}</Text>
          </View>
          {line.pointsLabel && (
            <View style={styles.sublabelRow}>
              <Text style={styles.sublabel}>{line.pointsLabel}</Text>
            </View>
          )}
        </View>
      ))}
      <View style={styles.row}>
        <Text style={styles.totalKey}>Total payment</Text>
        <Text style={styles.totalValue}>{total}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.background.primary,
    paddingVertical: 4,
  },

  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 4,
    gap: 16,
  },

  key: {
    flex: 1,
    fontSize: fontSize.bodyMedium,
    fontWeight: '400',
    color: colors.text.regular,
    lineHeight: 20,
  },
  value: {
    flex: 1,
    fontSize: fontSize.bodyMedium,
    fontWeight: '400',
    color: colors.text.regular,
    lineHeight: 20,
    textAlign: 'right',
  },

  sublabelRow: {
    paddingHorizontal: 16,
    paddingBottom: 4,
    alignItems: 'flex-end',
  },
  sublabel: {
    fontSize: fontSize.bodySmall,
    fontWeight: '400',
    color: colors.text.subdued,
    lineHeight: 16,
  },

  totalKey: {
    flex: 1,
    fontSize: fontSize.bodyMedium,
    fontWeight: '600',
    color: colors.text.regular,
    lineHeight: 20,
  },
  totalValue: {
    flex: 1,
    fontSize: fontSize.bodyMedium,
    fontWeight: '600',
    color: colors.text.regular,
    lineHeight: 20,
    textAlign: 'right',
  },
});
