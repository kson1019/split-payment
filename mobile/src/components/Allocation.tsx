import { useState } from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { colors, fontSize } from '../tokens';

function RewardsIcon() {
  return (
    <Svg width={32} height={32} viewBox="0 0 28 28" fill="none">
      <Path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M14.001 6.12598C14.3988 6.12607 14.7599 6.36177 14.918 6.72754L16.7178 10.8691L20.6738 10.959C21.0817 10.969 21.4428 11.2247 21.5869 11.6045C21.7309 11.9855 21.6291 12.4174 21.3301 12.6934L18.4326 15.3682L19.0996 19.623C19.1606 20.011 18.989 20.3973 18.6611 20.6133C18.4951 20.7223 18.3024 20.7773 18.1104 20.7773C17.9246 20.7773 17.74 20.7248 17.5771 20.623L14.001 18.3613L10.4248 20.623C10.0939 20.831 9.67175 20.8282 9.34277 20.6143C9.01579 20.3993 8.84237 20.013 8.90234 19.626L9.55273 15.3682L6.66895 12.6924C6.36895 12.4144 6.26999 11.9797 6.41699 11.5977C6.56408 11.2159 6.92902 10.963 7.33789 10.958L11.2832 10.9141L13.082 6.72949C13.2401 6.36378 13.6012 6.12598 13.999 6.12598H14.001ZM12.8643 12.3027C12.7083 12.6657 12.3519 12.9031 11.958 12.9072L9.86719 12.9297L9.86621 12.9307L11.3018 14.2617C11.5438 14.4877 11.6584 14.8195 11.6094 15.1475L11.2109 17.7598L13.4678 16.333C13.7938 16.128 14.2101 16.128 14.5361 16.333L16.7832 17.7539L16.375 15.1504C16.323 14.8214 16.4386 14.4867 16.6846 14.2607L18.1572 12.9033L16.0352 12.8545C15.6452 12.8455 15.2956 12.6109 15.1396 12.2529L14.0068 9.64746L12.8643 12.3027Z"
        fill="#005EB8"
      />
      <Path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M14 0C21.72 0 28 6.28 28 14C28 21.72 21.72 28 14 28C6.28 28 0 21.72 0 14C0 6.28 6.28 0 14 0ZM14 2C7.383 2 2 7.383 2 14C2 20.617 7.383 26 14 26C20.617 26 26 20.617 26 14C26 7.383 20.617 2 14 2Z"
        fill="#005EB8"
      />
    </Svg>
  );
}

interface AllocationProps {
  accountName: string;
  value: string;
  availablePoints: number;
  redeemedPoints: number;
  onChangeText: (text: string) => void;
  onFocus?: () => void;
  error?: string;
}

export function Allocation({
  accountName,
  value,
  availablePoints,
  redeemedPoints,
  onChangeText,
  onFocus: onFocusProp,
  error,
}: AllocationProps) {
  const [isFocused, setIsFocused] = useState(false);

  const hasError = Boolean(error);

  const labelColor = hasError ? colors.text.error : colors.text.subdued;

  const borderColor = hasError
    ? colors.border.error
    : isFocused
    ? colors.border.inputActive
    : colors.border.input;

  return (
    <View style={styles.wrapper}>
      <View style={styles.tile}>

        {/* Header: icon + account name */}
        <View style={styles.header}>
          <RewardsIcon />
          <Text style={styles.accountName} numberOfLines={1}>{accountName}</Text>
        </View>

        {/* Input area indented to align past the icon */}
        <View style={styles.inputArea}>
          <Text style={[styles.label, { color: labelColor }]}>Amount</Text>
          <View style={[styles.field, { borderBottomColor: borderColor }]}>
            <Text style={styles.currency}>$</Text>
            <TextInput
              style={styles.input}
              value={value}
              onChangeText={onChangeText}
              keyboardType="decimal-pad"
              placeholder="0.00"
              placeholderTextColor={colors.text.subdued}
              returnKeyType="done"
              onFocus={() => { setIsFocused(true); onFocusProp?.(); }}
              onBlur={() => setIsFocused(false)}
            />
          </View>
          {hasError ? (
            <Text style={styles.errorText}>{error}</Text>
          ) : (
            <Text style={styles.microcopy}>
              Redeeming {redeemedPoints.toLocaleString()} of{' '}
              {availablePoints.toLocaleString()} points
            </Text>
          )}
        </View>

      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    margin: 16,
  },
  tile: {
    backgroundColor: colors.background.primary,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border.decorative,
    padding: 16,
    gap: 8,
  },

  // Header row
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    height: 32,
  },
  accountName: {
    flex: 1,
    fontSize: 14,
    fontWeight: '600',
    color: colors.text.regular,
    lineHeight: 20,
  },

  // Input area — indented 40px (32px icon + 8px gap)
  inputArea: {
    paddingLeft: 40,
    gap: 4,
  },
  label: {
    fontSize: 14,
    fontWeight: '400',
    color: colors.text.subdued,
    lineHeight: 20,
  },
  field: {
    flexDirection: 'row',
    alignItems: 'baseline',
    borderBottomWidth: 1,
    borderBottomColor: colors.border.input,
    paddingVertical: 8,
    paddingRight: 16,
  },
  currency: {
    fontSize: fontSize.bodyLarge,
    fontWeight: '400',
    color: colors.text.subdued,
  },
  input: {
    flex: 1,
    fontSize: fontSize.bodyLarge,
    fontWeight: '400',
    color: colors.text.regular,
    paddingVertical: 0,
    paddingHorizontal: 4,
  },

  // Microcopy beneath input
  microcopy: {
    fontSize: 12,
    fontWeight: '400',
    color: colors.text.subdued,
    lineHeight: 16,
    paddingTop: 4,
  },

  // Error message beneath input
  errorText: {
    fontSize: 12,
    fontWeight: '400',
    color: colors.text.error,
    lineHeight: 16,
    paddingTop: 4,
  },
});
