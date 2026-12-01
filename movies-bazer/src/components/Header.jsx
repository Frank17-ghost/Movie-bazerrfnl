
import { useState } from "react";

function Header() {
  const [mobileMenu, setMobileMenu] = useState(false);

  const navigation = [
    { name: "Home", href: "#home" },
    { name: "Trending", href: "#trending" },
    { name: "Popular", href: "#popular" },
    { name: "Top Rated", href: "#top-rated" },
    { name: "Upcoming", href: "#upcoming" },
  ];

  return (
    <header className="absolute left-0 top-0 z-30 w-full border-b border-white/10 bg-black/30 backdrop-blur-md">

      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 md:px-12">

        {/* LOGO */}
        <a
          href="#home"
          className="text-2xl font-black uppercase tracking-tight"
        >
          Movies <span className="text-red-600">Bazer</span>
        </a>

        {/* DESKTOP NAVIGATION */}
        <nav className="hidden items-center gap-7 md:flex">
          {navigation.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-semibold text-gray-300 transition hover:text-red-500"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* MOBILE MENU BUTTON */}
        <button
          onClick={() => setMobileMenu(!mobileMenu)}
          aria-label="Toggle navigation"
          aria-expanded={mobileMenu}
          className="rounded-lg border border-white/20 px-4 py-2 md:hidden"
        >
          {mobileMenu ? "✕" : "☰"}
        </button>

      </div>

      {/* MOBILE NAVIGATION */}
      {mobileMenu && (
        <nav className="flex flex-col gap-4 border-t border-white/10 bg-black p-6 md:hidden">
          {navigation.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenu(false)}
              className="text-sm font-semibold text-gray-300 transition hover:text-red-500"
            >
              {link.name}
            </a>
          ))}
        </nav>
      )}

    </header>
  );
}

export default Header;
