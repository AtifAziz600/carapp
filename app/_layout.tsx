import { Stack } from "expo-router";
import './global.css';

export default function RootLayout() {
  return (
    <Stack>
    <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
    <Stack.Screen name="(drawers)" options={{ headerShown: false }} />
    <Stack.Screen name="cardetails[id]" options={{ headerShown: false}} />
   </Stack>
  );
}
