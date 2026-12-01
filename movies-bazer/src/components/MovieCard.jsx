
import { IMAGE_URL } from "../services/tmdb";

function MovieCard({ movie, onPlay, onDetails }) {
  const year = movie.release_date
    ? movie.release_date.split("-")[0]
    : "N/A";

  return (
    <div className="group w-full overflow-hidden rounded-xl bg-[#151515] transition duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-red-600/10">

      {/* MOVIE POSTER */}
      <div className="relative aspect-2/3 overflow-hidden">
        <img
          src={
            movie.poster_path
              ? `${IMAGE_URL}${movie.poster_path}`
              : "https://placehold.co/500x750/111111/ffffff?text=No+Poster"
          }
          alt={movie.title}
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
        />

        {/* MOVIE ACTIONS */}
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-black/75 opacity-100 transition duration-300 md:opacity-0 md:group-hover:opacity-100">

          <button
            onClick={() => onPlay(movie)}
            className="rounded-lg bg-red-600 px-5 py-3 text-sm font-bold text-white transition hover:scale-105 hover:bg-red-700"
          >
            ▶ Watch Trailer
          </button>

          <button
            onClick={() => onDetails(movie)}
            className="rounded-lg border border-white/40 bg-white/10 px-5 py-3 text-sm font-bold text-white backdrop-blur-md transition hover:bg-white hover:text-black"
          >
            View Details
          </button>
        </div>

        {/* RATING */}
        <div className="absolute left-3 top-3 rounded-md bg-black/80 px-3 py-1 text-sm font-bold text-yellow-400">
          ★ {movie.vote_average?.toFixed(1) || "N/A"}
        </div>
      </div>

      {/* MOVIE INFORMATION */}
      <div className="p-4">
        <h3 className="truncate text-base font-bold text-white transition group-hover:text-red-500">
          {movie.title}
        </h3>

        <div className="mt-2 flex items-center justify-between text-sm text-gray-400">
          <span>{year}</span>
          <span>Movie</span>
        </div>
      </div>
    </div>
  );
}

export default MovieCard;
