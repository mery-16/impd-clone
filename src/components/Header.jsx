import { Link, useLocation } from "react-router-dom";
import { useState } from "react";

export default function Header() {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  const isActive = (path) => {
    if (path === "/" && location.pathname === "/") return true;
    if (path !== "/" && location.pathname.startsWith(path)) return true;
    return false;
  };

  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

  return (
    <header className="sticky top-0 z-50 bg-gradient-to-r from-gray-900 via-black to-gray-900 backdrop-blur-md border-b border-white/10 shadow-lg shadow-black/50">
      <nav className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link 
            to="/" 
            className="flex items-center space-x-3 text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent hover:from-purple-400 hover:to-pink-600 transition-all duration-300 transform hover:scale-105"
          >
            <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center shadow-lg shadow-blue-500/25 hover:shadow-purple-500/25 transition-all duration-300">
              <i className="fas fa-film text-white text-lg"></i>
            </div>
            <span className="hidden sm:block">IMDb Clone</span>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">
            <Link 
              to="/"
              className={`group flex items-center space-x-2 px-4 py-2 rounded-xl transition-all duration-300 relative overflow-hidden ${
                isActive("/") 
                  ? "bg-gradient-to-r from-orange-500 to-red-600 text-white shadow-lg shadow-orange-500/25" 
                  : "text-gray-300 hover:text-white hover:bg-white/10"
              }`}
            >
              <i className={`fas fa-fire transition-transform duration-300 ${isActive("/") ? "" : "group-hover:scale-110"}`}></i>
              <span className="font-medium">Tendances</span>
              {isActive("/") && (
                <div className="absolute inset-0 bg-gradient-to-r from-orange-400/20 to-red-500/20 rounded-xl animate-pulse"></div>
              )}
            </Link>

            <Link 
              to="/movies"
              className={`group flex items-center space-x-2 px-4 py-2 rounded-xl transition-all duration-300 relative overflow-hidden ${
                isActive("/movies") 
                  ? "bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-lg shadow-blue-500/25" 
                  : "text-gray-300 hover:text-white hover:bg-white/10"
              }`}
            >
              <i className={`fas fa-film transition-transform duration-300 ${isActive("/movies") ? "" : "group-hover:scale-110"}`}></i>
              <span className="font-medium">Films</span>
              {isActive("/movies") && (
                <div className="absolute inset-0 bg-gradient-to-r from-blue-400/20 to-indigo-500/20 rounded-xl animate-pulse"></div>
              )}
            </Link>

            <Link 
              to="/series"
              className={`group flex items-center space-x-2 px-4 py-2 rounded-xl transition-all duration-300 relative overflow-hidden ${
                isActive("/series") 
                  ? "bg-gradient-to-r from-purple-500 to-pink-600 text-white shadow-lg shadow-purple-500/25" 
                  : "text-gray-300 hover:text-white hover:bg-white/10"
              }`}
            >
              <i className={`fas fa-tv transition-transform duration-300 ${isActive("/series") ? "" : "group-hover:scale-110"}`}></i>
              <span className="font-medium">Séries</span>
              {isActive("/series") && (
                <div className="absolute inset-0 bg-gradient-to-r from-purple-400/20 to-pink-500/20 rounded-xl animate-pulse"></div>
              )}
            </Link>
          </div>

          {/* Right Side Actions */}
          <div className="hidden md:flex items-center space-x-4">
          
          </div>

          {/* Mobile Menu Button */}
          <button 
            onClick={toggleMobileMenu}
            className="md:hidden p-2 text-gray-300 hover:text-white hover:bg-white/10 rounded-lg transition-all duration-300"
          >
            <i className={`fas ${isMobileMenuOpen ? 'fa-times' : 'fa-bars'} text-lg transition-transform duration-300 ${isMobileMenuOpen ? 'rotate-90' : ''}`}></i>
          </button>
        </div>

        {/* Mobile Menu */}
        <div className={`md:hidden transition-all duration-300 overflow-hidden ${isMobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
          <div className="py-4 space-y-2 border-t border-white/10 mt-4">
            <Link 
              to="/"
              onClick={() => setIsMobileMenuOpen(false)}
              className={`flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-300 ${
                isActive("/") 
                  ? "bg-gradient-to-r from-orange-500 to-red-600 text-white" 
                  : "text-gray-300 hover:text-white hover:bg-white/10"
              }`}
            >
              <i className="fas fa-fire"></i>
              <span className="font-medium">Tendances</span>
            </Link>

            <Link 
              to="/movies"
              onClick={() => setIsMobileMenuOpen(false)}
              className={`flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-300 ${
                isActive("/movies") 
                  ? "bg-gradient-to-r from-blue-500 to-indigo-600 text-white" 
                  : "text-gray-300 hover:text-white hover:bg-white/10"
              }`}
            >
              <i className="fas fa-film"></i>
              <span className="font-medium">Films</span>
            </Link>

            <Link 
              to="/series"
              onClick={() => setIsMobileMenuOpen(false)}
              className={`flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-300 ${
                isActive("/series") 
                  ? "bg-gradient-to-r from-purple-500 to-pink-600 text-white" 
                  : "text-gray-300 hover:text-white hover:bg-white/10"
              }`}
            >
              <i className="fas fa-tv"></i>
              <span className="font-medium">Séries</span>
            </Link>

           
          </div>
        </div>
      </nav>
    </header>
  );
}



