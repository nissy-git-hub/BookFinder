import React from "react";
import "./BookList.css";   // ✅ handles the grid layout
import BookCard from "./BookCard";  // ✅ use BookCard inside the list

export default function BookList({ books, favorites, toggleFavorite }) {
    return (
        <div className="book-list">
            {books.map((book) => (
                <BookCard
                    key={book.key}
                    book={book}
                    isFavorite={favorites.some((fav) => fav.key === book.key)}
                    toggleFavorite={toggleFavorite}
                />
            ))}
        </div>
    );
}
