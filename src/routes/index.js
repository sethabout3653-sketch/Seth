import { Hono } from 'hono';
import moviesRouter from './movies';

const router = new Hono();

// API routes - mounted at /api/movies
router.route('/api/movies', moviesRouter);

// Root route
router.get('*', (c) => c.redirect('/movies'));

export { router };