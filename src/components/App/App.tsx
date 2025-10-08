import { useState } from "react";
// import css from "./App.module.css";
import toast, { Toaster } from "react-hot-toast";
import fetchMovies from "../../services/movieService";
import SearchBar from "../SearchBar/SearchBar";
import type { Movie } from "../../types/movie";

export default function App() {
  const [movies, setMovies] = useState<Movie[]>([]);
  async function handleSubmit(query: string): Promise<void> {
    const results = await fetchMovies(query);
    console.log(results);
    if (results.length === 0) {
      toast.error("No movies found for your request.", {
        position: "top-left",
      });
      return;
    }
    setMovies(results);
    console.log(movies);
  }

  return (
    <>
      <Toaster />
      <SearchBar onSubmit={handleSubmit} />
    </>
  );
}
