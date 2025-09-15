import React from "react";
import "./Filters.css";

export default function Filters({ yearFilter, setYearFilter, authorFilter, setAuthorFilter }) {
    return (
        <div className="filters">
            <input
                type="text"
                placeholder="Filter by year..."
                value={yearFilter}
                onChange={(e) => setYearFilter(e.target.value)}
            />
            <input
                type="text"
                placeholder="Filter by author..."
                value={authorFilter}
                onChange={(e) => setAuthorFilter(e.target.value)}
            />
        </div>
    );
}
