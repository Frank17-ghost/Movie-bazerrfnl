
import { useEffect, useState } from "react";

import {
  getTrendingMovies,
  getNowPlayingMovies,
  getPopularMovies,
  getTopRatedMovies,
  getUpcomingMovies,
  searchMovies,
} from "../services/tmdb";

function useMovies() {
  const [trending, setTrending] = useState([]);
  const [nowPlaying, setNowPlaying] = useState([]);
  const [popular, setPopular] = useState([]);
  const [topRated, setTopRated] = useState([]);
  const [upcoming, setUpcoming] = useState([]);

  const [searchResults, setSearchResults] = useState([]);

  const [loading, setLoading] = useState(true);
  const [searchLoading, setSearchLoading] = useState(false);
  const [error, setError] = useState("");

  // FETCH MOVIES WHEN THE WEBSITE LOADS
  useEffect(() => {
    async function fetchAllMovies() {
      try {
        setLoading(true);
        setError("");

        const [
          trendingData,
          nowPlayingData,
          popularData,
          topRatedData,
          upcomingData,
        ] = await Promise.all([
          getTrendingMovies(),
          getNowPlayingMovies(),
          getPopularMovies(),
          getTopRatedMovies(),
          getUpcomingMovies(),
        ]);

        setTrending(trendingData);
        setNowPlaying(nowPlayingData);
        setPopular(popularData);
        setTopRated(topRatedData);
        setUpcoming(upcomingData);
      } catch (err) {
        const errorMessage =
          err instanceof Error
            ? err.message
            : typeof err === "string"
              ? err
              : "Unknown error";

        console.error("Movie loading error:", errorMessage);
        setError("Unable to load movies. Please try again.");
      } finally {
        setLoading(false);
      }
    }

    fetchAllMovies();
  }, []);

  // SEARCH MOVIES
  async function handleSearch(query) {
    try {
      setSearchLoading(true);
      setError("");

      const results = await searchMovies(query);

      setSearchResults(results);
    } catch (err) {
      const errorMessage =
        err instanceof Error
          ? err.message
          : typeof err === "string"
            ? err
            : "Unknown error";

      console.error("Search error:", errorMessage);
      setSearchResults([]);
      setError("Unable to search movies. Please try again.");
    } finally {
      setSearchLoading(false);
    }
  }

  // CLEAR SEARCH RESULTS
  function clearSearch() {
    setSearchResults([]);
    setError("");
  }

  return {
    trending,
    nowPlaying,
    popular,
    topRated,
    upcoming,
    searchResults,
    loading,
    searchLoading,
    error,
    handleSearch,
    clearSearch,
  };
}

export default useMovies;
