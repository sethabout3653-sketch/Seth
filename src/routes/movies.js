import { Hono } from 'hono';

const router = new Hono();

// Get popular movies
router.get('/', async (c) => {
  const searchQuery = c.req.query('search') || '';
  const page = c.req.query('page') || '1';
  const tmdbApiKey = c.env.TMDB_API_KEY;

  let url = `https://api.themoviedb.org/3/movie/popular?api_key=${tmdbApiKey}&language=en-US&page=${page}`;

  if (searchQuery) {
    url = `https://api.themoviedb.org/3/search/movie?api_key=${tmdbApiKey}&language=en-US&query=${encodeURIComponent(searchQuery)}&page=1`;
  }

  const response = await fetch(url);
  const data = await response.json();

  return c.json(data);
});

// Get movie details
router.get('/:id', async (c) => {
  const id = c.req.param('id');
  const tmdbApiKey = c.env.TMDB_API_KEY;

  const response = await fetch(
    `https://api.themoviedb.org/3/movie/${id}?api_key=${tmdbApiKey}&language=en-US`
  );
  const data = await response.json();

  return c.json(data);
});

// Get movie videos (trailers)
router.get('/:id/videos', async (c) => {
  const id = c.req.param('id');
  const tmdbApiKey = c.env.TMDB_API_KEY;

  const response = await fetch(
    `https://api.themoviedb.org/3/movie/${id}/videos?api_key=${tmdbApiKey}&language=en-US`
  );
  const data = await response.json();

  return c.json(data);
});

// Get movie credits (cast)
router.get('/:id/credits', async (c) => {
  const id = c.req.param('id');
  const tmdbApiKey = c.env.TMDB_API_KEY;

  const response = await fetch(
    `https://api.themoviedb.org/3/movie/${id}/credits?api_key=${tmdbApiKey}&language=en-US`
  );
  const data = await response.json();

  return c.json(data);
});

export { router };