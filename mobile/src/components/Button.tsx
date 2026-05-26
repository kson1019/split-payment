import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { colors, radius } from '../tokens';

interface ButtonProps {
  children: string;
  onPress?: () => void;
  variant?: 'primary' | 'secondary';
  disabled?: boolean;
  fullWidth?: boolean;
}

export function Button({
  children,
  onPress,
  variant = 'primary',
  disabled = false,
  fullWidth = true,
}: ButtonProps) {
  const isPrimary = variant === 'primary';

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.85}
      style={[
        styles.button,
        isPrimary
          ? disabled ? styles.primaryDisabled : styles.primary
          : styles.secondary,
        !isPrimary && disabled && styles.secondaryDisabled,
        fullWidth && styles.fullWidth,
      ]}
    >
      <Text
        style={[
          styles.label,
          isPrimary
            ? styles.primaryLabel
            : disabled ? styles.secondaryDisabledLabel : styles.secondaryLabel,
        ]}
      >
        {children}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    height: 36,
    paddingHorizontal: 16,
    borderRadius: radius.xSmall,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fullWidth: {
    width: '100%',
  },
  primary: {
    backgroundColor: colors.background.brand,
  },
  primaryDisabled: {
    backgroundColor: colors.border.decorative,
  },
  secondary: {
    backgroundColor: colors.background.primary,
    borderWidth: 1,
    borderColor: colors.border.inputActive,
  },
  secondaryDisabled: {
    borderColor: colors.border.decorative,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    lineHeight: 24,
  },
  primaryLabel: {
    color: colors.text.regularInverse,
  },
  secondaryLabel: {
    color: colors.background.brand,
  },
  secondaryDisabledLabel: {
    color: colors.border.decorative,
  },
});
