import React, { useState, useEffect } from "react";
import SearchBar from "./components/SearchBar";
import Filters from "./components/Filters";
import BookList from "./components/BookList";
import Favorites from "./components/Favorites";
import "./App.css"

export default function App() {
  const [query, setQuery] = useState("");
  const [books, setBooks] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [yearFilter, setYearFilter] = useState("");
  const [authorFilter, setAuthorFilter] = useState("");


  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("favorites")) || [];
    setFavorites(saved);
  }, []);

  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);


  const searchBooks = async () => {
    if (!query.trim()) return;
    setLoading(true);
    setError("");
    try {
      const res = await fetch(`https://openlibrary.org/search.json?q=${query}`);
      const data = await res.json();
      setBooks(data.docs.slice(0, 50));
    } catch (err) {
      setError("Failed to fetch books");
    }
    setLoading(false);
  };


  const toggleFavorite = (book) => {
    if (favorites.some((fav) => fav.key === book.key)) {
      setFavorites(favorites.filter((fav) => fav.key !== book.key));
    } else {
      setFavorites([...favorites, book]);
    }
  };


  const filteredBooks = books.filter((book) => {
    const matchYear = yearFilter
      ? String(book.first_publish_year || "").includes(yearFilter)
      : true;
    const matchAuthor = authorFilter
      ? book.author_name?.join(", ").toLowerCase().includes(authorFilter.toLowerCase())
      : true;
    return matchYear && matchAuthor;
  });

  return (
    <div className="app-container min-h-screen p-6">
      <h1 className="text-3xl font-bold mb-4 text-center">📚 Book Finder</h1>

      {/* Search Bar */}
      <div className="flex flex-wrap gap-2 mb-6 justify-center">
        <SearchBar query={query} setQuery={setQuery} onSearch={searchBooks} />
      </div>

      {/* Filters */}
      <Filters
        yearFilter={yearFilter}
        setYearFilter={setYearFilter}
        authorFilter={authorFilter}
        setAuthorFilter={setAuthorFilter}
      />

      {/* Loading / Error */}
      {loading && <p className="text-center">Loading...</p>}
      {error && <p className="text-center text-red-500">{error}</p>}

      {/* Results */}
      <h2 className="text-2xl font-semibold mb-2">Results</h2>
      <BookList
        books={filteredBooks}
        favorites={favorites}
        toggleFavorite={toggleFavorite}
      />

      {/* Favorites */}
      <Favorites favorites={favorites} toggleFavorite={toggleFavorite} />
    </div>
  );
}
