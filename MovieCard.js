import React from "react";

function MovieCard({ movie }) {
  return (
    <div className="movie-card">
      <img src={movie.poster} alt={movie.title} />
      <h3>{movie.title}</h3>
      <a href={movie.link} target="_blank" rel="noreferrer">
        📥 Download / ▶️ Watch
      </a>
    </div>
  );
}

export default MovieCard;
