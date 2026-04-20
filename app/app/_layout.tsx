import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack>
      {/* Tabs (main app) */}
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />

      {/* You can add more screens later */}
    </Stack>
  );
}
