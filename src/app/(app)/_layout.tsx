import { Stack } from "expo-router";
import { useContext } from "react";

import { AuthSessionContext } from "@/services/auth-session";

export default function AppLayout() {
  const user = useContext(AuthSessionContext);
  if (!user) return null;

  return <Stack screenOptions={{ headerShown: false }} />;
}
