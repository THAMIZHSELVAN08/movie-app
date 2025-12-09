export default function MovieCard({ movie }) {
  return (
    <div className="bg-zinc-900 p-3 rounded-lg hover:scale-105 duration-200 cursor-pointer w-56">
      <img src={movie.poster} className="rounded-md h-72 w-full object-cover" />
      <h2 className="mt-2 text-white text-lg font-semibold truncate">{movie.title}</h2>
      <div className="flex justify-between items-center mt-1 text-gray-400 text-sm">
        <p>{movie.year}</p>
        <p className="text-yellow-400 font-medium">⭐ {movie.rating}</p>
      </div>
    </div>
  )
}
