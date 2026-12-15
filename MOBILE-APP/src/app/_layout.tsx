// src/app/_layout.tsx
import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false, // у вас свои заголовки в styles
      }}
    >
      <Stack.Screen name="index" />
      <Stack.Screen name="player" />
    </Stack>
  );
}