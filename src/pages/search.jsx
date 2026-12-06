import React, { useEffect, useState } from 'react';
import { useSearchParams, useLocation } from 'react-router-dom';
import MovieList from '../components/MovieList';

const SearchPage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const location = useLocation();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const query = params.get('q') || '';
    setSearchQuery(query);
    
    if (query) {
      loadMovies(query);
    } else {
      setMovies([]);
    }
  }, [location.search, setSearchQuery]);

  const loadMovies = async (query) => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`/api/movies?search=${encodeURIComponent(query)}`);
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
      
      <div className="mb-6">
        <input
          type="text"
          id="search-input"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search movies..."
          className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500 w-64"
        />
        <button
          onClick={() => {
            const newLocation = `/search?q=${encodeURIComponent(searchQuery)}`;
            window.location.href = newLocation;
          }}
          className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 ml-2 transition-colors"
        >
          Search
        </button>
      </div>

      <MovieList movies={movies} loading={loading} error={error} />
    </div>
  );
};

export default SearchPage;