import { Movie } from "@/infra/interfaces/movie.interface";
import { FlatList, Text, View } from "react-native";
import MoviePoster from "./movie-poster";

interface Props {
  title?: string;
  movies: Movie[];
  className?: string;
}

const MovieHorizontalList = ({ title, movies, className }: Props) => {
  return (
    <View className={className}>
      {title && (
        <Text className="text-2xl font-bold text-neutral-900 px-4 mb-3">
          {title}
        </Text>
      )}
      <FlatList
        horizontal
        data={movies}
        contentContainerStyle={{ paddingHorizontal: 10 }}
        renderItem={({ item }) => (
          <MoviePoster id={item.id} poster={item.poster} smallSize />
        )}
        keyExtractor={(item) => item.id.toString()}
        showsHorizontalScrollIndicator={false}
      />
    </View>
  );
};

export default MovieHorizontalList;
