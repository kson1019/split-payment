import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { ChevronLeft, ArrowLeft, X } from 'lucide-react-native';
import { colors } from '../tokens';

type Variant = 'chevron-cancel' | 'arrow-close';

interface PageHeaderProps {
  title: string;
  variant?: Variant;
  onBack?: () => void;
  onClose?: () => void;
  closeLabel?: string;
}

export function PageHeader({
  title,
  variant = 'chevron-cancel',
  onBack,
  onClose,
  closeLabel = 'Cancel',
}: PageHeaderProps) {
  const isIos = variant === 'chevron-cancel';

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={onBack} style={styles.iconBtn} accessibilityLabel="Go back">
        {isIos
          ? <ChevronLeft size={24} color={colors.icon.regular} strokeWidth={2} />
          : <ArrowLeft size={22} color={colors.icon.regular} strokeWidth={2} />}
      </TouchableOpacity>

      <Text style={[styles.title, !isIos && styles.titleLeft]} numberOfLines={1}>{title}</Text>

      <View style={styles.closeSlot}>
        {isIos ? (
          <TouchableOpacity onPress={onClose} style={styles.cancelBtn}>
            <Text style={styles.cancelText}>{closeLabel}</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity onPress={onClose} style={styles.iconBtn} accessibilityLabel="Close">
            <X size={22} color={colors.icon.regular} strokeWidth={2} />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 44,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.background.header,
    borderBottomWidth: 1,
    borderBottomColor: colors.border.decorative,
    paddingHorizontal: 4,
  },
  iconBtn: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    flex: 1,
    textAlign: 'center',
    fontSize: 17,
    fontWeight: '600',
    color: colors.text.regular,
  },
  titleLeft: {
    textAlign: 'left',
  },
  closeSlot: {
    minWidth: 44,
    alignItems: 'flex-end',
  },
  cancelBtn: {
    height: 44,
    paddingHorizontal: 8,
    justifyContent: 'center',
  },
  cancelText: {
    fontSize: 17,
    fontWeight: '400',
    color: colors.icon.interactive,
  },
});
