import { useAuth } from "../context/AuthContext";

function WelcomeBanner() {
  const { token } = useAuth();

  const userName =
    localStorage.getItem("userName") ||
    "Movie Lover";

  return (
    <div className="bg-gradient-to-r from-red-700 via-red-900 to-black text-white px-10 py-8">

      {token ? (
        <>
          <h1 className="text-4xl font-bold mb-2">
            Welcome back, {userName} 👋
          </h1>

          <p className="text-gray-300">
            Ready to discover your next favorite movie?
          </p>
        </>
      ) : (
        <>
          <h1 className="text-4xl font-bold mb-2">
            Welcome to CineMatch AI 🎬
          </h1>

          <p className="text-gray-300">
            Login to unlock personalized recommendations.
          </p>
        </>
      )}

    </div>
  );
}

export default WelcomeBanner;