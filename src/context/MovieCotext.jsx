import { FaHeart } from "react-icons/fa";
import { useFavorites } from "../context/FavoritesContext";

export default function MovieCard({ movie }) {
  const { toggleFavorite, favorites } = useFavorites();

  const isFav = favorites.some((m) => m.id === movie.id);

  return (
    <button
      onClick={() => toggleFavorite(movie)}
      className="absolute top-2 right-2 text-red-500"
    >
      <FaHeart
        className={`transition duration-300 ${
          isFav ? "text-red-500 scale-110" : "text-white"
        }`}
      />
    </button>
  );
}
