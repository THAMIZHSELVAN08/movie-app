import MovieCard from "./components/MovieCard"
import { movies } from "./data/movies"

export default function App() {
  return (
    <div className="min-h-screen bg-black p-10">
      <h1 className="text-white text-3xl font-bold mb-6">Movies</h1>
      <div className="flex gap-6 flex-wrap">
        {movies.map(m => (
          <MovieCard key={m.id} movie={m} />
        ))}
      </div>
    </div>
  )
}

