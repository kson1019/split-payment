import { useState, useRef, useCallback } from 'react';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { PayCardScreen } from './src/screens/PayCardScreen';
import { BottomNavBar } from './src/components/BottomNavBar';

export default function App() {
  const [navVisible, setNavVisible] = useState(false);
  const hideTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleScroll = useCallback(() => {
    if (hideTimer.current) clearTimeout(hideTimer.current);
    setNavVisible(true);
  }, []);

  const handleScrollEnd = useCallback(() => {
    hideTimer.current = setTimeout(() => setNavVisible(false), 600);
  }, []);

  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1 }} edges={[]}>
        <StatusBar hidden />
        <PayCardScreen onScrollStart={handleScroll} onScrollEnd={handleScrollEnd} />
      </SafeAreaView>
      <BottomNavBar visible={navVisible} />
    </SafeAreaProvider>
  );
}
