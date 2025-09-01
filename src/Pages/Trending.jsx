
import { useEffect, useState } from "react";
import { tmdb } from "../Api";
import MovieCard from "../components/MovieCard";

export default function Trending() {
  const [trending, setTrending] = useState([]);
  const [search, setSearch] = useState("");
  const [genre, setGenre] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    tmdb.get("/trending/all/week", { params: { page } }).then((res) => {
      setTrending(res.data.results);
      setTotalPages(res.data.total_pages ? (res.data.total_pages > 500 ? 500 : res.data.total_pages) : 1);
    });
  }, [page]);

  // 🔎 Filtrage des films/séries
  const term = search.trim().toLowerCase();
  const filteredMovies = trending.filter((item) => {
    const title = (item.title ?? item.name ?? "").toLowerCase();
    const matchesSearch = title.includes(term);

    const selected = genre ? Number(genre) : null;
    const movieGenres = item.genre_ids ?? [];
    const matchesGenre =
      selected === null || movieGenres.includes(selected);

    const isMovieOrTv =
      item.media_type === "movie" || item.media_type === "tv";

    return isMovieOrTv && matchesSearch && matchesGenre;
  });

  const handlePrev = () => setPage((p) => Math.max(1, p - 1));
  const handleNext = () => setPage((p) => Math.min(totalPages, p + 1));
  const handlePageClick = (pageNum) => setPage(pageNum);

  const getPaginationRange = () => {
    const range = [];
    const showPages = 5;
    let start = Math.max(1, page - Math.floor(showPages / 2));
    let end = Math.min(totalPages, start + showPages - 1);
    
    if (end - start < showPages - 1) {
      start = Math.max(1, end - showPages + 1);
    }
    
    for (let i = start; i <= end; i++) {
      range.push(i);
    }
    return range;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-900 via-orange-800 to-black text-white p-6">
      <div className="max-w-7xl mx-auto">
        {/* Titre et barre de recherche + filtre alignés */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-6 bg-gradient-to-r from-orange-400 to-red-600 bg-clip-text text-transparent">
            <i className="fas fa-fire mr-3"></i>
            Films & Séries Tendances
          </h1>

          {/* Recherche + Filtre */}
          <div className="flex flex-col sm:flex-row gap-4 bg-black/30 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
            {/* Barre de recherche */}
            <div className="flex-1 relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <i className="fas fa-search text-gray-400"></i>
              </div>
              <input
                type="text"
                placeholder="Rechercher..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-gray-800/50 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-300"
              />
            </div>

            {/* Filtre par genre */}
            <div className="relative">
              <select
                value={genre}
                onChange={(e) => setGenre(e.target.value)}
                className="appearance-none bg-gray-800/50 border border-gray-600 rounded-xl px-4 py-3 pr-10 text-white focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-300 min-w-[160px]"
              >
                <option value="">Tous les genres</option>
                <option value="28">Action</option>
                <option value="35">Comédie</option>
                <option value="18">Drame</option>
                <option value="10749">Romance</option>
                <option value="27">Horreur</option>
              </select>
              <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                <i className="fas fa-chevron-down text-gray-400"></i>
              </div>
            </div>
          </div>
        </div>

        {/* Grille des films */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6 mb-12">
          {filteredMovies.map((item) => (
            <MovieCard key={item.id} movie={item} />
          ))}
        </div>

        {/* Modern Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-center items-center gap-2 bg-black/30 backdrop-blur-sm rounded-2xl p-4 border border-white/10">
            {/* Previous Button */}
            <button
              onClick={handlePrev}
              disabled={page === 1}
              className="flex items-center gap-2 px-4 py-2 bg-gray-800/50 hover:bg-gray-700/50 disabled:opacity-30 disabled:cursor-not-allowed rounded-xl transition-all duration-300 border border-gray-600"
            >
              <i className="fas fa-chevron-left"></i>
              <span className="hidden sm:inline">Précédent</span>
            </button>

            {/* Page Numbers */}
            <div className="flex gap-1 mx-2">
              {page > 3 && (
                <>
                  <button
                    onClick={() => handlePageClick(1)}
                    className="w-10 h-10 flex items-center justify-center rounded-lg bg-gray-800/50 hover:bg-orange-600 transition-all duration-300 border border-gray-600"
                  >
                    1
                  </button>
                  {page > 4 && <span className="flex items-center px-2">...</span>}
                </>
              )}

              {getPaginationRange().map((pageNum) => (
                <button
                  key={pageNum}
                  onClick={() => handlePageClick(pageNum)}
                  className={`w-10 h-10 flex items-center justify-center rounded-lg transition-all duration-300 border ${
                    pageNum === page
                      ? 'bg-orange-600 text-white border-orange-500'
                      : 'bg-gray-800/50 hover:bg-gray-700/50 border-gray-600'
                  }`}
                >
                  {pageNum}
                </button>
              ))}

              {page < totalPages - 2 && (
                <>
                  {page < totalPages - 3 && <span className="flex items-center px-2">...</span>}
                  <button
                    onClick={() => handlePageClick(totalPages)}
                    className="w-10 h-10 flex items-center justify-center rounded-lg bg-gray-800/50 hover:bg-orange-600 transition-all duration-300 border border-gray-600"
                  >
                    {totalPages}
                  </button>
                </>
              )}
            </div>

            {/* Next Button */}
            <button
              onClick={handleNext}
              disabled={page === totalPages}
              className="flex items-center gap-2 px-4 py-2 bg-gray-800/50 hover:bg-gray-700/50 disabled:opacity-30 disabled:cursor-not-allowed rounded-xl transition-all duration-300 border border-gray-600"
            >
              <span className="hidden sm:inline">Suivant</span>
              <i className="fas fa-chevron-right"></i>
            </button>
          </div>
        )}

        {/* Results Info */}
        <div className="text-center mt-4 text-gray-400">
          <span>Page {page} sur {totalPages} • {filteredMovies.length} résultats affichés</span>
        </div>
      </div>
    </div>
  );
}
