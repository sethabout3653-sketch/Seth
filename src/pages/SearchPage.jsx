import React, { useEffect, useState } from 'react';
import { useSearchParams, useLocation } from 'react-router-dom';
import MovieList from '../components/MovieList';

const SearchPage = () => {
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const query = params.get('q') || '';
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (query) {
      loadMovies(query);
    } else {
      setMovies([]);
    }
  }, [query]);

  const loadMovies = async (searchQuery) => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`/api/movies?search=${encodeURIComponent(searchQuery)}`);
      const data = await response.json();
      setMovies(data.results || data);
      setLoading(false);
    } catch (err) {
      setError(err);
      setLoading(false);
    }
  };

  if (loading) return <div className="py-8">Loading...</div>;
  if (error) return <div className="text-red-500 py-8">Error: {error.message}</div>;

  return (
    <div className="max-w-7xl mx-auto p-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Search Results</h2>
      
      <MovieList movies={movies} loading={loading} error={error} />

      <div className="mt-6">
        <p className="text-sm text-gray-500">
          Showing results for{" "}
          <span className="font-medium">{query || 'popular movies'}</span>
        </p>
      </div>
    </div>
  );
};

export default SearchPage;