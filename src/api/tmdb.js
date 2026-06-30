import axios from "axios";
export const getMovieVideos = (id) => tmdb.get(`/movie/${id}/videos`);
const API_KEY = "7174e955691499f2cfdbf381c1829857";

export const tmdb = axios.create({
  baseURL: "https://api.themoviedb.org/3",
  params: {
    api_key: API_KEY,
    language: "en-US",
  },
});

// Popular Movies
export const getPopularMovies = () => tmdb.get("/movie/popular");

// Search Movies
export const searchMovies = (query) =>
  tmdb.get("/search/movie", {
    params: { query },
  });

// Movie Details
export const getMovieDetails = (id) => tmdb.get(`/movie/${id}`);
