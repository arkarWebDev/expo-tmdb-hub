import { Result } from "../interfaces/movie-reponse";
import { Movie } from "../interfaces/movie.interface";

const TMDB_IMG_BASE_URL = "https://image.tmdb.org/t/p/w500";

export class MovieMapper {
  static fromMovieReponseToMovieData(movie: Result): Movie {
    return {
      id: movie.id,
      title: movie.title,
      description: movie.overview,
      releaseDate: movie.release_date,
      rating: movie.vote_average,
      poster: `${TMDB_IMG_BASE_URL}${movie.poster_path}`,
      backdrop: `${TMDB_IMG_BASE_URL}${movie.backdrop_path}`,
    };
  }
}
