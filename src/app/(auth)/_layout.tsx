import { Stack } from "expo-router";
import { useContext } from "react";

import { AuthSessionContext } from "@/services/auth-session";

export default function AuthLayout() {
  const user = useContext(AuthSessionContext);
  if (user !== null) return null;

  return <Stack screenOptions={{ headerShown: false }} />;
}
