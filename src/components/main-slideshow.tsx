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
    <View>
      <Carousel
        ref={ref}
        itemSize={170}
        style={{
          width,
          height: 250,
        }}
        data={movies}
        renderItem={({ item }) => (
          <MoviePoster id={item.id} poster={item.poster} />
        )}
        layout={{
          type: "parallax",
          scale: 0.9,
          offset: 30,
        }}
      />
    </View>
  );
};

export default MainSlideshow;
