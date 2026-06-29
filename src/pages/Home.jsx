import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";

const API_KEY = "22c01bb51436c0dc7656cee642436276";
const BASE_URL = "https://api.themoviedb.org/3";

export default function Home() {
  const [movies, setMovies] = useState([]);
  const [search, setSearch] = useState("");
  const [favorites, setFavorites] = useState([]);

  // 🎬 load movies
  const fetchMovies = async () => {
    const res = await fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}`);
    const data = await res.json();
    setMovies(data.results || []);
  };

  // 🔍 search movies
  const searchMovies = async (query) => {
    const res = await fetch(`${BASE_URL}/search/movie?api_key=${API_KEY}&query=${query}`);
    const data = await res.json();
    setMovies(data.results || []);
  };

  // ⏱ debounce search
  useEffect(() => {
    const delay = setTimeout(() => {
      if (search.trim()) searchMovies(search);
      else fetchMovies();
    }, 500);

    return () => clearTimeout(delay);
  }, [search]);

  // ❤️ load favorites
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("fav")) || [];
    setFavorites(saved);
  }, []);

  // ❤️ toggle favorite
  const toggleFav = (movie) => {
    let updated;

    if (favorites.find((m) => m.id === movie.id)) {
      updated = favorites.filter((m) => m.id !== movie.id);
    } else {
      updated = [...favorites, movie];
    }

    setFavorites(updated);
    localStorage.setItem("fav", JSON.stringify(updated));
  };

  return (
    <div className="bg-black min-h-screen text-white">

      <Navbar search={search} setSearch={setSearch} />

      <div className="max-w-6xl mx-auto p-4 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">

        {movies.map((movie) => (
          <div key={movie.id} className="bg-gray-900 rounded overflow-hidden">

            <Link to={`/movie/${movie.id}`}>
              <img
                className="h-[240px] w-full object-cover hover:scale-105 transition duration-300"
                src={
                  movie.poster_path
                    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
                    : "https://via.placeholder.com/500"
                }
              />
            </Link>

            <div className="p-2">
              <h2 className="text-xs truncate">{movie.title}</h2>

              <p className="text-[10px] text-gray-400">
                ⭐ {movie.vote_average}
              </p>

              <button
                onClick={() => toggleFav(movie)}
                className="text-xs text-red-400 mt-1"
              >
                {favorites.find((m) => m.id === movie.id)
                  ? "❤️ Saved"
                  : "🤍 Favorite"}
              </button>
            </div>

          </div>
        ))}

      </div>
    </div>
  );
}