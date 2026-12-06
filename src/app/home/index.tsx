import MainSlideshow from "@/components/main-slideshow";
import { useMovies } from "@/hooks/useMovies";
import { ActivityIndicator, Text, View } from "react-native";

import { useSafeAreaInsets } from "react-native-safe-area-context";

const HomeScreen = () => {
  const { nowPlayingQuery } = useMovies();
  const safeArea = useSafeAreaInsets();

  if (nowPlayingQuery.isLoading) {
    return (
      <View className="flex-1 justify-center items-center">
        <ActivityIndicator color={"purple"} />
      </View>
    );
  }

  return (
    <View style={{ paddingTop: safeArea.top }}>
      <Text className="text-3xl font-bold px-4 mb-2">TMDB HUB</Text>
      <MainSlideshow movies={nowPlayingQuery.data ?? []} />
    </View>
  );
};

export default HomeScreen;
