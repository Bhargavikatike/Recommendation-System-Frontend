import { useState } from "react";
import { searchMovies } from "../api/movieApi";
import MovieCard from "./MovieCard";

function SearchBar() {
  const [keyword, setKeyword] = useState("");
  const [movies, setMovies] = useState([]);

  const handleSearch = async (e) => {
    const value = e.target.value;

    setKeyword(value);

    if (!value.trim()) {
      setMovies([]);
      return;
    }

    try {
      const data = await searchMovies(value);
      setMovies(data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="px-10 py-8 bg-black">

      <div className="flex justify-center">
  <input
    type="text"
    placeholder="🔍 Search movies..."
    value={keyword}
    onChange={handleSearch}
    className="w-full max-w-3xl p-4 rounded-xl bg-[#111] text-white border border-gray-700 focus:border-red-500 outline-none"
  />
</div>

      {movies.length > 0 && (
        <div className="grid md:grid-cols-4 gap-6 mt-8">

          {movies.map((movie) => (
            <MovieCard
              key={movie._id}
              movie={movie}
            />
          ))}

        </div>
      )}

    </div>
  );
}

export default SearchBar;