import { movieApi } from "@/core/api/movie-api";
import { MovieResponse } from "@/infra/interfaces/movie-reponse";
import { MovieMapper } from "@/infra/mappers/movie.mapper";

export const topRatedMoviesAction = async () => {
  try {
    const { data } = await movieApi.get<MovieResponse>("/movie/top_rated");

    const movies = data.results.map(MovieMapper.fromMovieReponseToMovieData);

    return movies;
  } catch (error) {
    throw new Error("Can't use this service right now.");
  }
};
