import { View, Text, StyleSheet } from 'react-native';
import { SignalHigh, Wifi, BatteryFull } from 'lucide-react-native';
import { colors, fontSize } from '../tokens';

interface StatusBarProps {
  platform?: 'ios' | 'android';
  time?: string;
}

export function StatusBar({ platform = 'ios', time }: StatusBarProps) {
  const displayTime = time ?? (platform === 'ios' ? '9:41' : '12:00');
  const bg = platform === 'ios' ? colors.background.primary : colors.background.secondary;

  return (
    <View style={[styles.container, { backgroundColor: bg }]}>
      <Text style={styles.time}>{displayTime}</Text>
      <View style={styles.icons}>
        <SignalHigh size={16} color={colors.text.regular} strokeWidth={2} />
        <Wifi size={16} color={colors.text.regular} strokeWidth={2} />
        <BatteryFull size={20} color={colors.text.regular} strokeWidth={2} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 44,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
  },
  time: {
    fontSize: 15,
    fontWeight: '600',
    letterSpacing: -0.3,
    color: colors.text.regular,
  },
  icons: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
});
