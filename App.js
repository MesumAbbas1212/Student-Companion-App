import { useState, useEffect, useCallback } from 'react';
import { View, StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';

import AppNavigator from './navigation/AppNavigator';
import SplashScreen from './screens/SplashScreen';
import { getUser } from './services/storage';
import { colors } from './theme';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(null);

  useEffect(() => {
    initialize();
  }, []);

  const initialize = async () => {
    const savedUser = await getUser();
    if (savedUser) {
      setIsLoggedIn(true);
    } else {
      setIsLoggedIn(false);
    }
  };

  const handleLogin = useCallback(() => {
    setIsLoggedIn(true);
  }, []);

  if (isLoggedIn === null) {
    return <SplashScreen />;
  }

  return (
    <View style={styles.container}>
      <StatusBar style="auto" />
      <AppNavigator isLoggedIn={isLoggedIn} onLogin={handleLogin} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
});
