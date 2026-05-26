import { View, Text, StyleSheet } from 'react-native';
import { AlertTriangle, AlertCircle, CheckCircle2, Info } from 'lucide-react-native';
import type { LucideIcon } from 'lucide-react-native';
import { colors } from '../tokens';

export type AlertType = 'system-error' | 'list-error' | 'soft' | 'success' | 'info';

interface AlertProps {
  type: AlertType;
  title: string;
  message?: string;
}

const CONFIG: Record<AlertType, { Icon: LucideIcon; iconColor: string; titleColor: string; iconSize: number }> = {
  'system-error': { Icon: AlertTriangle, iconColor: colors.icon.error, titleColor: colors.text.error, iconSize: 20 },
  'list-error': { Icon: AlertTriangle, iconColor: colors.icon.error, titleColor: colors.text.error, iconSize: 16 },
  soft: { Icon: AlertCircle, iconColor: colors.icon.warning, titleColor: colors.text.warning, iconSize: 16 },
  success: { Icon: CheckCircle2, iconColor: colors.icon.success, titleColor: colors.text.success, iconSize: 16 },
  info: { Icon: Info, iconColor: colors.icon.info, titleColor: colors.text.info, iconSize: 16 },
};

const PADDING: Record<AlertType, number> = {
  'system-error': 12,
  'list-error': 8,
  soft: 4,
  success: 4,
  info: 4,
};

export function Alert({ type, title, message }: AlertProps) {
  const { Icon, iconColor, titleColor, iconSize } = CONFIG[type];

  return (
    <View style={[styles.container, { paddingVertical: PADDING[type] }]} accessibilityRole="alert">
      <Icon size={iconSize} color={iconColor} strokeWidth={2} style={{ marginTop: 1 }} />
      <View style={styles.textBlock}>
        <Text style={[styles.title, { color: titleColor, fontSize: iconSize === 20 ? 16 : 14 }]}>{title}</Text>
        {message && <Text style={styles.message}>{message}</Text>}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
    paddingHorizontal: 16,
    backgroundColor: colors.background.primary,
    width: '100%',
  },
  textBlock: {
    flex: 1,
    gap: 2,
  },
  title: {
    fontWeight: '600',
    lineHeight: 20,
  },
  message: {
    fontSize: 12,
    fontWeight: '400',
    color: colors.text.subdued,
    lineHeight: 16,
  },
});
