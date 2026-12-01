
import { useEffect, useState } from "react";
import { IMAGE_URL } from "../services/tmdb";
import Header from "./Header";

function Hero({ movies, onPlay }) {
  const [heroIndex, setHeroIndex] = useState(0);

  useEffect(() => {
    if (!movies || movies.length <= 1) return;

    const interval = setInterval(() => {
      setHeroIndex((previous) => (previous + 1) % movies.length);
    }, 7000);

    return () => clearInterval(interval);
  }, [movies]);

  if (!movies || movies.length === 0) {
    return (
      <section className="flex min-h-screen items-center justify-center bg-[#080808] text-white">
        Loading movies...
      </section>
    );
  }

  const movie = movies[heroIndex];

  const year = movie.release_date
    ? movie.release_date.split("-")[0]
    : "N/A";

  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden bg-[#080808] text-white"
    >
      <Header />

      {/* BACKGROUND LIGHTING */}
      <div className="pointer-events-none absolute -left-40 top-40 h-96 w-96 rounded-full bg-red-700/10 blur-[130px]" />

      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-red-700/10 blur-[130px]" />

      {/* MAIN SPLIT SCREEN */}
      <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col items-center justify-center gap-10 px-6 pb-16 pt-32 md:flex-row md:gap-16 md:px-12">

        {/* LEFT: MOVIE POSTER */}
        <div
          key={movie.id}
          className="relative w-full max-w-85 shrink-0 animate-[fadeIn_0.8s_ease-in-out] md:max-w-100"
        >
          <div className="absolute -inset-3 rounded-3xl bg-red-600/20 blur-2xl" />

          <img
            src={
              movie.poster_path
                ? `${IMAGE_URL}${movie.poster_path}`
                : "https://placehold.co/500x750/111111/ffffff?text=No+Poster"
            }
            alt={movie.title}
            className="relative aspect-2/3 w-full rounded-2xl object-cover shadow-2xl shadow-black/70"
          />

          <div className="absolute bottom-4 left-4 rounded-lg border border-white/20 bg-black/70 px-4 py-2 backdrop-blur-md">
            <span className="text-sm font-bold text-yellow-400">
              ★ {movie.vote_average?.toFixed(1) || "N/A"} / 10
            </span>
          </div>
        </div>

        {/* RIGHT: MOVIE INFORMATION */}
        <div
          key={`details-${movie.id}`}
          className="w-full max-w-2xl animate-[fadeIn_0.8s_ease-in-out]"
        >
          <div className="mb-6 flex items-center gap-3">
            <span className="h-1 w-10 rounded-full bg-red-600" />
            <span className="text-sm font-bold uppercase tracking-[4px] text-red-500">
              Featured Movie
            </span>
          </div>

          <h1 className="mb-6 text-4xl font-black leading-tight md:text-6xl lg:text-7xl">
            {movie.title}
          </h1>

          {/* MOVIE DETAILS */}
          <div className="mb-7 flex flex-wrap items-center gap-4 text-sm text-gray-300">
            <span>{year}</span>

            <span className="rounded border border-white/30 px-3 py-1">
              HD
            </span>

            <span className="text-yellow-400">
              ★ {movie.vote_average?.toFixed(1) || "N/A"}
            </span>

            <span>Movie</span>
          </div>

          {/* DESCRIPTION */}
          <p className="mb-9 max-w-xl text-base leading-8 text-gray-400 md:text-lg">
            {movie.overview || "Discover this movie and explore its story."}
          </p>

          {/* ACTION BUTTONS */}
          <div className="flex flex-wrap gap-4">
            <button
              onClick={() => onPlay(movie)}
              className="rounded-lg bg-red-600 px-8 py-4 font-bold transition duration-300 hover:scale-105 hover:bg-red-700"
            >
              ▶ Play Trailer
            </button>

            <a
              href={`https://www.themoviedb.org/movie/${movie.id}`}
              target="_blank"
              rel="noreferrer"
              className="rounded-lg border border-white/20 bg-white/5 px-8 py-4 font-bold transition duration-300 hover:bg-white hover:text-black"
            >
              More Information
            </a>
          </div>

          {/* SLIDER CONTROLS */}
          <div className="mt-12 flex items-center justify-between border-t border-white/10 pt-7">
            <div className="flex items-center gap-2">
              {movies.slice(0, 8).map((item, index) => (
                <button
                  key={item.id}
                  onClick={() => setHeroIndex(index)}
                  aria-label={`Show ${item.title}`}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    heroIndex === index
                      ? "w-10 bg-red-600"
                      : "w-3 bg-gray-600 hover:bg-white"
                  }`}
                />
              ))}
            </div>

            <div className="flex gap-3">
              <button
                onClick={() =>
                  setHeroIndex(
                    (heroIndex - 1 + movies.length) % movies.length
                  )
                }
                aria-label="Previous movie"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 transition hover:border-red-600 hover:bg-red-600"
              >
                ←
              </button>

              <button
                onClick={() =>
                  setHeroIndex((heroIndex + 1) % movies.length)
                }
                aria-label="Next movie"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 transition hover:border-red-600 hover:bg-red-600"
              >
                →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
