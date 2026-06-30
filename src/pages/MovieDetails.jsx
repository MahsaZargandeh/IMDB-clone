import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

const API_KEY = "7174e955691499f2cfdbf381c1829857";
const BASE_URL = "https://api.themoviedb.org/3";

export default function MovieDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    const fetchMovie = async () => {
      try {
        const res = await fetch(
          `${BASE_URL}/movie/${id}?api_key=${API_KEY}&append_to_response=videos`
        );
        const data = await res.json();
        setMovie(data);
      } catch (err) {
        console.log(err);
      }
    };

    fetchMovie();
  }, [id]);

  if (!movie) return <p className="text-white">Loading...</p>;

  const trailer = movie?.videos?.results?.find(
    (v) => v.type === "Trailer"
  );

  return (
    <div className="text-white p-4">
      <img
        src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
        alt=""
      />

      <h1>{movie.title}</h1>
      <p>{movie.overview}</p>

      {trailer && (
        <a
          href={`https://www.youtube.com/watch?v=${trailer.key}`}
          target="_blank"
        >
          Watch Trailer
        </a>
      )}
    </div>
  );
}