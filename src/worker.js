import { Hono } from 'hono';
import { moviesRouter } from './routes/movies';

const app = new Hono();

// API routes
app.route('/api/movies', moviesRouter);

export default app;