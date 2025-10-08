import { useState } from "react";
// import css from "./App.module.css";
import toast, { Toaster } from "react-hot-toast";
import fetchMovies from "../../services/movieService";
import SearchBar from "../SearchBar/SearchBar";
import type { Movie } from "../../types/movie";
import MovieGrid from "../MovieGrid/MovieGrid";
import Loader from "../Loader/Loader";
import ErrorMessage from "../ErrorMessage/ErrorMessage";
import MovieModal from "../MovieModal/MovieModal";

export default function App() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isGrid, setIsGrid] = useState(false);
  const [isError, setIsError] = useState(false);
  const [modalMovie, setModalMovie] = useState<Movie | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  async function handleSubmit(query: string): Promise<void> {
    try {
      setIsError(false);
      setIsLoading(true);
      setIsGrid(false);
      const results = await fetchMovies(query);
      console.log(results);
      if (results.length === 0) {
        toast.error("No movies found for your request.", {
          position: "top-left",
        });
        return;
      }
      setIsGrid(true);
      setMovies(results);
    } catch (err) {
      setIsError(true);
      console.log(err);
    } finally {
      setIsLoading(false);
    }
  }

  function handleSelect(movie: Movie): void {
    setModalMovie(movie);
    setIsModalOpen(true);
  }
  function handleClose() {
    setIsModalOpen(false);
    setModalMovie(null);
  }
  return (
    <>
      <Toaster />
      <SearchBar onSubmit={handleSubmit} />
      {isLoading && <Loader />}
      {isGrid && movies.length > 0 && (
        <MovieGrid onSelect={handleSelect} movies={movies} />
      )}
      {isError && <ErrorMessage />}
      {isModalOpen && <MovieModal onClose={handleClose} movie={modalMovie} />}
    </>
  );
}
