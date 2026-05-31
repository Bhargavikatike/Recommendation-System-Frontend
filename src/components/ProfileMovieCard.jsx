function ProfileMovieCard({ movie }) {
  return (
    <div className="bg-[#111] rounded-xl overflow-hidden hover:scale-105 transition duration-300">

      <img
        src={movie.poster}
        alt={movie.title}
        className="w-full h-48 object-cover"
      />

      <div className="p-4">

        <h3 className="font-bold text-lg text-white">
          {movie.title}
        </h3>

        <p className="text-gray-400 text-sm">
          {movie.releaseYear}
        </p>

        <p className="text-yellow-400 mt-2">
          ⭐ {movie.averageRating}
        </p>

      </div>

    </div>
  );
}

export default ProfileMovieCard;