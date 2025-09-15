import React from "react";
import BookCard from "./BookCard";
import './Favorites.css'

export default function Favorites({ favorites, toggleFavorite, darkMode }) {
    if (favorites.length === 0) return null;

    return (
        <>
            <h2 className="text-2xl font-semibold mb-2">⭐ Favorites</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {favorites.map((book) => (
                    <BookCard
                        key={book.key}
                        book={book}
                        isFavorite={true}
                        toggleFavorite={toggleFavorite}
                        darkMode={darkMode}
                    />
                ))}
            </div>
        </>
    );
}
