import { useFavorites } from "../context/FavoritesContext";

export default function MovieCard({ movie, onDetails }) {
  const { favorites, toggleFavorite } = useFavorites();
  const isFav = favorites.some((f) => f.imdbID === movie.imdbID);

  return (
    <div className="movie-card">
      <img
        src={movie.Poster !== "N/A" ? movie.Poster : "/vite.svg"}
        alt={movie.Title}
      />
      <h3>{movie.Title}</h3>
      <p>{movie.Year}</p>
      <div className="actions">
        <button onClick={onDetails}>Detalhes</button>
        <button onClick={() => toggleFavorite(movie)}>
          {isFav ? "Remover Favorito" : "Favoritar"}
        </button>
      </div>
    </div>
  );
}
