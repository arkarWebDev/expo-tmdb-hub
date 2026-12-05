import { DarkTheme, DefaultTheme, ThemeProvider } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { Text, useColorScheme } from "react-native";

import { nowPlayingAction } from "@/core/actions/movies/now-playing.action";
import "../global.css";

SplashScreen.preventAutoHideAsync();

export default function TabLayout() {
  const colorScheme = useColorScheme();
  nowPlayingAction();
  return (
    <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
      <Text className="text-2xl text-red-600">Hello World</Text>
    </ThemeProvider>
  );
}
