import { Link } from "react-router-dom";

export default function MovieCard({ movie }) {
  const mediaType = movie.media_type || (movie.title ? "movie" : "tv");
  const title = movie.title || movie.name;
  const releaseDate = movie.release_date || movie.first_air_date;
  const year = releaseDate ? new Date(releaseDate).getFullYear() : "";
  const rating = movie.vote_average ? movie.vote_average.toFixed(1) : "N/A";

  return (
    <Link to={`/${mediaType}/${movie.id}`} className="group block">
      <div className="relative w-full h-[420px] bg-gradient-to-b from-gray-800/50 to-gray-900/80 backdrop-blur-sm rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:scale-105 hover:-translate-y-2 border border-white/10 hover:border-white/20 flex flex-col">
        
        {/* Poster Image */}
        <div className="relative overflow-hidden flex-shrink-0 h-[300px]">
          <img
            src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            loading="lazy"
          />
          
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          
          {/* Rating Badge */}
          <div className="absolute top-3 right-3 bg-black/70 backdrop-blur-sm rounded-full px-2 py-1 flex items-center space-x-1">
            <i className="fas fa-star text-yellow-400 text-xs"></i>
            <span className="text-white text-xs font-medium">{rating}</span>
          </div>

          {/* Media Type Badge */}
          <div className="absolute top-3 left-3">
            <div className={`px-2 py-1 rounded-full text-xs font-medium flex items-center space-x-1 backdrop-blur-sm ${
              mediaType === 'movie' 
                ? 'bg-blue-600/80 text-white' 
                : 'bg-purple-600/80 text-white'
            }`}>
              <i className={`fas ${mediaType === 'movie' ? 'fa-film' : 'fa-tv'} text-xs`}></i>
              <span className="hidden sm:inline">{mediaType === 'movie' ? 'Film' : 'Série'}</span>
            </div>
          </div>

          {/* Hover Play Button */}
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500">
            <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center transform scale-75 group-hover:scale-100 transition-transform duration-500">
              <i className="fas fa-play text-white text-xl ml-1"></i>
            </div>
          </div>
        </div>

        {/* Card Content */}
        <div className="p-4 space-y-2 flex-1 flex flex-col justify-between">
          <div className="space-y-2">
            {/* Title */}
            <h3 className="font-bold text-white text-sm lg:text-base line-clamp-2 group-hover:text-blue-400 transition-colors duration-300 min-h-[2.5rem]">
              {title}
            </h3>

            {/* Details */}
            <div className="flex items-center justify-between text-xs text-gray-400">
              <div className="flex items-center space-x-2">
                <i className="fas fa-calendar-alt"></i>
                <span>{year || "N/A"}</span>
              </div>
              
              {movie.genre_ids && movie.genre_ids.length > 0 && (
                <div className="flex items-center space-x-1">
                  <i className="fas fa-tags"></i>
                  <span className="truncate max-w-16">Genre</span>
                </div>
              )}
            </div>
          </div>

          {/* Progress Bar (simulated popularity) */}
          <div className="w-full bg-gray-700 rounded-full h-1.5 overflow-hidden mt-auto">
            <div 
              className="h-full bg-gradient-to-r from-blue-500 to-purple-600 transition-all duration-1000 ease-out"
              style={{ width: `${Math.min(movie.popularity ? (movie.popularity / 100) * 100 : movie.vote_average * 10, 100)}%` }}
            ></div>
          </div>
        </div>

        {/* Glow Effect */}
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-blue-500/0 via-purple-500/0 to-pink-500/0 group-hover:from-blue-500/10 group-hover:via-purple-500/10 group-hover:to-pink-500/10 transition-all duration-700 pointer-events-none"></div>
      </div>
    </Link>
  );
}
