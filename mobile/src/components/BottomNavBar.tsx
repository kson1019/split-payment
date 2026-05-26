import { View, StyleSheet } from 'react-native';
import { colors } from '../tokens';

export function BottomNavBar() {
  return (
    <View style={styles.container}>
      <View style={styles.pill} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 34,
    backgroundColor: colors.background.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pill: {
    width: 134,
    height: 5,
    borderRadius: 9999,
    backgroundColor: colors.text.regular,
  },
});
