import { View, Text, Switch, StyleSheet, Platform } from 'react-native';
import { colors } from '../tokens';

interface SplitTriggerProps {
  label?: string;
  value: boolean;
  onValueChange: (value: boolean) => void;
}

export function SplitTrigger({
  label = 'Split payment',
  value,
  onValueChange,
}: SplitTriggerProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <Switch
        value={value}
        onValueChange={onValueChange}
        trackColor={{ false: colors.border.track, true: colors.background.brand }}
        thumbColor={colors.background.primary}
        ios_backgroundColor={colors.border.track}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: 16,
    height: Platform.OS === 'ios' ? 55 : 56,
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: colors.background.primary,
  },
  label: {
    fontSize: 16,
    fontWeight: '400',
    lineHeight: 24,
    color: colors.text.regular,
  },
});
