import MainSlideshow from "@/components/main-slideshow";
import MovieHorizontalList from "@/components/movies/movie-horizontal-list";
import { useMovies } from "@/hooks/useMovies";
import { ActivityIndicator, ScrollView, Text, View } from "react-native";

import { useSafeAreaInsets } from "react-native-safe-area-context";

const HomeScreen = () => {
  const { nowPlayingQuery, popularQuery, topRatedQuery, upcomingQuery } =
    useMovies();
  const safeArea = useSafeAreaInsets();

  if (
    nowPlayingQuery.isLoading ||
    popularQuery.isLoading ||
    topRatedQuery.isLoading ||
    upcomingQuery.isLoading
  ) {
    return (
      <View className="flex-1 justify-center items-center">
        <ActivityIndicator color={"purple"} />
      </View>
    );
  }

  return (
    <ScrollView
      className="flex-1 bg-white"
      showsVerticalScrollIndicator={false}
    >
      <View
        style={{
          paddingTop: safeArea.top + 8,
          paddingBottom: safeArea.bottom + 24,
        }}
      >
        <View className="px-4 mb-3">
          <Text className="text-3xl font-bold text-neutral-900">TMDB HUB</Text>
          <Text className="text-sm text-neutral-500 mt-0.5">Now Playing</Text>
        </View>

        <MainSlideshow movies={nowPlayingQuery.data ?? []} />

        <MovieHorizontalList
          movies={popularQuery.data ?? []}
          title="Popular"
          className="mb-5"
        />
        <MovieHorizontalList
          movies={topRatedQuery.data ?? []}
          title="Top Rated"
          className="mb-5"
        />
        <MovieHorizontalList
          movies={upcomingQuery.data ?? []}
          title="Upcoming"
        />
      </View>
    </ScrollView>
  );
};

export default HomeScreen;
