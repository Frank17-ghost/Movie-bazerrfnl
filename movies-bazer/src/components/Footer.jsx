
function Footer() {
  return (
    <footer className="mt-20 border-t border-white/10 bg-[#050505]">
      <div className="mx-auto max-w-7xl px-5 py-12 md:px-12">

        <div className="flex flex-col justify-between gap-10 md:flex-row">

          {/* LOGO */}
          <div className="max-w-sm">
            <a
              href="#home"
              className="text-3xl font-black uppercase text-white"
            >
              Movies <span className="text-red-600">Bazer</span>
            </a>

            <p className="mt-4 text-sm leading-7 text-gray-500">
              Discover trending movies, explore popular films,
              and watch the latest movie trailers all in one place.
            </p>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h3 className="mb-5 font-bold text-white">
              Quick Links
            </h3>

            <div className="flex flex-col gap-3 text-sm text-gray-500">
              <a href="#home" className="hover:text-red-500">Home</a>
              <a href="#trending" className="hover:text-red-500">Trending</a>
              <a href="#popular" className="hover:text-red-500">Popular</a>
              <a href="#top-rated" className="hover:text-red-500">Top Rated</a>
              <a href="#upcoming" className="hover:text-red-500">Upcoming</a>
            </div>
          </div>

          {/* ABOUT */}
          <div>
            <h3 className="mb-5 font-bold text-white">About Us</h3>

            <p className="max-w-xs text-sm leading-7 text-gray-500">
              Movies Bazer is a movie discovery platform powered
              by The Movie Database (TMDB).
            </p>

            <a
              href="https://www.themoviedb.org/"
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-block text-sm font-semibold text-red-500 hover:text-red-400"
            >
              Visit TMDB →
            </a>
          </div>

        </div>

        {/* COPYRIGHT */}
        <div className="mt-12 flex flex-col justify-between gap-4 border-t border-white/10 pt-7 text-xs text-gray-600 sm:flex-row">
          <p>
            © {new Date().getFullYear()} Movies Bazer. All rights reserved.
          </p>

          <p>
            This product uses the TMDB API but is not endorsed or certified by TMDB.
          </p>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
