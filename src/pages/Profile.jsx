import { useEffect, useState } from "react";
import { getProfile } from "../api/authApi";
import { useAuth } from "../context/AuthContext";
import ProfileMovieCard from "../components/ProfileMovieCard";
import Spinner from "../components/Spinner";

function Profile() {
  const { token } = useAuth();

  const [user, setUser] = useState(null);

  useEffect(() => {
    if (token) {
      fetchProfile();
    }
  }, [token]);

  const fetchProfile = async () => {
    try {
      const data = await getProfile(token);

      console.log("PROFILE DATA:", data);
      console.log(
        "WATCH HISTORY IDS:",
        data.watchHistory.map((movie) => movie._id)
      );

      setUser(data);
    } catch (error) {
      console.log(error);
    }
  };

  

  // User not logged in
  if (!token) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <h1 className="text-3xl font-bold">
          Please login to view your profile
        </h1>
      </div>
    );
  }

  // Loading profile
  if (!user) {
    return <Spinner />;
  }

  console.log(
    "WATCH HISTORY IDS:",
  user.watchHistory.map(movie => movie._id)
);

  const reviewCount = user.likedMovies.reduce(
    (total, movie) =>
      total + (movie.reviews?.length || 0),
    0
  );

  const totalScore =
    user.likedMovies.length +
    user.watchHistory.length +
    reviewCount;

  return (
    <div className="min-h-screen bg-black text-white p-8">

      {/* Header */}
      <div className="bg-[#111] rounded-2xl p-8 flex items-center gap-6 mb-10">

        <div className="w-24 h-24 rounded-full bg-red-600 flex items-center justify-center text-4xl font-bold">
          {user.name[0]}
        </div>

        <div>
          <h1 className="text-4xl font-bold">
            {user.name}
          </h1>

          <p className="text-gray-400">
            {user.email}
          </p>

          <p className="text-gray-500 text-sm mt-2">
            Member since {new Date(user.createdAt).getFullYear()}
          </p>
        </div>

      </div>

      {/* Activity Dashboard */}
      <div className="bg-[#111] rounded-2xl p-8 mb-12">

        <h2 className="text-3xl font-bold mb-8 text-red-500">
          🏆 CineMatch Activity Score
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

          <div className="bg-black p-6 rounded-xl text-center">
            <h3 className="text-gray-400 mb-2">
              ❤️ Likes
            </h3>

            <p className="text-4xl font-bold text-red-500">
              {user.likedMovies.length}
            </p>
          </div>

          <div className="bg-black p-6 rounded-xl text-center">
            <h3 className="text-gray-400 mb-2">
              🎬 Watched
            </h3>

            <p className="text-4xl font-bold text-red-500">
              {user.watchHistory.length}
            </p>
          </div>

          <div className="bg-black p-6 rounded-xl text-center">
            <h3 className="text-gray-400 mb-2">
              📝 Reviews
            </h3>

            <p className="text-4xl font-bold text-red-500">
              {reviewCount}
            </p>
          </div>

          <div className="bg-black p-6 rounded-xl text-center">
            <h3 className="text-gray-400 mb-2">
              ⭐ Total Score
            </h3>

            <p className="text-4xl font-bold text-yellow-400">
              {totalScore}
            </p>
          </div>

        </div>

      </div>


{/* Achievements */}
<div className="bg-[#111] rounded-2xl p-8 mb-12">

  <h2 className="text-3xl font-bold mb-6 text-red-500">
    🏅 Achievements
  </h2>

  <div className="grid md:grid-cols-2 gap-6">

    {user.watchHistory.length >= 1 && (
      <div className="bg-black p-5 rounded-xl">
        <h3 className="text-xl font-bold text-white">
          🎬 Movie Explorer
        </h3>

        <p className="text-gray-400 mt-2">
          Watched your first movie.
        </p>
      </div>
    )}

    {user.likedMovies.length >= 1 && (
      <div className="bg-black p-5 rounded-xl">
        <h3 className="text-xl font-bold text-white">
          ❤️ Movie Fan
        </h3>

        <p className="text-gray-400 mt-2">
          Liked your first movie.
        </p>
      </div>
    )}

    {reviewCount >= 1 && (
      <div className="bg-black p-5 rounded-xl">
        <h3 className="text-xl font-bold text-shadow-white">
          📝 Reviewer
        </h3>

        <p className="text-gray-400 mt-2">
          Submitted your first review.
        </p>
      </div>
    )}

    {reviewCount >= 5 && (
      <div className="bg-black p-5 rounded-xl">
        <h3 className="text-xl font-bold text-green-400">
          ⭐ Critic
        </h3>

        <p className="text-gray-400 mt-2">
          Submitted 5+ reviews.
        </p>
      </div>
    )}

  </div>

</div>

      {/* Recently Watched */}
      <div className="mb-12">

        <h2 className="text-3xl font-bold mb-6  text-red-500">
          🎬 Recently Watched
        </h2>

        <div className="grid md:grid-cols-4 gap-6">

          {user.watchHistory.map((movie, index) => (
            <ProfileMovieCard
              key={`${movie._id}-${index}`}
              movie={movie}
            />
          ))}

        </div>

      </div>

      {/* Liked Movies */}
      <div>

        <h2 className="text-3xl font-bold mb-6  text-red-500">
          ❤️ Liked Movies
        </h2>

        <div className="grid md:grid-cols-4 gap-6">

          {user.likedMovies.map((movie) => (
            <ProfileMovieCard
              key={movie._id}
              movie={movie}
            />
          ))}

        </div>

      </div>

    </div>
  );
}

export default Profile;