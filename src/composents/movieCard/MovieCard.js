import React from 'react';
import   '../movieCard/MovieCard.css';
function MovieCard({ movie }) {

    return (
        <div className="movie-card">

            <img 
                src={movie.image}
                alt={movie.title}
            />

            <div className="movie-info">

                <h2>{movie.title}</h2>

                <p>{movie.description}</p>

                <p>Director: {movie.director}</p>

                <p>Year: {movie.release_date}</p>

            </div>

        </div>
    );

}

export default MovieCard;