import { Image, Pressable } from "react-native";

interface Props {
  id: number;
  poster: string;
  smallSize?: boolean;
}

const MoviePoster = ({ id, poster, smallSize = false }: Props) => {
  return (
    <Pressable className="flex-1 items-center justify-center px-1 active:opacity-95">
      <Image
        source={{ uri: poster }}
        className="shadow rounded-2xl w-full h-full"
        style={{
          width: smallSize ? 85 : 150,
          height: smallSize ? 130 : 250,
        }}
        resizeMode="cover"
      />
    </Pressable>
  );
};

export default MoviePoster;
