import { Hono } from 'hono';
import { useParams } from 'react-router-dom';

const movieDetail = async (c) => {
  const { id } = useParams();
  const tmdbApiKey = c.env.TMDB_API_KEY;

  // This won't work directly - need to handle differently
  // Just returning a placeholder for now
  return c.json({ id });
};

export { movieDetail };