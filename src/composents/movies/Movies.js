import React, { useState, useEffect } from 'react';

import  getMovies  from '../apiServices/ApiService';
import MovieCard from '../movieCard/MovieCard';
import  '../movies/Movies.css';
function AfficherMovies() {
    const [movies, setmovies] = useState([]);
    const [isLoading, setisLoading] = useState(true);
    const [error, seterror] = useState(null);
    useEffect(() => {;
        async function fetchMovies() {
            try {
                const data = await getMovies();
                setmovies(data);
                setisLoading(false);

            } catch (error) {
                seterror("Erreur de chargement des films");
                setisLoading(false);
            }
        }
        fetchMovies();

    }, []);

    if (isLoading) {
        return <h2>Loading...</h2>;
    }

    if (error) {
        return <h2>{error}</h2>;
    }

    return (
        <div className='movies-container'>
            <h1>Ghibli Movies 🎬</h1>
            <div className='movies-grid'>
            {movies.map((movie)=>(<MovieCard key={movie.id} movie={movie} ></MovieCard>))}
            </div>
        </div>
    );

}

export default AfficherMovies;