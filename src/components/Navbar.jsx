import { Link } from "react-router-dom";

export default function Navbar({ search, setSearch }) {
  return (
    <div className="bg-black/90 backdrop-blur-md sticky top-0 z-50 border-b border-gray-800">

      <div className="max-w-6xl mx-auto flex items-center justify-between p-4">

        <Link to="/" className="text-white font-bold text-xl">
          🎬 Netflix Clone
        </Link>

        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search movies..."
          className="bg-gray-900 text-white px-3 py-2 rounded w-40 sm:w-64 focus:outline-none focus:ring-2 focus:ring-red-500"
        />

      </div>

    </div>
  );
}