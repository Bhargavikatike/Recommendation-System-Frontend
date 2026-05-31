import { FaStar, FaHeart } from "react-icons/fa";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

function MovieCard({ movie }) {
  return (
  <Link to={`/movie/${movie._id}`}>
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="bg-[#111] rounded-xl overflow-hidden shadow-lg hover:shadow-red-500/30 transition duration-300"
    >
      {/* Movie Poster */}
      <img
        src={movie.poster}
        alt={movie.title}
        className="w-full h-[350px] object-cover"
      />

      {/* Content */}
      <div className="p-4">
        {movie.averageRating >= 4.5 && (
  <div className="mb-3">
    <span className="bg-yellow-500 text-black px-3 py-1 rounded-full text-sm font-bold">
      ⭐ Top Rated
    </span>
  </div>
)}
        {/* Title */}
        <h2 className="text-xl font-bold mb-2">{movie.title}</h2>

        {/* Genre */}
        <div className="flex flex-wrap gap-2 mb-3">
          {movie.genre.map((g, index) => (
            <span
              key={index}
              className="bg-red-600/20 text-red-400 px-2 py-1 rounded text-sm"
            >
              {g}
            </span>
          ))}
        </div>

        {/* Description */}
        <p className="text-gray-400 text-sm mb-4 line-clamp-3">
          {movie.description}
        </p>

        {/* Bottom */}
        <div className="flex items-center justify-between">
          {/* Rating */}
          <div className="flex items-center gap-2 text-yellow-400">
            <FaStar />
            <span>{movie.averageRating || 0}</span>
          </div>

          {/* Likes */}
          <div className="flex items-center gap-2 text-red-500">
            <FaHeart />
            <span>{movie.likedMoviesCount || 0}</span>
          </div>
        </div>
      </div>
        </motion.div>
  </Link>
);
}

export default MovieCard;