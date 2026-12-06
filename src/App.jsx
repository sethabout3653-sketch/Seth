import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate, useSearchParams } from 'react-router-dom';
import PopularMovies from './components/PopularMovies';
import MovieDetail from './components/MovieDetail';
import './index.css';

function App() {
  const navigate = useNavigate();

  // Handle route clicks for movie detail
  const handleMovieClick = (id) => {
    navigate(`/movie/${id}`);
  };

  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <nav className="bg-white border-b border-gray-200 shadow-sm">
          <div className="max-w-7xl mx-auto px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded bg-purple-600 flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                </div>
                <h1 className="text-xl font-bold text-purple-600">Movies App</h1>
              </div>
              <div className="flex items-center space-x-4">
                <input
                  type="text"
                  id="search-input"
                  placeholder="Search movies..."
                  className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
                <button
                  onClick={() => {
                    const searchInput = document.getElementById('search-input');
                    if (searchInput && searchInput.value.trim()) {
                      navigate(`/search?q=${encodeURIComponent(searchInput.value)}`);
                    }
                  }}
                  className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors"
                >
                  Search
                </button>
              </div>
            </div>
          </div>
        </nav>

        <main className="max-w-7xl mx-auto p-6">
          <Routes>
            <Route path="/" element={
              <PopularMovies onMovieClick={handleMovieClick} />
            } />
            <Route path="/movie/:id" element={<MovieDetail />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;