import React, { useEffect, useState } from "react";
import { getMovieDetails } from "../api";
import { useFavorites } from "../context/FavoritesContext";

export default function MovieDetails({ apiKey, imdbID, onBack }) {
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { favorites, toggleFavorite } = useFavorites();

  const isFav = favorites.some((f) => f.imdbID === imdbID);

  useEffect(() => {
    async function fetchDetails() {
      setLoading(true);
      setError("");
      try {
        const data = await getMovieDetails(apiKey, imdbID);
        if (data.Response === "False") {
          setError(data.Error);
        } else {
          setMovie(data);
        }
      } catch {
        setError("Erro ao carregar detalhes.");
      } finally {
        setLoading(false);
      }
    }
    fetchDetails();
  }, [apiKey, imdbID]);

  if (loading) return <p>Carregando detalhes...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;
  if (!movie) return null;

  return (
    <div>
      <button onClick={onBack}>← Voltar</button>
      <h2>
        {movie.Title} ({movie.Year})
      </h2>
      <img
        src={movie.Poster !== "N/A" ? movie.Poster : "/vite.svg"}
        alt={movie.Title}
      />
      <p>{movie.Plot}</p>
      <p><b>Diretor:</b> {movie.Director}</p>
      <p><b>Elenco:</b> {movie.Actors}</p>
      <p><b>Avaliação IMDb:</b> {movie.imdbRating}</p>
      <button onClick={() => toggleFavorite(movie)}>
        {isFav ? "Remover dos Favoritos" : "Adicionar aos Favoritos"}
      </button>
    </div>
  );
}
