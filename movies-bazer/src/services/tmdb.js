
const API_KEY = "add30a353d69221a0b48915a8fac6a27";

const BASE_URL = "https://api.themoviedb.org/3";

export const IMAGE_URL = "https://image.tmdb.org/t/p/w500";

async function fetchTMDB(endpoint) {
  const response = await fetch(
    `${BASE_URL}${endpoint}${endpoint.includes("?") ? "&" : "?"}api_key=${API_KEY}`
  );

  if (!response.ok) {
    throw new Error(`TMDB API Error: ${response.status}`);
  }

  const data = await response.json();

  return data.results || data;
}

export async function getTrendingMovies() {
  return fetchTMDB("/trending/movie/week");
}

export async function getNowPlayingMovies() {
  return fetchTMDB("/movie/now_playing");
}

export async function getPopularMovies() {
  return fetchTMDB("/movie/popular");
}

export async function getTopRatedMovies() {
  return fetchTMDB("/movie/top_rated");
}

export async function getUpcomingMovies() {
  return fetchTMDB("/movie/upcoming");
}

export async function searchMovies(query) {
  const encodedQuery = encodeURIComponent(query);
  return fetchTMDB(`/search/movie?query=${encodedQuery}`);
}

export async function getMovieVideos(movieId) {
  return fetchTMDB(`/movie/${movieId}/videos`);
}

export async function getMovieDetails(movieId) {
  return fetchTMDB(
    `/movie/${movieId}?append_to_response=videos,credits`
  );
}
