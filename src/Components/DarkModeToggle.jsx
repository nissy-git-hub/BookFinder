import React from "react";

export default function DarkModeToggle({ darkMode, setDarkMode }) {
    return (
        <button
            onClick={() => setDarkMode(!darkMode)}
            className="bg-gray-700 text-white px-4 py-2 rounded-lg"
        >
            {darkMode ? "☀️ Light" : "🌙 Dark"}
        </button>
    );
}
