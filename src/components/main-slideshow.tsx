import { Movie } from "@/infra/interfaces/movie.interface";
import { useRef } from "react";
import { useWindowDimensions, View } from "react-native";

import { Carousel, type CarouselRef } from "react-native-reanimated-carousel";
import MoviePoster from "./movies/movie-poster";

interface Props {
  movies: Movie[];
}

const MainSlideshow = ({ movies }: Props) => {
  const { width } = useWindowDimensions();
  const ref = useRef<CarouselRef>(null);

  return (
    <View className="h-[250px] w-full mb-5">
      <Carousel
        ref={ref}
        loop
        itemSize={180}
        style={{
          width,
          height: 250,
        }}
        contentContainerStyle={{
          justifyContent: "center",
          alignItems: "center",
        }}
        data={movies}
        renderItem={({ item }) => (
          <MoviePoster id={item.id} poster={item.poster} />
        )}
        layout={{
          type: "parallax",
          scale: 1,
          adjacentScale: 0.88,
          offset: 12,
        }}
      />
    </View>
  );
};

export default MainSlideshow;
