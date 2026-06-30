
const API_KEY = "YOUR_API_KEY";

const BASE_URL = "7174e955691499f2cfdbf381c1829857";

export const getPopularMovies = async () => {
  const res = await fetch(
    `${BASE_URL}/movie/popular?api_key=${API_KEY}`
  );
  return res.json();
};