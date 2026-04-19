function Navbar({
  searchInput,
  setSearchInput,
  setSearch,
  setPage,
  debounceRef,
}) {
  function handleKeyDown(e) {
    if (e.key === "Enter") {
      const trimmed = searchInput.trim();
      if (!trimmed) return;

      // 🚫 Cancel debounce
      if (debounceRef.current) {
        clearTimeout(debounceRef.current);
      }

      // ✅ Run search immediately
      setSearch(trimmed);
      setPage(1);

      // ✅ Clear input
      setSearchInput("");
    }
  }

  return (
    <header className="mb-6 border border-white/50 bg-white/90 p-4 shadow-sm backdrop-blur sm:p-5">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-orange-500 text-lg font-bold text-white">
            B
          </div>

          <div>
            <h2 className="text-lg font-bold text-slate-900">BlogInsight</h2>
            <p className="text-sm text-slate-500">Searchable article viewer</p>
          </div>
        </div>

        <div className="w-full md:max-w-xl">
          <input
            type="text"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Search for React, pagination, APIs..."
            className="w-full rounded-full border border-slate-300 bg-white px-5 py-3 text-slate-900 outline-none transition focus:border-orange-400 focus:ring-4 focus:ring-orange-100"
          />
        </div>
      </div>
    </header>
  );
}

export default Navbar;