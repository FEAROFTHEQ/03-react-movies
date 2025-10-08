import axios from "axios";
import type { Movie } from "../types/movie";

axios.defaults.baseURL = "https://api.themoviedb.org/3/search";

interface MovieResponse {
  results: Movie[];
}

export default async function fetchMovies(query: string): Promise<Movie[]> {
  const { data } = await axios.get<MovieResponse>(
    `movie?query=${query}&include_adult=false&language=en-US&page=1`,
    {
      params: {},
      headers: {
        Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`,
      },
    }
  );
  return data.results;
}
