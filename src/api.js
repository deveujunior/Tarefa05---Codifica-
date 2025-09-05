// src/api.js
const API_URL = "https://www.omdbapi.com/";

export async function searchMovies(apiKey, query, page = 1) {
  const url = `${API_URL}?apikey=${apiKey}&s=${encodeURIComponent(query)}&type=movie&page=${page}`;
  const res = await fetch(url);
  return res.json();
}

export async function getMovieDetails(apiKey, imdbID) {
  const url = `${API_URL}?apikey=${apiKey}&i=${imdbID}&plot=full`;
  const res = await fetch(url);
  return res.json();
}
