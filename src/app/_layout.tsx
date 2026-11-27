import { router, Stack, useRootNavigationState, useSegments } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { onAuthStateChanged, type User } from "firebase/auth";
import { useEffect, useState } from "react";
import { SafeAreaProvider } from "react-native-safe-area-context";

import { AuthSessionContext } from "@/services/auth-session";
import { auth } from "../../firebaseConfig";

void SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [user, setUser] = useState<User | null>(null);
  const [isReady, setIsReady] = useState(false);
  const navigationKey = useRootNavigationState()?.key;
  const [routeGroup] = useSegments();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setIsReady(true);
    });

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (!isReady || !navigationKey) return;

    if (user && routeGroup !== "(app)") {
      router.replace("/(app)");
    } else if (!user && routeGroup !== "(auth)") {
      router.replace("/(auth)/login");
    } else {
      void SplashScreen.hideAsync();
    }
  }, [isReady, navigationKey, routeGroup, user]);

  return (
    <SafeAreaProvider>
      <AuthSessionContext.Provider value={isReady ? user : undefined}>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="(auth)" />
          <Stack.Screen name="(app)" />
        </Stack>
      </AuthSessionContext.Provider>
     </SafeAreaProvider>
  );
}
