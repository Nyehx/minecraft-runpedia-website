function SearchBar({
  searchTerm,
  setSearchTerm,
  difficultyFilter,
  setDifficultyFilter,
  tagFilter,
  setTagFilter,
}) {
  return (
    <div className="grid gap-3 rounded-2xl border border-slate-800 bg-slate-900 p-4 shadow-lg shadow-black/20 md:grid-cols-3">
      <input
        type="text"
        placeholder="Search by title..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-slate-100 outline-none transition placeholder:text-slate-500 focus:border-indigo-500"
      />

      <input
        type="text"
        placeholder="Filter by tag (e.g. bastion)"
        value={tagFilter}
        onChange={(e) => setTagFilter(e.target.value)}
        className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-slate-100 outline-none transition placeholder:text-slate-500 focus:border-indigo-500"
      />

      <select
        value={difficultyFilter}
        onChange={(e) => setDifficultyFilter(e.target.value)}
        className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-indigo-500"
      >
        <option value="">All difficulties</option>
        <option value="beginner">Beginner</option>
        <option value="intermediate">Intermediate</option>
        <option value="advanced">Advanced</option>
      </select>
    </div>
  )
}

export default SearchBar