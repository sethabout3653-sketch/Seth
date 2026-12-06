import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

const MovieDetail = () => {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!id) return;

    fetch(`/api/movies/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error('Failed to fetch movie');
        return res.json();
      })
      .then((data) => {
        setMovie(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <div className="py-8">Loading movie details...</div>;
  if (error) return <div className="text-red-500">Error: {error.message}</div>;
  if (!movie) return <div>Movie not found</div>;

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <img
            src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
            alt={movie.title}
            className="w-full h-64 object-cover rounded-lg"
          />
        </div>
        <div>
          <h2 className="text-3xl font-bold text-gray-900 mb-2">{movie.title}</h2>
          <p className="text-gray-600 mb-4">{movie.overview}</p>
          <div className="grid grid-cols-3 gap-4 text-sm">
            <div>
              <div className="font-medium">Release:</div>
              <div>{movie.release_date}</div>
            </div>
            <div>
              <div className="font-medium">Rating:</div>
              <div>{movie.vote_average} / 10</div>
            </div>
            <div>
              <div className="font-medium">Popularity:</div>
              <div>{movie.popularity.toFixed(1)}</div>
            </div>
          </div>
          <button
            onClick={() => window.location.href = `/movie/${movie.id}`}
            className="mt-4 inline-block bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors"
          >
            Back to results
          </button>
        </div>
      </div>
    </div>
  );
};

export default MovieDetail;