import { getFav } from '../components/Fav'

/* ── Movie card (same as other pages) ───────────────────────── */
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
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-black/90 to-transparent" />
      <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-center items-center gap-3 p-4">
        <span className="text-yellow-400 text-3xl font-bold">⭐ {rating}</span>
        <span className="text-gray-300 text-sm tracking-widest uppercase">{year}</span>
        <p className="text-gray-400 text-xs text-center line-clamp-3 mt-1">{movie.overview}</p>
      </div>
      <div className="absolute bottom-0 left-0 right-0 p-3">
        <h3 className="text-white font-semibold text-sm leading-tight line-clamp-2 drop-shadow">
          {movie.title}
        </h3>
      </div>
    </div>
  )
}

/* ── Empty state ─────────────────────────────────────────────── */
function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-32 gap-4">
      <div className="text-6xl">🎬</div>
      <h2 className="text-2xl font-bold text-white tracking-tight">
        No favourites yet
      </h2>
      <p className="text-gray-500 text-sm text-center max-w-xs">
        Browse movies and hit the heart button to save your favourites here.
      </p>
      
        <a href="/movies"
        className="mt-4 inline-block bg-cyan-600 hover:bg-cyan-500 text-white font-semibold text-sm px-6 py-2.5 rounded-full transition-colors duration-200 shadow-lg shadow-cyan-500/20"
      >
        Browse Movies →
      </a>
    </div>   
  )
}

/* ── Favourite ───────────────────────────────────────────────── */
function Favourite() {
  const favs = getFav()

  return (
    <div className="min-h-screen bg-gray-950 text-white">

      {/* ── Hero header ── */}
      <div className="relative overflow-hidden bg-gradient-to-br from-gray-900 via-gray-950 to-black px-8 py-12 text-center">
        <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
        <p className="text-cyan-500 uppercase tracking-[0.3em] text-xs font-semibold mb-3">
          Your Collection
        </p>
        <h1 className="text-5xl font-extrabold tracking-tight mb-4 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
          My Favourites
        </h1>
        <p className="text-gray-400 max-w-md mx-auto text-sm leading-relaxed">
          {favs.length > 0
            ? `You have ${favs.length} movie${favs.length !== 1 ? "s" : ""} saved to your collection.`
            : "Your personal movie collection lives here."}
        </p>
      </div>

      {/* ── Content ── */}
      <div className="max-w-6xl mx-auto px-6 py-10">
        {favs.length === 0 ? (
          <EmptyState />
        ) : (
          <>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold tracking-tight">Saved Movies</h2>
              <span className="text-gray-500 text-xs">
                {favs.length} title{favs.length !== 1 ? "s" : ""}
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {favs.map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  )
}

export default Favourite