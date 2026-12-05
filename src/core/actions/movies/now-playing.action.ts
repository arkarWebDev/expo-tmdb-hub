import { movieApi } from "@/core/api/movie-api";
import { MovieResponse } from "@/infra/interfaces/movie-reponse";
import { MovieMapper } from "@/infra/mappers/movie.mapper";

export const nowPlayingAction = async () => {
  try {
    const { data } = await movieApi.get<MovieResponse>("/movie/now_playing");

    const movies = data.results.map(MovieMapper.fromMovieReponseToMovieData);

    return movies;
  } catch (error) {
    throw new Error("Can't use this service right now.");
  }
};
