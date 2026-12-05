import { movieApi } from "@/core/api/movie-api";
import { MovieResponse } from "@/infra/interfaces/movie-reponse";

export const nowPlayingAction = async () => {
  try {
    const { data } = await movieApi.get<MovieResponse>("/movie/now_playing");
    console.log(data.results)
    
    return []
  } catch (error) {
    throw new Error("Can't use this service right now.");
  }
};
