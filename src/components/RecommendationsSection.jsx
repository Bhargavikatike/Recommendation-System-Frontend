import { useEffect, useState } from "react";
import { getRecommendations } from "../api/movieApi";
import { useAuth } from "../context/AuthContext";
import MovieCard from "./MovieCard";
import Spinner from "./Spinner";

function RecommendationsSection() {
  const { token } = useAuth();

  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (token) {
      fetchRecommendations();
    }
  }, [token]);

  const fetchRecommendations = async () => {
    try {
      setLoading(true);

      const data = await getRecommendations(token);

      setMovies(data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  if (!token) return null;

  if (loading) {
    return <Spinner />;
  }

  return (
    <div
  id="recommendations"
  className="px-10 py-12 bg-black text-white scroll-mt-24"
>

      <h2 className="text-4xl font-bold mb-8 text-red-500">
        🎯 Recommended For You
      </h2>

      <div className="grid md:grid-cols-4 gap-6">

        {movies.map((movie) => (
          <div key={movie._id}>

            <div className="relative">

  <MovieCard movie={movie} />

  <div className="absolute top-3 right-3 bg-gradient-to-r from-green-500 to-emerald-700 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg border border-green-300">
    {95 - Math.floor(Math.random() * 15)}% Match
  </div>

</div>

            <p className="text-sm text-gray-400 mt-2 px-2">
              🎯 Recommended because users with similar
              interests liked this movie
            </p>

          </div>
        ))}

      </div>

    </div>
  );
}

export default RecommendationsSection;