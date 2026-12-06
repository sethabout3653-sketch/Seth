import React from 'react';
import { useParams } from 'react-router-dom';
import MovieCard from '../components/MovieCard';

const MoviePage = () => {
  const { id } = useParams();
  const [movie, setMovie] = React.useState(null);
  const [videos, setVideos] = React.useState([]);
  const [cast, setCast] = React.useState([]);
  const [loading, setLoading] = React.useState(true);

  useEffect(() => {
    if (!id) return;

    // Fetch movie details
    fetch(`/api/movies/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setMovie(data);
        
        // Fetch videos (trailers)
        return fetch(`/api/movies/${id}/videos`);
      })
      .then((res) => res.json())
      .then((data) => {
        setVideos(data.results.filter((v) => v.type === 'Trailer' && v.site === 'YouTube'));
      })
      .then(() => {
        // Fetch credits (cast)
        return fetch(`/api/movies/${id}/credits`);
      })
      .then((res) => res.json())
      .then((data) => {
        setCast(data.cast.slice(0, 8)); // Top 8 cast members
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <div className="py-8">Loading...</div>;

  return (
    <div className="max-w-7xl mx-auto p-6">
      <div className="grid lg:grid-cols-2 gap-8 items-center">
        <div>
          <img
            src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
            alt={movie.title}
            className="w-full h-80 object-cover rounded-lg"
          />
          <h1 className="mt-4 text-4xl font-bold text-gray-900">{movie.title}</h1>
          <p className="text-gray-600 mb-6">{movie.overview}</p>
          
          {/* Trailers Section */}
          {videos.length > 0 && (
            <div className="mb-6">
              <h3 className="text-xl font-medium text-purple-600 mb-3">Trailers</h3>
              <div className="grid grid-cols-2 gap-3">
                {videos.slice(0, 4).map((video) => (
                  <iframe
                    key={video.key}
                    width="240"
                    height="135"
                    src={`https://www.youtube.com/embed/${video.key}?autoplay=0&controls=0`}
                    title="YouTube trailer"
                    frameBorder="0"
                    allow="autoplay; encrypted-media"
                    allowFullScreen
                  />
                ))}
              </div>
            </div>
          )}

          {/* Cast Section */}
          {cast.length > 0 && (
            <div>
              <h3 className="text-xl font-medium text-purple-600 mb-3">Cast</h3>
              <div className="grid grid-cols-2 gap-3">
                {cast.map((actor) => (
                  <div
                    key={actor.id}
                    className="border rounded-lg overflow-hidden bg-white p-3 hover:shadow-lg transition-shadow"
                  >
                    <img
                      src={actor.profile_path 
                        ? `https://image.tmdb.org/t/p/w185${actor.profile_path}`
                        : 'https://via.placeholder.com/185'}
                      alt={actor.name}
                      className="w-full h-48 object-cover"
                    />
                    <div className="mt-2 text-center">
                      <p className="font-medium truncate">{actor.name}</p>
                      <p className="text-xs text-gray-500">{character}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
        
        <div className="prose max-w-none">
          <p>{movie.overview}</p>
          <hr className="my-6 border-gray-200" />
          <div className="grid grid-cols-3 gap-4 text-sm">
            <div>
              <div className="font-medium">Release Date:</div>
              <div>{movie.release_date}</div>
            </div>
            <div>
              <div className="font-medium">Rating:</div>
              <div>{movie.vote_average} / 10</div>
            </div>
            <div>
              <div className="font-medium">Runtime:</div>
              <div>{movie.runtime} min</div>
            </div>
            <div>
              <div className="font-medium">Budget:</div>
              <div>${movie.budget.toLocaleString()}</div>
            </div>
            <div>
              <div className="font-medium">Revenue:</div>
              <div>${movie.revenue.toLocaleString()}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MoviePage;