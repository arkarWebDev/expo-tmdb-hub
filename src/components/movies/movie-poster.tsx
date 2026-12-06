import { Image, Pressable } from "react-native";

interface Props {
  id: number;
  poster: string;
  smallSize?: boolean;
}

const MoviePoster = ({ id, poster, smallSize = false }: Props) => {
  return (
    <Pressable className="flex-1 items-center justify-center px-1.5 active:opacity-90">
      <Image
        source={{ uri: poster }}
        className="shadow rounded-2xl"
        style={{
          width: smallSize ? 100 : 160,
          height: smallSize ? 150 : 240,
        }}
        resizeMode="cover"
      />
    </Pressable>
  );
};

export default MoviePoster;
