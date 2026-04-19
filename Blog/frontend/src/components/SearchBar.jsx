function SearchBar({ searchInput, setSearchInput }) {
  return (
    <section className="rounded-[1.75rem] bg-white p-4 shadow-sm ring-1 ring-slate-200 sm:p-5">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <label
            htmlFor="search"
            className="block text-sm font-semibold text-slate-800"
          >
            Search blog posts
          </label>
          <p className="mt-1 text-sm text-slate-500">
            Search by title, category, author, excerpt, or post content.
          </p>
        </div>

        <div className="w-full md:max-w-xl">
          <input
            id="search"
            type="text"
            value={searchInput}
            onChange={(event) => setSearchInput(event.target.value)}
            placeholder="Search for React, pagination, APIs..."
            className="w-full rounded-full border border-slate-300 bg-white px-5 py-3 text-slate-900 outline-none transition focus:border-orange-400 focus:ring-4 focus:ring-orange-100"
          />
        </div>
      </div>
    </section>
  );
}

export default SearchBar;