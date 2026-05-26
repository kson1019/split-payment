import { TouchableOpacity, View, Text, StyleSheet } from 'react-native';
import type { ReactNode } from 'react';
import { colors } from '../tokens';

interface ListItemProps {
  primaryText: string;
  secondaryText?: string;
  tag?: string;
  logo?: ReactNode;
  selected?: boolean;
  singleMop?: boolean;
  onPress?: () => void;
}

export function ListItem({ primaryText, secondaryText, tag, logo, selected = false, singleMop = false, onPress }: ListItemProps) {
  return (
    <TouchableOpacity onPress={onPress} style={styles.container} activeOpacity={0.7}>
      {logo && <View style={styles.logoSlot}>{logo}</View>}

      <View style={styles.info}>
        <Text style={styles.primary} numberOfLines={1}>{primaryText}</Text>
        {secondaryText && <Text style={styles.secondary}>{secondaryText}</Text>}
        {tag && <Text style={styles.tag}>{tag}</Text>}
      </View>

      {!singleMop && (
        <View style={[styles.radio, selected && styles.radioSelected]}>
          {selected && <View style={styles.radioDot} />}
        </View>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    minHeight: 73,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 12,
    backgroundColor: colors.background.primary,
    borderBottomWidth: 1,
    borderBottomColor: colors.border.decorative,
  },
  logoSlot: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  info: {
    flex: 1,
    gap: 2,
  },
  primary: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text.regular,
  },
  secondary: {
    fontSize: 12,
    fontWeight: '400',
    color: colors.text.subdued,
  },
  tag: {
    fontSize: 12,
    fontWeight: '400',
    color: colors.text.subdued,
  },
  radio: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: colors.border.track,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioSelected: {
    borderColor: colors.border.inputActive,
  },
  radioDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: colors.border.inputActive,
  },
});
