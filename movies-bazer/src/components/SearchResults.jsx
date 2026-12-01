
import MovieCard from "./MovieCard";

function SearchResults({ movies, onPlay, onDetails, loading, query }) {
  if (!query) return null;

  return (
    <section className="mx-auto max-w-7xl px-5 py-10 md:px-12">

      {/* SEARCH HEADING */}
      <div className="mb-8">
        <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-red-500">
          Search Results
        </p>

        <h2 className="text-2xl font-black text-white md:text-3xl">
          Results for "{query}"
        </h2>
      </div>

      {/* LOADING */}
      {loading && (
        <p className="py-10 text-center text-gray-400">
          Searching for movies...
        </p>
      )}

      {/* MOVIES */}
      {!loading && movies.length > 0 && (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
          {movies.map((movie) => (
            <MovieCard
              key={movie.id}
              movie={movie}
              onPlay={onPlay}
              onDetails={onDetails}
            />
          ))}
        </div>
      )}

      {/* NO RESULTS */}
      {!loading && movies.length === 0 && (
        <div className="rounded-xl border border-white/10 bg-[#151515] py-16 text-center">
          <p className="mb-3 text-4xl">🎬</p>

          <h3 className="text-xl font-bold text-white">
            No movies found
          </h3>

          <p className="mt-2 text-gray-400">
            Try searching with another movie title.
          </p>
        </div>
      )}
    </section>
  );
}

export default SearchResults;
