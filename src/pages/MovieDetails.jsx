import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { getSingleMovies } from '../services/apiService'
import { addToFav, removeFromFav, isFav } from '../components/Fav'
import { toast } from 'react-toastify'

/* ── Skeleton ────────────────────────────────────────────────── */
function SkeletonDetail() {
  return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center">
      <div className="max-w-5xl w-full mx-auto mt-10 px-6">
        <div className="rounded-2xl overflow-hidden bg-gray-800 animate-pulse md:flex">
          <div className="md:w-1/3 h-96 bg-gray-700" />
          <div className="md:w-2/3 p-8 space-y-5">
            <div className="h-8 bg-gray-700 rounded w-2/3" />
            <div className="h-4 bg-gray-700 rounded w-full" />
            <div className="h-4 bg-gray-700 rounded w-5/6" />
            <div className="h-4 bg-gray-700 rounded w-4/6" />
            <div className="h-4 bg-gray-700 rounded w-1/3 mt-4" />
            <div className="h-4 bg-gray-700 rounded w-1/4" />
            <div className="h-10 bg-gray-700 rounded-full w-48 mt-6" />
          </div>
        </div>
      </div>
    </div>
  )
}

/* ── MovieDetails ─────────────────────────────────────────────── */
function MovieDetails() {
  const { id } = useParams()
  const [movie, setMovie] = useState(null)
  const [fav, setFav] = useState(false)        // ✅ false not isFav(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    getSingleMovies(id)
      .then((data) => {
        setMovie(data)
        setFav(isFav(data.id))                 // ✅ runs after data arrives
      })
      .catch((err) => {
        console.error(err)
        setError("Could not load movie details.")
      })
  }, [id])                                     // ✅ id in dependency array

  const toggleFav = () => {
    if (fav) {
      removeFromFav(movie.id)
      toast.info(`${movie.title} removed from favourites`)
    } else {
      addToFav(movie)
      toast.success(`${movie.title} added to favourites!`)
    }
    setFav(!fav)
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center">
        <p className="text-red-400 text-lg">{error}</p>
      </div>
    )
  }

  if (!movie) return <SkeletonDetail />

  const year = movie.release_date?.split("-")[0] ?? "N/A"
  const rating = movie.vote_average?.toFixed(1) ?? "?"
  const runtime = movie.runtime
    ? `${Math.floor(movie.runtime / 60)}h ${movie.runtime % 60}m`
    : null

  return (
    <div className="min-h-screen bg-gray-950 text-white">

      {/* ── Backdrop glow header ── */}
      <div className="relative overflow-hidden bg-gradient-to-br from-gray-900 via-gray-950 to-black px-8 py-10 text-center">
        <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
        <p className="text-cyan-500 uppercase tracking-[0.3em] text-xs font-semibold mb-2">
          Movie Details
        </p>
        <h1 className="text-4xl font-extrabold tracking-tight bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
          {movie.title}
        </h1>
      </div>

      {/* ── Detail card ── */}
      <div className="max-w-5xl mx-auto px-6 py-10">
        <div className="rounded-2xl overflow-hidden bg-gray-900 shadow-2xl shadow-black/60 md:flex">

          {/* Poster */}
          <div className="md:w-1/3 relative flex-shrink-0">
            <img
              src={`https://image.tmdb.org/t/p/w400/${movie.poster_path}`}
              alt={movie.title}
              className="w-full h-full object-cover"
            />
            {/* Rating badge over poster */}
            <div className="absolute top-3 left-3 bg-black/70 backdrop-blur-sm px-3 py-1 rounded-full text-yellow-400 text-sm font-bold">
              ⭐ {rating}
            </div>
          </div>

          {/* Info */}
          <div className="md:w-2/3 p-8 flex flex-col justify-between gap-6">

            {/* Meta row */}
            <div className="flex flex-wrap gap-3">
              <span className="bg-gray-800 border border-gray-700 text-gray-300 text-xs px-3 py-1 rounded-full">
                📅 {movie.release_date}
              </span>
              {runtime && (
                <span className="bg-gray-800 border border-gray-700 text-gray-300 text-xs px-3 py-1 rounded-full">
                  🕐 {runtime}
                </span>
              )}
              {movie.genres?.map((g) => (
                <span
                  key={g.id}
                  className="bg-cyan-900/40 border border-cyan-700/40 text-cyan-400 text-xs px-3 py-1 rounded-full"
                >
                  {g.name}
                </span>
              ))}
            </div>

            {/* Overview */}
            <div>
              <h2 className="text-xs uppercase tracking-widest text-gray-500 mb-2 font-semibold">
                Overview
              </h2>
              <p className="text-gray-300 text-sm leading-relaxed">
                {movie.overview}
              </p>
            </div>

            {/* Stats row */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              <div className="bg-gray-800/60 rounded-xl p-4 text-center">
                <p className="text-gray-500 text-xs uppercase tracking-wider mb-1">Rating</p>
                <p className="text-yellow-400 text-xl font-bold">{rating}</p>
              </div>
              <div className="bg-gray-800/60 rounded-xl p-4 text-center">
                <p className="text-gray-500 text-xs uppercase tracking-wider mb-1">Year</p>
                <p className="text-white text-xl font-bold">{year}</p>
              </div>
              {movie.vote_count && (
                <div className="bg-gray-800/60 rounded-xl p-4 text-center">
                  <p className="text-gray-500 text-xs uppercase tracking-wider mb-1">Votes</p>
                  <p className="text-white text-xl font-bold">
                    {movie.vote_count.toLocaleString()}
                  </p>
                </div>
              )}
            </div>

            {/* Fav button */}
            <button
              onClick={toggleFav}
              className={`self-start px-6 py-2.5 rounded-full font-semibold text-sm transition-all duration-200 shadow-lg ${
                fav
                  ? "bg-rose-600 hover:bg-rose-500 text-white shadow-rose-500/20"
                  : "bg-cyan-600 hover:bg-cyan-500 text-white shadow-cyan-500/20"
              }`}
            >
              {fav ? "❤️ Remove from Favourites" : "🤍 Add to Favourites"}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default MovieDetails