import React, { useState } from "react";
import Search from "./components/Search";
import MovieDetails from "./components/MovieDetails";
import Favorites from "./components/Favorites";
import { FavoritesProvider } from "./context/FavoritesContext";
import "./App.css";

export default function App() {
  const [view, setView] = useState("search");
  const [selectedId, setSelectedId] = useState(null);


  const apiKey = import.meta.env.VITE_OMDB_KEY;

  function handleSelectMovie(id) {
    setSelectedId(id);
    setView("details");
  }

  return (
    <FavoritesProvider>
      <div className="App">
        <header>
          <h1>Buski Filmes</h1>
          <nav>
            <button onClick={() => setView("search")}>Buscar</button>
            <button onClick={() => setView("favorites")}>Favoritos</button>
          </nav>
        </header>

        <main>
          {view === "search" && (
            <Search apiKey={apiKey} onSelectMovie={handleSelectMovie} />
          )}
          {view === "details" && selectedId && (
            <MovieDetails
              apiKey={apiKey}
              imdbID={selectedId}
              onBack={() => setView("search")}
            />
          )}
          {view === "favorites" && (
            <Favorites onSelectMovie={handleSelectMovie} />
          )}
        </main>
      </div>
    </FavoritesProvider>
  );
}
