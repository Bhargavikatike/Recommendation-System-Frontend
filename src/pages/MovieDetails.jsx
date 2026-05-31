import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
  getMovieById,
  likeMovie,
  unlikeMovie,
  addReview,
  addToWatchHistory,
} from "../api/movieApi";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";
import { getProfile } from "../api/authApi";
import {
  FaHeart,
  FaRegHeart,
  FaStar
} from "react-icons/fa";
import Spinner from "../components/Spinner";

function MovieDetails() {
  const { id } = useParams();
  const { token } = useAuth();

  const [movie, setMovie] = useState(null);
  const [liked, setLiked] = useState(false);
  const [comment, setComment] = useState("");
const [rating, setRating] = useState(5);

  useEffect(() => {
  console.log("MOVIE PAGE OPENED");

  fetchMovie();
}, [id]);

  const fetchMovie = async () => {
    try {
      const data = await getMovieById(id);
      setMovie(data);
      if (token) {
  console.log("ADDING TO WATCH HISTORY:", id);

  await addToWatchHistory(id, token);
}
      try {
  if (token) {
  const profile = await getProfile(token);

  const alreadyLiked =
    profile?.likedMovies?.some(
      (m) => m._id === id
    ) || false;

  setLiked(alreadyLiked);
}



} catch (error) {

  toast.error(
    error.response?.data?.message ||
    "Unable to unlike movie"
  );

}
    } catch (error) {
      console.log(error);
    }
  };

  const handleLike = async () => {
  try {
    await likeMovie(id, token);

    setLiked(true);

    toast.success(
      "Movie added to favorites ❤️"
    );

    fetchMovie();

  } catch (error) {

    if (
      error.response?.data?.message
        ?.toLowerCase()
        .includes("already")
    ) {
      setLiked(true);
    }

    toast.error(
      error.response?.data?.message ||
      "Unable to like movie"
    );
  }
};

const handleUnlike = async () => {
  try {
    await unlikeMovie(id, token);

    setLiked(false);

    toast.success(
      "Removed from favorites"
    );

    fetchMovie();

  } catch (error) {
    console.log(error);
  }
};

const handleReviewSubmit = async () => {
  try {

    await addReview(
      id,
      {
        comment,
        rating,
      },
      token
    );

    toast.success(
      "Review added successfully ⭐"
    );

    setComment("");
    setRating(5);

    fetchMovie();

  } catch (error) {

    toast.error(
      error.response?.data?.message ||
      "Unable to add review"
    );

  }
};

  if (!movie) {
  return <Spinner />;
}

  return (
    <div className="bg-black min-h-screen text-white">

      {/* Hero Section */}
      <div className="relative h-[80vh]">

        <img
          src={movie.poster}
          alt={movie.title}
          className="w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-black/70"></div>

        <div className="absolute bottom-10 left-10 max-w-3xl">

          <h1 className="text-6xl font-bold mb-4">
            {movie.title}
          </h1>

          <div className="flex gap-4 mb-4">

            <span className="bg-red-600 px-4 py-2 rounded">
              ⭐ {movie.averageRating}
            </span>

            <span className="bg-gray-800 px-4 py-2 rounded">
              {movie.releaseYear}
            </span>

          </div>

          <p className="text-lg text-gray-300">
            {movie.description}
          </p>

          <div
  onClick={liked ? handleUnlike : handleLike}
  className="flex items-center gap-3 cursor-pointer w-fit mt-6 group"
>
  {liked ? (
    <FaHeart
      className="text-red-500 text-3xl transition"
    />
  ) : (
    <FaRegHeart
      className="text-white text-3xl group-hover:text-red-500 transition"
    />
  )}

  <span
    className={`font-semibold text-lg transition ${
      liked
        ? "text-red-500"
        : "text-white group-hover:text-red-400"
    }`}
  >
    {liked ? "Liked" : "Like"}
  </span>
</div>

          <div className="flex flex-wrap gap-3 mt-5">

            {movie?.genre?.map((g, index) => (
              <span
                key={index}
                className="bg-red-600/20 text-red-400 px-3 py-1 rounded"
              >
                {g}
              </span>
            ))}

          </div>

        </div>

      </div>

<div className="p-10">

  <h2 className="text-4xl font-bold mb-6">
    Write a Review
  </h2>

  <div className="bg-[#111] p-6 rounded-xl max-w-2xl">

    <div className="flex gap-2 mb-5">

  {[1, 2, 3, 4, 5].map((star) => (
    <FaStar
      key={star}
      onClick={() => setRating(star)}
      className={`cursor-pointer text-3xl transition ${
        star <= rating
          ? "text-yellow-400"
          : "text-gray-500"
      }`}
    />
  ))}

</div>

<p className="text-gray-400 mb-4">
  Your Rating: {rating}/5
</p>

    <textarea
      value={comment}
      onChange={(e) =>
        setComment(e.target.value)
      }
      placeholder="Write your review..."
      className="w-full p-4 rounded bg-[#222] min-h-[120px]"
    />

    <button
      onClick={handleReviewSubmit}
      className="mt-4 bg-red-600 hover:bg-red-700 px-6 py-3 rounded-lg"
    >
      Submit Review
    </button>

  </div>

</div>

      {/* Reviews Section */}
      <div className="p-10">

        <h2 className="text-4xl font-bold mb-8">
          Reviews
        </h2>

        {!movie?.reviews || movie.reviews.length === 0 ? (
          <p>No reviews yet.</p>
        ) : (
          <div className="space-y-6">

            {movie.reviews.map((review) => (
              <div
                key={review._id}
                className="bg-[#111] p-6 rounded-xl"
              >
                <h3 className="font-bold text-xl">
                  {review.name}
                </h3>

                <p className="text-yellow-400 mt-2">
                  ⭐ {review.rating}
                </p>

                <p className="text-gray-300 mt-3">
                  {review.comment}
                </p>
              </div>
            ))}

          </div>
        )}

      </div>

    </div>
  );
}

export default MovieDetails;