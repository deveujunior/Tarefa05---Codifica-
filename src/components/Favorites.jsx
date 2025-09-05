import { useFavorites } from "../context/FavoritesContext";
import MovieCard from "./MovieCard";

export default function Favorites({ onSelectMovie }) {
  const { favorites, toggleFavorite } = useFavorites();

  if (favorites.length === 0) {
    return <p>Você ainda não tem favoritos.</p>;
  }

  return (
    <div>
      <h2>Meus Favoritos</h2>
      <div className="grid">
        {favorites.map((movie) => (
          <MovieCard
            key={movie.imdbID}
            movie={movie}
            onDetails={() => onSelectMovie(movie.imdbID)}
            onToggleFav={() => toggleFavorite(movie)}
          />
        ))}
      </div>
    </div>
  );
}
