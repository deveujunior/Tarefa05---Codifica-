import React, { useState, useEffect } from "react";
import { searchMovies } from "../api";
import MovieCard from "./MovieCard";

export default function Search({ apiKey, onSelectMovie }) {
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [results, setResults] = useState([]);
  const [totalResults, setTotalResults] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSearch() {
    if (!query.trim()) return;
    setLoading(true);
    setError("");
    try {
      const data = await searchMovies(apiKey, query, page);
      if (data.Response === "False") {
        setError(data.Error);
        setResults([]);
        setTotalResults(0);
      } else {
        setResults(data.Search);
        setTotalResults(parseInt(data.totalResults));
      }
    } catch {
      setError("Erro ao buscar filmes.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (query.trim()) {
      handleSearch();
    }
    
  }, [page]);

  return (
    <div>
      <h2>Buscar Filmes</h2>
      <input
        type="text"
        placeholder="Digite o título..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <button onClick={() => { setPage(1); handleSearch(); }}>Buscar</button>

      {loading && <p>Carregando...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      <div className="grid">
        {results.map((movie) => (
          <MovieCard
            key={movie.imdbID}
            movie={movie}
            onDetails={() => onSelectMovie(movie.imdbID)}
          />
        ))}
      </div>

      {totalResults > 10 && (
        <div className="pagination">
          <button disabled={page <= 1} onClick={() => setPage(page - 1)}>
            Anterior
          </button>
          <span>
            Página {page} de {Math.ceil(totalResults / 10)}
          </span>
          <button
            disabled={page >= Math.ceil(totalResults / 10)}
            onClick={() => setPage(page + 1)}
          >
            Próxima
          </button>
        </div>
      )}
    </div>
  );
}
