
import { useState } from "react";

import Hero from "./components/Hero";
import MovieSection from "./components/MovieSection";
import SearchBar from "./components/SearchBar";
import SearchResults from "./components/SearchResults";
import TrailerModal from "./components/TrailerModal";
import MovieDetailsModal from "./components/MovieDetailsModal";
import Footer from "./components/Footer";

import useMovies from "./hooks/useMovies";

function App() {
  const {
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
  } = useMovies();

  const [selectedMovie, setSelectedMovie] = useState(null);
  const [detailsMovie, setDetailsMovie] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");

  function handleSearchSubmit(query) {
    setSearchQuery(query);
    handleSearch(query);
  }

  function handleClearSearch() {
    setSearchQuery("");
    clearSearch();
  }

  function handlePlay(movie) {
    setSelectedMovie(movie);
  }

  function handleShowDetails(movie) {
    setDetailsMovie(movie);
  }

  function handleCloseTrailer() {
    setSelectedMovie(null);
  }

  function handleCloseDetails() {
    setDetailsMovie(null);
  }

  return (
    <main className="min-h-screen overflow-hidden bg-[#080808] text-white">

      {/* HERO */}
      {!searchQuery && (
        <Hero
          movies={trending}
          onPlay={handlePlay}
        />
      )}

      {/* SEARCH BAR */}
      <SearchBar onSearch={handleSearchSubmit} />

      {/* SEARCH RESULTS */}
      {searchQuery && (
        <>
          <div className="mx-auto max-w-7xl px-5 md:px-12">
            <button
              onClick={handleClearSearch}
              className="rounded-lg border border-white/20 px-5 py-2 text-sm text-gray-300 transition hover:border-red-600 hover:text-red-500"
            >
              ← Back to Movies
            </button>
          </div>

          <SearchResults
            movies={searchResults}
            onPlay={handlePlay}
            onDetails={handleShowDetails}
            loading={searchLoading}
            query={searchQuery}
          />
        </>
      )}

      {/* MOVIE SECTIONS */}
      {!searchQuery && (
        <>
          {loading && (
            <p className="py-10 text-center text-gray-400">
              Loading your movies...
            </p>
          )}

          {error && (
            <p className="py-10 text-center text-red-500">
              {error}
            </p>
          )}

          {!loading && (
            <>
              <MovieSection
                id="trending"
                title="Trending Movies"
                movies={trending}
                onPlay={handlePlay}
                onDetails={handleShowDetails}
              />

              <MovieSection
                id="now-playing"
                title="Now Playing"
                movies={nowPlaying}
                onPlay={handlePlay}
                onDetails={handleShowDetails}
              />

              <MovieSection
                id="popular"
                title="Popular Movies"
                movies={popular}
                onPlay={handlePlay}
                onDetails={handleShowDetails}
              />

              <MovieSection
                id="top-rated"
                title="Top Rated Movies"
                movies={topRated}
                onPlay={handlePlay}
                onDetails={handleShowDetails}
              />

              <MovieSection
                id="upcoming"
                title="Upcoming Movies"
                movies={upcoming}
                onPlay={handlePlay}
                onDetails={handleShowDetails}
              />
            </>
          )}
        </>
      )}

      {/* FOOTER */}
      <Footer />

      {/* TRAILER PLAYER */}
      {selectedMovie && (
        <TrailerModal
          movie={selectedMovie}
          onClose={handleCloseTrailer}
        />
      )}

      {/* MOVIE DETAILS */}
      {detailsMovie && (
        <MovieDetailsModal
          movie={detailsMovie}
          onClose={handleCloseDetails}
        />
      )}

    </main>
  );
}

export default App;
