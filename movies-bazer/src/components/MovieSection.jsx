
import MovieCard from "./MovieCard";

function MovieSection({ title, movies, onPlay, onDetails, id }) {
  if (!movies || movies.length === 0) {
    return null;
  }

  return (
    <section
      id={id}
      className="mx-auto max-w-7xl px-5 py-10 md:px-12"
    >
      {/* SECTION HEADER */}
      <div className="mb-7 flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-black text-white md:text-3xl">
            {title}
          </h2>

          <div className="mt-2 h-1 w-14 rounded-full bg-red-600" />
        </div>

        <span className="text-sm text-gray-500">
          {movies.length} Movies
        </span>
      </div>

      {/* MOVIE GRID */}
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
    </section>
  );
}

export default MovieSection;
