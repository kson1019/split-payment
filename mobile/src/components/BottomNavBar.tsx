import { useEffect, useRef } from 'react';
import { Animated, StyleSheet, View } from 'react-native';

interface BottomNavBarProps {
  platform?: 'ios' | 'android';
  visible?: boolean;
}

export function BottomNavBar({ platform = 'ios', visible = false }: BottomNavBarProps) {
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(opacity, {
      toValue: visible ? 1 : 0,
      duration: 180,
      useNativeDriver: true,
    }).start();
  }, [visible]);

  const isIOS = platform === 'ios';

  return (
    <Animated.View
      style={[styles.bar, isIOS ? styles.barIOS : styles.barAndroid, { opacity }]}
      pointerEvents="none"
    >
      <View style={isIOS ? styles.pillIOS : styles.pillAndroid} />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  bar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  barIOS: {
    paddingTop: 21,
    paddingBottom: 8,
  },
  barAndroid: {
    paddingTop: 8,
    paddingBottom: 6,
  },
  pillIOS: {
    width: 134,
    height: 5,
    borderRadius: 9999,
    backgroundColor: '#000000',
    opacity: 0.2,
  },
  pillAndroid: {
    width: 72,
    height: 2,
    borderRadius: 4,
    backgroundColor: 'rgba(0,0,0,0.6)',
  },
});
