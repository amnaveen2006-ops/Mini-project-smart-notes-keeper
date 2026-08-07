import {
  Link,
  useNavigate
} from "react-router-dom";

function Navbar() {

  const navigate = useNavigate();

  const logout = () => {

    localStorage.removeItem("token");

    navigate("/login");
  };

  return (

    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md shadow-md border-b border-gray-200">

      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">

        <div>

          <h1 className="text-3xl font-black text-blue-600">
            Notes Keeper
          </h1>

          <p className="text-sm text-gray-500">
            Smart AI Notes
          </p>

        </div>

        <div className="flex items-center gap-3 flex-wrap">

          <Link
            to="/"
            className="px-4 py-2 rounded-xl hover:bg-blue-100 font-semibold"
          >
            Home
          </Link>

          <Link
            to="/archive"
            className="px-4 py-2 rounded-xl hover:bg-yellow-100 font-semibold"
          >
            Archive
          </Link>

          <Link
            to="/profile"
            className="px-4 py-2 rounded-xl hover:bg-green-100 font-semibold"
          >
            Profile
          </Link>

          <button
            onClick={logout}
            className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-xl font-semibold shadow-md"
          >
            Logout
          </button>

        </div>

      </div>

    </nav>

  )
}

export default Navbar


