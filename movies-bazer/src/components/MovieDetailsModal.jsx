
import { useEffect, useState } from "react";
import {
  getMovieDetails,
  IMAGE_URL,
} from "../services/tmdb";

function MovieDetailsModal({ movie, onClose }) {
  const [details, setDetails] = useState(null);
  const [trailerKey, setTrailerKey] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!movie) return;

    let cancelled = false;

    async function loadDetails() {
      try {
        setLoading(true);
        setError("");

        const data = await getMovieDetails(movie.id);

        if (!cancelled) {
          setDetails(data);

          const trailer =
            data.videos?.results?.find(
              (video) =>
                video.site === "YouTube" &&
                video.type === "Trailer" &&
                video.official
            ) ||
            data.videos?.results?.find(
              (video) =>
                video.site === "YouTube" &&
                video.type === "Trailer"
            ) ||
            data.videos?.results?.find(
              (video) =>
                video.site === "YouTube" &&
                video.type === "Teaser"
            );

          setTrailerKey(trailer?.key || "");
        }
      } catch (err) {
        if (!cancelled) {
          setError("Unable to load movie information.");
          console.error(err);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadDetails();

    return () => {
      cancelled = true;
    };
  }, [movie]);

  useEffect(() => {
    function handleEscape(event) {
      if (event.key === "Escape") onClose();
    }

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, [onClose]);

  if (!movie) return null;

  const formatMoney = (amount) => {
    if (!amount) return "Not available";

    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const director = details?.credits?.crew?.find(
    (person) => person.job === "Director"
  );

  const cast = details?.credits?.cast?.slice(0, 8) || [];

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-black/95 p-3 backdrop-blur-md md:p-8"
      onClick={onClose}
    >
      <div
        className="relative mx-auto my-5 max-w-5xl overflow-hidden rounded-2xl border border-white/10 bg-[#111]"
        onClick={(event) => event.stopPropagation()}
      >
        {/* CLOSE BUTTON */}
        <button
          onClick={onClose}
          className="absolute right-5 top-5 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-black/80 text-xl text-white hover:bg-red-600"
          aria-label="Close movie details"
        >
          ✕
        </button>

        {loading && (
          <div className="flex min-h-96 items-center justify-center text-gray-400">
            Loading movie information...
          </div>
        )}

        {error && (
          <p className="p-10 text-center text-red-400">{error}</p>
        )}

        {details && (
          <>
            {/* MOVIE BACKDROP */}
            <div
              className="relative min-h-75 bg-cover bg-center md:min-h-107.5"
              style={{
                backgroundImage: details.backdrop_path
                  ? `url(${IMAGE_URL}${details.backdrop_path})`
                  : "none",
              }}
            >
              <div className="absolute inset-0 bg-linear-to-t from-[#111] via-black/40 to-black/20" />

              <div className="absolute bottom-0 left-0 max-w-3xl p-6 md:p-10">
                <p className="mb-3 font-bold uppercase tracking-widest text-red-500">
                  Movie Details
                </p>

                <h2 className="text-3xl font-black md:text-5xl">
                  {details.title}
                </h2>

                <p className="mt-4 flex flex-wrap gap-3 text-sm text-gray-300">
                  <span>
                    {details.release_date || "Release date unavailable"}
                  </span>

                  <span>•</span>

                  <span>
                    {details.runtime
                      ? `${details.runtime} minutes`
                      : "Runtime unavailable"}
                  </span>

                  <span>•</span>

                  <span className="text-yellow-400">
                    ★ {details.vote_average?.toFixed(1) || "N/A"} / 10
                  </span>
                </p>
              </div>
            </div>

            {/* MOVIE INFORMATION */}
            <div className="grid gap-8 p-6 md:grid-cols-[220px_1fr] md:p-10">

              {/* POSTER */}
              <div>
                <img
                  src={
                    details.poster_path
                      ? `${IMAGE_URL}${details.poster_path}`
                      : "https://placehold.co/500x750/111111/ffffff?text=No+Poster"
                  }
                  alt={details.title}
                  className="w-full rounded-xl shadow-xl"
                />
              </div>

              {/* DETAILS */}
              <div>
                <h3 className="mb-4 text-xl font-bold">
                  Overview
                </h3>

                <p className="leading-8 text-gray-400">
                  {details.overview || "No description available."}
                </p>

                {/* GENRES */}
                <div className="mt-6">
                  <h3 className="mb-3 font-bold">Genres</h3>

                  <div className="flex flex-wrap gap-2">
                    {details.genres?.map((genre) => (
                      <span
                        key={genre.id}
                        className="rounded-full border border-red-600/40 bg-red-600/10 px-4 py-2 text-sm text-red-400"
                      >
                        {genre.name}
                      </span>
                    ))}
                  </div>
                </div>

                {/* ADDITIONAL INFORMATION */}
                <div className="mt-8 grid grid-cols-2 gap-5 text-sm sm:grid-cols-3">

                  <div>
                    <p className="text-gray-500">Release Date</p>
                    <p className="mt-1 font-semibold">
                      {details.release_date || "N/A"}
                    </p>
                  </div>

                  <div>
                    <p className="text-gray-500">Runtime</p>
                    <p className="mt-1 font-semibold">
                      {details.runtime
                        ? `${details.runtime} min`
                        : "N/A"}
                    </p>
                  </div>

                  <div>
                    <p className="text-gray-500">Status</p>
                    <p className="mt-1 font-semibold">
                      {details.status || "N/A"}
                    </p>
                  </div>

                  <div>
                    <p className="text-gray-500">Director</p>
                    <p className="mt-1 font-semibold">
                      {director?.name || "N/A"}
                    </p>
                  </div>

                  <div>
                    <p className="text-gray-500">Budget</p>
                    <p className="mt-1 font-semibold">
                      {formatMoney(details.budget)}
                    </p>
                  </div>

                  <div>
                    <p className="text-gray-500">Revenue</p>
                    <p className="mt-1 font-semibold">
                      {formatMoney(details.revenue)}
                    </p>
                  </div>
                </div>

                {/* TRAILER */}
                <div className="mt-10">
                  <h3 className="mb-4 text-xl font-bold">
                    Official Trailer
                  </h3>

                  {trailerKey ? (
                    <div className="aspect-video overflow-hidden rounded-xl bg-black">
                      <iframe
                        src={`https://www.youtube.com/embed/${trailerKey}?rel=0`}
                        title={`${details.title} trailer`}
                        className="h-full w-full"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        referrerPolicy="strict-origin-when-cross-origin"
                        allowFullScreen
                      />
                    </div>
                  ) : (
                    <p className="text-gray-500">
                      No YouTube trailer is available for this movie.
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* CAST */}
            <div className="border-t border-white/10 p-6 md:p-10">
              <h3 className="mb-6 text-xl font-bold">
                Cast and Actors
              </h3>

              {cast.length > 0 ? (
                <div className="grid grid-cols-2 gap-5 sm:grid-cols-4">
                  {cast.map((person) => (
                    <div key={person.id}>
                      <img
                        src={
                          person.profile_path
                            ? `${IMAGE_URL}${person.profile_path}`
                            : "https://placehold.co/300x450/222222/ffffff?text=No+Photo"
                        }
                        alt={person.name}
                        loading="lazy"
                        className="aspect-2/3 w-full rounded-lg object-cover"
                      />

                      <p className="mt-2 font-semibold text-white">
                        {person.name}
                      </p>

                      <p className="text-sm text-gray-500">
                        {person.character || "Actor"}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500">
                  Cast information unavailable.
                </p>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default MovieDetailsModal;
