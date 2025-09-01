import { useEffect, useState } from "react";
import { tmdb } from "../Api";
import MovieCard from "../components/MovieCard";

export default function Movies() {
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState("");
  const [genre, setGenre] = useState("");
  const [sortBy, setSortBy] = useState("popularity.desc");

  useEffect(() => {
    const params = { 
      page, 
      sort_by: sortBy,
      ...(genre && { with_genres: genre }),
      ...(search && { query: search })
    };

    const endpoint = search ? "/search/movie" : "/discover/movie";
    
    tmdb
      .get(endpoint, { params })
      .then((res) => {
        setMovies(res.data.results);
        setTotalPages(res.data.total_pages > 500 ? 500 : res.data.total_pages);
      });
  }, [page, genre, sortBy, search]);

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
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">
            <i className="fas fa-film mr-3"></i>
            Tous les Films
          </h1>
          
          {/* Search and Filters */}
          <div className="flex flex-col lg:flex-row gap-4 bg-black/30 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
            {/* Search Box */}
            <div className="flex-1 relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <i className="fas fa-search text-gray-400"></i>
              </div>
              <input
                type="text"
                placeholder="Rechercher un film..."
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
                className="w-full pl-10 pr-4 py-3 bg-gray-800/50 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
              />
            </div>

            {/* Genre Filter */}
            <div className="relative">
              <select
                value={genre}
                onChange={(e) => {
                  setGenre(e.target.value);
                  setPage(1);
                }}
                className="appearance-none bg-gray-800/50 border border-gray-600 rounded-xl px-4 py-3 pr-10 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 min-w-[160px]"
              >
                <option value="">Tous les genres</option>
                <option value="28">Action</option>
                <option value="12">Aventure</option>
                <option value="16">Animation</option>
                <option value="35">Comédie</option>
                <option value="80">Crime</option>
                <option value="99">Documentaire</option>
                <option value="18">Drame</option>
                <option value="10751">Familial</option>
                <option value="14">Fantastique</option>
                <option value="36">Histoire</option>
                <option value="27">Horreur</option>
                <option value="10402">Musique</option>
                <option value="9648">Mystère</option>
                <option value="10749">Romance</option>
                <option value="878">Science-Fiction</option>
                <option value="10770">Téléfilm</option>
                <option value="53">Thriller</option>
                <option value="10752">Guerre</option>
                <option value="37">Western</option>
              </select>
              <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                <i className="fas fa-chevron-down text-gray-400"></i>
              </div>
            </div>

            {/* Sort By */}
            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => {
                  setSortBy(e.target.value);
                  setPage(1);
                }}
                className="appearance-none bg-gray-800/50 border border-gray-600 rounded-xl px-4 py-3 pr-10 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 min-w-[180px]"
              >
                <option value="popularity.desc">Plus populaires</option>
                <option value="vote_average.desc">Mieux notés</option>
                <option value="release_date.desc">Plus récents</option>
                <option value="title.asc">Titre (A-Z)</option>
              </select>
              <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                <i className="fas fa-sort text-gray-400"></i>
              </div>
            </div>
          </div>
        </div>

        {/* Movies Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6 mb-12">
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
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
                    className="w-10 h-10 flex items-center justify-center rounded-lg bg-gray-800/50 hover:bg-blue-600 transition-all duration-300 border border-gray-600"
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
                      ? 'bg-blue-600 text-white border-blue-500'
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
                    className="w-10 h-10 flex items-center justify-center rounded-lg bg-gray-800/50 hover:bg-blue-600 transition-all duration-300 border border-gray-600"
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
          <span>Page {page} sur {totalPages} • {movies.length} films affichés</span>
        </div>
      </div>
    </div>
  );
}
