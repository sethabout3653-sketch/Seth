import React from 'react';

const MovieCard = ({ movie, onClick }) => {
  const [isPlaying, setIsPlaying] = React.useState(false);
  const [trailerKey, setTrailerKey] = React.useState(null);

  useEffect(() => {
    // Fetch trailers when movie is mounted
    fetch(`/api/movies/${movie.id}/videos`)
      .then((res) => res.json())
      .then((data) => {
        const trailer = data.results.find((v) => v.type === 'Trailer' && v.site === 'YouTube');
        if (trailer) setTrailerKey(trailer.key);
      });
  }, [movie.id]);

  const handleClick = () => {
    if (onClick) onClick(movie.id);
  };

  return (
    <div className="group relative border rounded-lg overflow-hidden hover:shadow-lg transition-shadow duration-300" onClick={handleClick}>
      <a href={`/movie/${movie.id}`} className="block">
        <img
          src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
          alt={movie.title}
          className="w-full h-48 object-cover"
        />
        <div className="absolute bottom-0 left-0 right-0 bg-black/60 text-white p-2 text-sm">
          <div>{movie.title}</div>
          <div className="text-xs opacity-80">{movie.release_date}</div>
        </div>
      </a>
      {isPlaying && trailerKey && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4">
          <button
            onClick={() => setIsPlaying(false)}
            className="absolute top-4 right-4 text-white hover:text-gray-200"
          >
            ✕
          </button>
          <div>
            <h3 className="text-xl font-bold mb-2">{movie.title}</h3>
            <iframe
              width="560"
              height="315"
              src={`https://www.youtube.com/embed/${trailerKey}?autoplay=1`}
              title="YouTube video player"
              frameBorder="0"
              allow="autoplay; encrypted-media"
              allowFullScreen
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default MovieCard;