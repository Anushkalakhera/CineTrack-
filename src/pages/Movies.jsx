import { useState, useEffect } from 'react'
import { getPopularMovies } from '../services/apiService'

/* ── Skeleton card ───────────────────────────────────────────── */
function SkeletonCard() {
  return (
    <div className="rounded-2xl overflow-hidden bg-gray-800 animate-pulse">
      <div className="w-full h-72 bg-gray-700" />
      <div className="p-4 space-y-2">
        <div className="h-4 bg-gray-700 rounded w-3/4" />
        <div className="h-3 bg-gray-700 rounded w-1/3" />
      </div>
    </div>
  )
}

/* ── Movie card ──────────────────────────────────────────────── */
function MovieCard({ movie }) {
  const year = movie.release_date?.split("-")[0] ?? "N/A"
  const rating = movie.vote_average?.toFixed(1) ?? "?"

  return (
    <div className="group relative rounded-2xl overflow-hidden bg-gray-900 shadow-lg cursor-pointer">
      <img
        src={`https://image.tmdb.org/t/p/w400/${movie.poster_path}`}
        alt={movie.title}
        className="w-full h-72 object-cover transition-transform duration-500 group-hover:scale-105"
      />

      {/* Permanent bottom gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-black/90 to-transparent" />

      {/* Hover overlay */}
      <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-center items-center gap-3 p-4">
        <span className="text-yellow-400 text-3xl font-bold tracking-tight">
          ⭐ {rating}
        </span>
        <span className="text-gray-300 text-sm tracking-widest uppercase">
          {year}
        </span>
        <p className="text-gray-400 text-xs text-center line-clamp-3 mt-1">
          {movie.overview}
        </p>
      </div>

      {/* Title always visible */}
      <div className="absolute bottom-0 left-0 right-0 p-3">
        <h3 className="text-white font-semibold text-sm leading-tight line-clamp-2 drop-shadow">
          {movie.title}
        </h3>
      </div>
    </div>
  )
}

/* ── Movies page ─────────────────────────────────────────────── */
function Movies() {
  const [movies, setMovies] = useState([])
  const [search, setSearch] = useState("")
  const [minRating, setMinRating] = useState(0)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)

  const fetchMovies = async (p = 1) => {
    try {
      setLoading(true)
      const data = await getPopularMovies(p)
      setMovies(data.results || [])
      setTotalPages(data.total_pages ?? 1)
    } catch (err) {
      console.error(err)
      setError("Failed to load movies. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchMovies(page)
  }, [page])

  const filteredMovies = movies.filter((movie) => {
    const matchSearch = movie.title.toLowerCase().includes(search.toLowerCase())
    const matchRating = movie.vote_average >= Number(minRating)
    return matchSearch && matchRating
  })

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-950">
        <p className="text-red-400 text-lg">{error}</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-950 text-white">

      {/* ── Header ── */}
      <div className="relative overflow-hidden bg-gradient-to-br from-gray-900 via-gray-950 to-black px-8 py-12 text-center">
        {/* Decorative glow */}
        <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

        <p className="text-cyan-500 uppercase tracking-[0.3em] text-xs font-semibold mb-3">
          Full Library
        </p>
        <h1 className="text-5xl font-extrabold tracking-tight mb-4 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
          Popular Movies
        </h1>
        <p className="text-gray-400 max-w-md mx-auto text-sm leading-relaxed mb-8">
          Browse the most popular titles right now. Filter by rating or search by name.
        </p>

        {/* ── Filters ── */}
        <div className="max-w-2xl mx-auto flex flex-col sm:flex-row gap-3">
          {/* Search */}
          <div className="relative flex-1">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-base">🔍</span>
            <input
              type="text"
              placeholder="Search movies..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-gray-800/80 border border-gray-700 text-white placeholder-gray-500 rounded-full py-3 pl-11 pr-5 text-sm focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all duration-200"
            />
          </div>

          {/* Rating filter */}
          <select
            value={minRating}
            onChange={(e) => setMinRating(e.target.value)}
            className="sm:w-44 bg-gray-800/80 border border-gray-700 text-gray-300 rounded-full py-3 px-5 text-sm focus:outline-none focus:border-yellow-500 focus:ring-1 focus:ring-yellow-500 transition-all duration-200 appearance-none cursor-pointer"
          >
            <option value="0">All ratings</option>
            <option value="5">⭐ 5+</option>
            <option value="6">⭐ 6+</option>
            <option value="7">⭐ 7+</option>
            <option value="8">⭐ 8+</option>
          </select>
        </div>
      </div>

      {/* ── Grid section ── */}
      <div className="px-6 py-10 max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold tracking-tight">
            {search || Number(minRating) > 0 ? "Filtered Results" : "All Popular Movies"}
          </h2>
          {!loading && (
            <span className="text-gray-500 text-xs">
              {filteredMovies.length} title{filteredMovies.length !== 1 ? "s" : ""}
            </span>
          )}
        </div>

        {/* Skeleton or grid */}
        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {Array.from({ length: 8 }).map((_, i) => <SkeletonCard key={i} />)}
          </div>
        ) : filteredMovies.length === 0 ? (
          <p className="text-center text-gray-500 mt-16 text-lg">
            No movies match "{search}"
          </p>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {filteredMovies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        )}
      </div>

      {/* ── Pagination ── */}
      <div className="flex justify-center items-center gap-6 pb-12">
        <button
          onClick={() => page > 1 && setPage(page - 1)}
          disabled={page === 1}
          className={`px-6 py-2.5 rounded-full font-semibold text-sm transition-all duration-200 ${
            page === 1
              ? "bg-gray-800 text-gray-600 cursor-not-allowed"
              : "bg-cyan-600 hover:bg-cyan-500 text-white shadow-lg shadow-cyan-500/20"
          }`}
        >
          ← Previous
        </button>

        <span className="text-gray-400 text-sm font-medium">
          Page <span className="text-white font-bold">{page}</span> of{" "}
          <span className="text-white font-bold">{totalPages}</span>
        </span>

        <button
          onClick={() => page < totalPages && setPage(page + 1)}
          disabled={page === totalPages}
          className={`px-6 py-2.5 rounded-full font-semibold text-sm transition-all duration-200 ${
            page === totalPages
              ? "bg-gray-800 text-gray-600 cursor-not-allowed"
              : "bg-cyan-600 hover:bg-cyan-500 text-white shadow-lg shadow-cyan-500/20"
          }`}
        >
          Next →
        </button>
      </div>
    </div>
  )
}

export default Movies