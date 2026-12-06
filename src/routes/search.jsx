import { Hono } from 'hono';
import { useSearchParams, useLocation } from 'react-router-dom';
import MovieList from '../components/MovieList';

const search = async (c) => {
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const query = params.get('q') || '';
  
  let url = `https://api.themoviedb.org/3/movie/popular?api_key=${c.env.TMDB_API_KEY}&language=en-US&page=1`;

  if (query) {
    url = `https://api.themoviedb.org/3/search/movie?api_key=${c.env.TMDB_API_KEY}&language=en-US&query=${encodeURIComponent(query)}&page=1`;
  }

  const response = await fetch(url);
  const data = await response.json();

  return c.json(data);
};

export { search };