import { TouchableOpacity, Text, View, StyleSheet } from 'react-native';
import { colors } from '../tokens';

interface NextCtaProps {
  label?: string;
  onPress?: () => void;
  variant?: 'default' | 'sticky';
  disabled?: boolean;
}

export function NextCta({
  label = 'Next',
  onPress,
  variant = 'default',
  disabled = false,
}: NextCtaProps) {
  const isSticky = variant === 'sticky';

  return (
    <View style={[styles.wrapper, { backgroundColor: isSticky ? colors.background.primary : colors.background.secondary }, isSticky && styles.shadow]}>
      <TouchableOpacity
        onPress={onPress}
        disabled={disabled}
        style={[styles.button, disabled && styles.disabled]}
        activeOpacity={0.85}
      >
        <Text style={styles.label}>{label}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    padding: 8,
    paddingHorizontal: 16,
    width: '100%',
  },
  shadow: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
  },
  button: {
    width: '100%',
    height: 52,
    backgroundColor: colors.background.brand,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  disabled: {
    backgroundColor: colors.border.decorative,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text.regularInverse,
  },
});
