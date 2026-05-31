import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";
function Navbar() {
  const {
    isAuthenticated,
    logout,
  } = useAuth();
  return (
    <nav className="bg-black text-white px-8 py-4 flex items-center justify-between border-b border-gray-800 sticky top-0 z-50">
      
      {/* Logo */}
      <Link to="/">
        <h1 className="text-3xl font-bold text-red-500">
          CineMatch AI
        </h1>
      </Link>

      {/* Navigation Links */}
      <div className="flex items-center gap-6 text-lg">
        <Link
          to="/"
          className="hover:text-red-500 transition"
        >
          Home
        </Link>

        {isAuthenticated ? (
  <>
    <Link
      to="/profile"
      className="hover:text-red-500 transition"
    >
      Profile
    </Link>

    <button
  onClick={() => {
  localStorage.removeItem("userName");

  logout();

  toast.success(
    "Logged out successfully 👋"
  );
}}
  className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg transition"
>
  Logout
</button>
  </>
) : (
  <>
    <Link
      to="/login"
      className="hover:text-red-500 transition"
    >
      Login
    </Link>

    <Link
      to="/register"
      className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg transition"
    >
      Register
    </Link>
  </>
)}
      </div>
    </nav>
  );
}

export default Navbar;