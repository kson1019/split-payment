import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { CirclePlus } from 'lucide-react-native';
import { colors } from '../tokens';

interface LinkWithIconProps {
  label: string;
  onPress?: () => void;
}

export function LinkWithIcon({ label, onPress }: LinkWithIconProps) {
  return (
    <TouchableOpacity onPress={onPress} style={styles.container} activeOpacity={0.7}>
      <CirclePlus size={20} color={colors.icon.interactive} strokeWidth={2} />
      <Text style={styles.label}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: colors.background.primary,
    borderBottomWidth: 1,
    borderBottomColor: colors.border.decorative,
  },
  label: {
    fontSize: 16,
    fontWeight: '400',
    color: colors.icon.interactive,
  },
});
