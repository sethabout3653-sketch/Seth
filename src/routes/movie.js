import { Hono } from 'hono';

const router = new Hono();

// Get movie details with trailers and credits
router.get('/', async (c) => {
  const id = c.req.param('id');
  const tmdbApiKey = c.env.TMDB_API_KEY;

  // Fetch movie details
  const movieRes = await fetch(
    `https://api.themoviedb.org/3/movie/${id}?api_key=${tmdbApiKey}&language=en-US`
  );
  const movieData = await movieRes.json();

  // Fetch videos (trailers)
  const videosRes = await fetch(
    `https://api.themoviedb.org/3/movie/${id}/videos?api_key=${tmdbApiKey}&language=en-US`
  );
  const videosData = await videosRes.json();

  // Fetch credits (cast)
  const creditsRes = await fetch(
    `https://api.themoviedb.org/3/movie/${id}/credits?api_key=${tmdbApiKey}&language=en-US`
  );
  const creditsData = await creditsRes.json();

  return c.json({
    movie: movieData,
    videos: videosData.results.filter((v) => v.type === 'Trailer' && v.site === 'YouTube'),
    cast: creditsData.cast.slice(0, 8)
  });
});

export { router };