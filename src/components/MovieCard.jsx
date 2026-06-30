import { Link } from "react-router-dom";
import { motion } from "framer-motion";
<motion.div
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
></motion.div>
function MovieCard({ movie }) {
  return (
    <Link to={`/movie/${movie.id}`}>
      <div className="bg-gray-900 rounded-xl overflow-hidden hover:scale-105 duration-300">
        <img
          src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
          alt={movie.title}
        />

        <div className="p-4">
          <h2>{movie.title}</h2>
        </div>
      </div>
    </Link>
  );
}

export default MovieCard;