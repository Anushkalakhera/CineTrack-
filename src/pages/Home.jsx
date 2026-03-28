import { useState, useEffect } from "react"
import { getTrendingMovies } from "../services/apiService"
import { Link } from "react-router-dom"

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
    <div className="group relative rounded-2xl overflow-hidden bg-gray-900 shadow-lg cursor-pointer ">
      {/* Poster */}
      <img
        src={`https://image.tmdb.org/t/p/w400/${movie.poster_path}`}
        alt={movie.title}
        className="w-full h-72 object-cover transition-transform duration-500 group-hover:scale-105"
      />

      {/* Gradient base always visible at bottom */}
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

/* ── Home ────────────────────────────────────────────────────── */
function Home() {
  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [query, setQuery] = useState("")

  useEffect(() => {
    getTrendingMovies()
      .then((data) => setMovies(data.slice(0, 8)))
      .catch((err) => {
        console.error(err)
        setError("Failed to load movies. Please try again.")
      })
      .finally(() => setLoading(false))
  }, [])

  const filtered = movies.filter((m) =>
    m.title.toLowerCase().includes(query.toLowerCase())
  )

  return (
    <div className="min-h-screen bg-gray-950 text-white">

      {/* ── Hero ── */}
      <div className="relative overflow-hidden bg-gradient-to-br from-gray-900 via-gray-950 to-black px-8 py-16 text-center">
        {/* Decorative glow */}
        <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

        <p className="text-cyan-500 uppercase tracking-[0.3em] text-xs font-semibold mb-3">
          Now Trending
        </p>
        <h1 className="text-5xl font-extrabold tracking-tight mb-4 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
          Movie Explorer
        </h1>
        <p className="text-gray-400 max-w-md mx-auto mb-8 text-sm leading-relaxed">
          Discover what the world is watching. Curated trending picks, updated daily.
        </p>

        {/* Search bar */}
        <div className="relative max-w-md mx-auto">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-lg">🔍</span>
          <input
            type="text"
            placeholder="Search trending movies..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-gray-800/80 border border-gray-700 text-white placeholder-gray-500 rounded-full py-3 pl-11 pr-5 text-sm focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all duration-200"
          />
        </div>

        <div className="mt-8">
          <Link
            to="/movies"
            className="inline-block bg-cyan-500 hover:bg-cyan-400 text-gray-950 font-semibold text-sm px-6 py-2.5 rounded-full transition-colors duration-200 shadow-lg shadow-cyan-500/20"
          >
            Browse All Movies →
          </Link>
        </div>
      </div>

      {/* ── Grid section ── */}
      <div className="px-6 py-10 max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-white tracking-tight">
            Trending This Week
          </h2>
          {!loading && (
            <span className="text-gray-500 text-xs">
              {filtered.length} title{filtered.length !== 1 ? "s" : ""}
            </span>
          )}
        </div>

        {error && (
          <p className="text-red-400 text-sm text-center py-10">{error}</p>
        )}

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {loading
            ? Array.from({ length: 8 }).map((_, i) => <SkeletonCard key={i} />)
            : filtered.length > 0
            ? filtered.map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
              ))
            : (
              <p className="col-span-full text-center text-gray-500 py-10">
                No movies match "{query}"
              </p>
            )
          }
        </div>
      </div>
    </div>
  )
}

export default Home