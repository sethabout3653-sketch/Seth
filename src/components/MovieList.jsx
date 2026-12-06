import React from 'react';
import MovieCard from './MovieCard';

const MovieList = ({ movies, loading, error, onMovieClick }) => {
  if (loading) return <div className="text-center py-8">Loading...</div>;
  if (error) return <div className="text-center py-8 text-red-500">Error: {error.message}</div>;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {movies.map((movie) => (
        <MovieCard
          key={movie.id}
          movie={movie}
          onClick={() => onMovieClick && onMovieClick(movie.id)}
        />
      ))}
    </div>
  );
};

export default MovieList;
export { MovieList };