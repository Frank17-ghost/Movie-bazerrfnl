
import { useEffect, useState } from "react";
import { getMovieVideos } from "../services/tmdb";

function TrailerModal({ movie, onClose }) {
  const [trailerKey, setTrailerKey] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!movie) return;

    let cancelled = false;

    async function fetchTrailer() {
      setLoading(true);
      setError("");
      setTrailerKey("");

      try {
        const videos = await getMovieVideos(movie.id);

        const trailer =
          videos.find(
            (video) =>
              video.site === "YouTube" &&
              video.type === "Trailer" &&
              video.official
          ) ||
          videos.find(
            (video) =>
              video.site === "YouTube" &&
              video.type === "Trailer"
          ) ||
          videos.find(
            (video) =>
              video.site === "YouTube" &&
              video.type === "Teaser"
          );

        if (!cancelled) {
          if (trailer) {
            setTrailerKey(trailer.key);
          } else {
            setError("No trailer is available for this movie.");
          }
        }
      } catch {
        if (!cancelled) {
          setError("Unable to load the trailer. Please try again.");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    fetchTrailer();

    return () => {
      cancelled = true;
    };
  }, [movie]);

  useEffect(() => {
    function handleEscape(event) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, [onClose]);

  if (!movie) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl overflow-hidden rounded-2xl border border-white/10 bg-[#111]"
        onClick={(event) => event.stopPropagation()}
      >
        {/* HEADER */}
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
          <h2 className="truncate pr-4 text-lg font-bold text-white">
            {movie.title} - Trailer
          </h2>

          <button
            onClick={onClose}
            aria-label="Close trailer"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/10 text-xl text-white transition hover:bg-red-600"
          >
            ✕
          </button>
        </div>

        {/* VIDEO PLAYER */}
        <div className="relative aspect-video w-full bg-black">
          {loading && (
            <div className="absolute inset-0 flex items-center justify-center text-gray-400">
              Loading trailer...
            </div>
          )}

          {!loading && trailerKey && (
            <iframe
              src={`https://www.youtube.com/embed/${trailerKey}?autoplay=1&rel=0`}
              title={`${movie.title} trailer`}
              className="absolute inset-0 h-full w-full"
              allow="autoplay; encrypted-media; picture-in-picture"
              allowFullScreen
            />
          )}

          {!loading && error && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 px-5 text-center">
              <p className="text-4xl">🎬</p>
              <p className="text-gray-300">{error}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default TrailerModal;
