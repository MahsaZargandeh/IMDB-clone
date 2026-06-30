import { useState, useEffect } from "react";
import { searchMovies } from "../api/tmdb";
import MovieCard from "../components/MovieCard";

export default function Search() {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [minRating, setMinRating] = useState(0);

  const handleSearch = async () => {
    if (!query.trim()) return;

    const res = await searchMovies(query);
    setMovies(res.data.results);
  };

  useEffect(() => {
    const timer = setTimeout(async () => {
      if (query.trim()) {
        const res = await searchMovies(query);
        setMovies(res.data.results);
      } else {
        setMovies([]);
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [query]);

  const filteredMovies = movies.filter(
    (movie) => movie.vote_average >= minRating
  );

  return (
    <div className="p-4 text-white">
      <div className="flex gap-2 mb-4 flex-wrap">
        <input
          className="p-2 text-black rounded"
          placeholder="Search movie..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />

        <button
          onClick={handleSearch}
          className="bg-red-600 px-4 py-2 rounded"
        >
          Search
        </button>

        <select
          className="text-black p-2 rounded"
          onChange={(e) => setMinRating(Number(e.target.value))}
        >
          <option value="0">All Ratings</option>
          <option value="5">5+</option>
          <option value="7">7+</option>
          <option value="8">8+</option>
        </select>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {filteredMovies.map((movie) => (
          <MovieCard
            key={movie.id}
            movie={movie}
          />
        ))}
      </div>
    </div>
  );
}