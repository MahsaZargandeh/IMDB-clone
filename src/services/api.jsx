const API_KEY = "YOUR_API_KEY";

const BASE_URL = "22c01bb51436c0dc7656cee642436276";

export const getPopularMovies = async () => {
  const res = await fetch(
    `${BASE_URL}/movie/popular?api_key=${API_KEY}`
  );
  return res.json();
};