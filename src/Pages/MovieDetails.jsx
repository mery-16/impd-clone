import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { tmdb } from "../Api";

export default function Details() {
  const { id, type } = useParams(); // type = "movie" ou "tv"
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    tmdb.get(`/${type}/${id}`)
      .then((res) => {
        setItem(res.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id, type]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 to-black">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className="text-white text-lg">Chargement...</p>
        </div>
      </div>
    );
  }

  if (!item) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 to-black">
        <p className="text-red-400 text-xl">Erreur lors du chargement</p>
      </div>
    );
  }

  const backdropUrl = item.backdrop_path 
    ? `https://image.tmdb.org/t/p/w1280${item.backdrop_path}`
    : null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-black text-white relative overflow-hidden">
      {/* Background Image with Overlay */}
      {backdropUrl && (
        <div className="absolute inset-0 z-0">
          <img 
            src={backdropUrl} 
            alt="" 
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-transparent"></div>
        </div>
      )}

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 py-12">
        <div className="flex flex-col lg:flex-row gap-12 max-w-7xl mx-auto">
          
          {/* Poster */}
          <div className="lg:flex-shrink-0 flex justify-center lg:justify-start">
            <div className="relative group">
              <img
                src={`https://image.tmdb.org/t/p/w500${item.poster_path}`}
                alt={item.title || item.name}
                className="w-80 h-auto rounded-2xl shadow-2xl transform group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
          </div>

          {/* Movie Info */}
          <div className="flex-1 space-y-6">
            <div>
              <h1 className="text-5xl lg:text-6xl font-bold mb-4 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                {item.title || item.name}
              </h1>
              {item.tagline && (
                <p className="text-xl text-gray-300 italic mb-6">"{item.tagline}"</p>
              )}
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-6 text-lg">
              <div className="flex items-center space-x-2">
                <i className="fas fa-star text-yellow-400 text-xl"></i>
                <span className="font-semibold">{item.vote_average?.toFixed(1)}</span>
                <span className="text-gray-400">/ 10</span>
              </div>
              <div className="flex items-center space-x-2">
                <i className="fas fa-calendar-alt text-blue-400 text-xl"></i>
                <span>{item.release_date || item.first_air_date}</span>
              </div>
              {item.runtime && (
                <div className="flex items-center space-x-2">
                  <i className="fas fa-clock text-green-400 text-xl"></i>
                  <span>{Math.floor(item.runtime / 60)}h {item.runtime % 60}min</span>
                </div>
              )}
            </div>

            {/* Genres */}
            {item.genres && item.genres.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {item.genres.map((genre) => (
                  <span
                    key={genre.id}
                    className="px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full text-sm font-medium hover:from-blue-700 hover:to-purple-700 transition-colors duration-300"
                  >
                    {genre.name}
                  </span>
                ))}
              </div>
            )}

            {/* Overview */}
            <div className="bg-black/30 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
              <h2 className="text-2xl font-bold mb-4 text-gradient flex items-center">
                <i className="fas fa-align-left mr-3"></i>
                Synopsis
              </h2>
              <p className="text-lg leading-relaxed text-gray-200">
                {item.overview || "Aucun synopsis disponible."}
              </p>
            </div>

            {/* Additional Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {item.budget && item.budget > 0 && (
                <div className="bg-black/20 backdrop-blur-sm rounded-xl p-6 border border-white/10">
                  <h3 className="text-lg font-semibold mb-2 text-green-400 flex items-center">
                    <i className="fas fa-dollar-sign mr-2"></i>
                    Budget
                  </h3>
                  <p className="text-2xl font-bold">${item.budget.toLocaleString()}</p>
                </div>
              )}
              {item.revenue && item.revenue > 0 && (
                <div className="bg-black/20 backdrop-blur-sm rounded-xl p-6 border border-white/10">
                  <h3 className="text-lg font-semibold mb-2 text-blue-400 flex items-center">
                    <i className="fas fa-chart-line mr-2"></i>
                    Recettes
                  </h3>
                  <p className="text-2xl font-bold">${item.revenue.toLocaleString()}</p>
                </div>
              )}
              {item.production_companies && item.production_companies.length > 0 && (
                <div className="bg-black/20 backdrop-blur-sm rounded-xl p-6 border border-white/10 md:col-span-2">
                  <h3 className="text-lg font-semibold mb-3 text-purple-400 flex items-center">
                    <i className="fas fa-building mr-2"></i>
                    Studios
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {item.production_companies.slice(0, 5).map((company) => (
                      <span key={company.id} className="px-3 py-1 bg-white/10 rounded-lg text-sm">
                        {company.name}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

