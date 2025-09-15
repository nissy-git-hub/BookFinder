import React from "react";
import "./BookCard.css";

export default function BookCard({ book, isFavorite, toggleFavorite }) {
    const authors = book.author_name ? book.author_name.join(", ") : "Unknown author";
    const year = book.first_publish_year || "N/A";
    const coverUrl = book.cover_i
        ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
        : null;

    return (
        <div className="book-card">
            {coverUrl ? (
                <img src={coverUrl} alt={book.title} className="book-cover" />
            ) : (
                <div className="book-cover placeholder">No Cover</div>
            )}

            <h3 className="book-title">{book.title}</h3>
            <p className="book-author">{authors}</p>
            <p className="book-year">{year}</p>

            <button
                type="button"
                className={`favorite-btn ${isFavorite ? "remove" : "save"}`}
                onClick={() => toggleFavorite(book)}
            >
                {isFavorite ? "★ Remove" : "☆ Save"}
            </button>
        </div>
    );
}
