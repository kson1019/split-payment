import { View, Text, StyleSheet } from 'react-native';
import { colors, fontSize } from '../tokens';

interface ListHeaderProps {
  label: string;
}

export function ListHeader({ label }: ListHeaderProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: colors.background.header,
  },
  label: {
    flex: 1,
    fontSize: fontSize.bodySmall,
    fontWeight: '600',
    color: colors.text.subdued,
    lineHeight: 16,
  },
});
