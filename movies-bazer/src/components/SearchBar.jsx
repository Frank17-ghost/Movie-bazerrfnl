
import { useState } from "react";

function SearchBar({ onSearch }) {
  const [searchTerm, setSearchTerm] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    const query = searchTerm.trim();

    if (query) {
      onSearch(query);
    }
  }

  return (
    <section className="mx-auto max-w-7xl px-5 py-10 md:px-12">
      <form
        onSubmit={handleSubmit}
        className="flex w-full items-center gap-3 rounded-xl border border-white/10 bg-[#151515] p-2 transition focus-within:border-red-600"
      >
        <span className="pl-3 text-xl text-gray-400">⌕</span>

        <input
          type="search"
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
          placeholder="Search for movies..."
          className="min-w-0 flex-1 bg-transparent py-3 text-white outline-none placeholder:text-gray-500"
        />

        <button
          type="submit"
          disabled={!searchTerm.trim()}
          className="rounded-lg bg-red-600 px-6 py-3 font-bold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Search
        </button>
      </form>
    </section>
  );
}

export default SearchBar;
