import { Link } from "react-router-dom";

export default function Header({ search, setSearch }) {
  return (
    <header className="bg-black/90 backdrop-blur-md border-b border-gray-800 sticky top-0 z-50">

      <div className="max-w-6xl mx-auto flex items-center justify-between p-4">

        {/* Logo */}
        <Link to="/" className="text-white font-bold text-xl">
          🎬 MovieApp
        </Link>

        {/* Search */}
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search movies..."
          className="bg-gray-900 text-white px-3 py-2 rounded w-40 sm:w-64 focus:ring-2 focus:ring-red-500 outline-none"
        />

      </div>

    </header>
  );
}