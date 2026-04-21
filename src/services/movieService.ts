import axios from "axios";
import type { Movie } from "../types/movie";

const tmbdToken = import.meta.env.VITE_TMDB_TOKEN;

const fetchMovie = async (query: string): Promise<Movie> => {
  const response = await axios.get<Movie>(
    `https://api.themoviedb.org/3/search/movie`,
    {
      params: {
        query,
      },
      headers: {
        Authorization: `Bearer ${tmbdToken}`,
      },
    },
  );
  return response.data;
};

export default fetchMovie;
