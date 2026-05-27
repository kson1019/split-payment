import { View, Text, StyleSheet } from 'react-native';
import { Info, TriangleAlert, OctagonAlert, CircleCheck } from 'lucide-react-native';
import { colors, fontSize } from '../tokens';

export type AlertVariant = 'info' | 'error' | 'soft' | 'success';

interface AlertProps {
  variant: AlertVariant;
  title: string;
  message?: string;
}

const CONFIG: Record<AlertVariant, { Icon: React.ComponentType<{ size: number; color: string; strokeWidth: number }>; color: string }> = {
  info:    { Icon: Info,          color: colors.text.info },
  error:   { Icon: TriangleAlert, color: colors.text.error },
  soft:    { Icon: OctagonAlert,  color: colors.text.warning },
  success: { Icon: CircleCheck,   color: colors.text.success },
};

export function Alert({ variant, title, message }: AlertProps) {
  const { Icon, color } = CONFIG[variant];
  const hasMessage = Boolean(message);

  return (
    <View style={styles.container}>
      <View style={[styles.row, hasMessage && styles.rowTop]}>
        <View style={styles.iconWrap}>
          <Icon size={16} color={color} strokeWidth={2} />
        </View>
        <View style={styles.textBlock}>
          <Text style={[styles.title, { color }]}>{title}</Text>
          {hasMessage && <Text style={styles.message}>{message}</Text>}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.background.primary,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  rowTop: {
    alignItems: 'flex-start',
  },
  iconWrap: {
    paddingTop: 2,
    flexShrink: 0,
  },
  textBlock: {
    flex: 1,
    gap: 2,
  },
  title: {
    fontSize: fontSize.bodyMedium,
    fontWeight: '400',
    lineHeight: 20,
  },
  message: {
    fontSize: fontSize.bodySmall,
    fontWeight: '400',
    color: colors.text.subdued,
    lineHeight: 16,
  },
});
