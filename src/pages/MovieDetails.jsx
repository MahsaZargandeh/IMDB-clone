import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

const API_KEY = "YOUR_API_KEY";
const BASE_URL = "https://api.themoviedb.org/3";

export default function MovieDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    const fetchMovie = async () => {
      const res = await fetch(`${BASE_URL}/movie/${id}?api_key=${API_KEY}`);
      const data = await res.json();
      setMovie(data);
    };

    fetchMovie();
  }, [id]);

  if (!movie) {
    return (
      <div className="bg-black text-white min-h-screen flex items-center justify-center">
        Loading...
      </div>
    );
  }

  return (
    <div className="bg-black text-white min-h-screen">

      <div className="p-4">
        <Link to="/" className="text-gray-400">← Back</Link>
      </div>

      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8 p-4">

        <img
          className="rounded-lg"
          src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
        />

        <div className="space-y-4">

          <h1 className="text-3xl font-bold">{movie.title}</h1>

          <p className="text-yellow-400">
            ⭐ {movie.vote_average}
          </p>

          <p className="text-gray-300">{movie.overview}</p>

          <p className="text-gray-500">
            📅 {movie.release_date}
          </p>

        </div>

      </div>

    </div>
  );
}