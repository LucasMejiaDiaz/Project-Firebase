import AsyncStorage from "@react-native-async-storage/async-storage";
import { getApp, getApps, initializeApp } from "firebase/app";
import * as firebaseAuth from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { Platform } from "react-native";

const firebaseConfig = {
  apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.EXPO_PUBLIC_FIREBASE_APP_ID,
  measurementId: process.env.EXPO_PUBLIC_FIREBASE_MEASUREMENT_ID
};

const app = getApps().length === 0
  ? initializeApp(firebaseConfig)
  : getApp();

function getAppAuth(): firebaseAuth.Auth {
  if (Platform.OS === "web") {
    return firebaseAuth.getAuth(app);
  }

  // Firebase exports this helper in its React Native bundle.
  const { getReactNativePersistence } = firebaseAuth as typeof firebaseAuth & {
    getReactNativePersistence?: (
      storage: typeof AsyncStorage,
    ) => firebaseAuth.Persistence;
  };

  if (!getReactNativePersistence) {
    throw new Error("Firebase Auth could not load React Native persistence.");
  }

  try {
    return firebaseAuth.initializeAuth(app, {
      persistence: getReactNativePersistence(AsyncStorage),
    });
  } catch (error) {
    if ((error as { code?: string } | null)?.code !== "auth/already-initialized") {
      throw error;
    }
    return firebaseAuth.getAuth(app);
  }
}

const auth = getAppAuth();
const db = getFirestore(app);

export { app, auth, db };
