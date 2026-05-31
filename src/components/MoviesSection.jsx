import { useEffect, useState } from "react";
import MovieCard from "./MovieCard";
import { getMovies,getTrendingMovies, } from "../api/movieApi";

function MoviesSection() {
  const [movies, setMovies] = useState([]);
const [trendingMovies, setTrendingMovies] =
  useState([]);

  useEffect(() => {
    fetchMovies();
    fetchTrending();
  }, []);

  const fetchMovies = async () => {
    try {
      const data = await getMovies();
      setMovies(data);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchTrending = async () => {
  try {
    const data = await getTrendingMovies();

    console.log("TRENDING DATA:", data);

    setTrendingMovies(data);
  } catch (error) {
    console.log(error);
  }
};

console.log("TRENDING MOVIES:", trendingMovies);

  return (
    <div className="px-10 md:px-20 py-16 bg-black text-white">
      <h1 className="text-4xl font-bold mb-8 text-red-500">
        Trending Movies
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {trendingMovies.map((movie, index) => (
  <div key={movie._id}>

    <div className="mb-3 text-xl font-bold">

      {index === 0 && "🥇 #1 Trending"}

      {index === 1 && "🥈 #2 Trending"}

      {index === 2 && "🥉 #3 Trending"}

      {index > 2 && `🔥 #${index + 1} Trending`}

    </div>

    <MovieCard movie={movie} />

  </div>
))}
      </div>
    </div>
  );
}

export default MoviesSection;