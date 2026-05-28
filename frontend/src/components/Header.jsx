import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CircleUser } from 'lucide-react';

const Header = () => {
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const navigationLinks = [
    { path: '/', label: 'Home' },
    { path: '/foodhubs', label: 'Foodhubs' },
    { path: '/donate', label: 'Donate' },
    { path: '/newsfeed', label: 'Newsfeed' },
    { path: '/contact', label: 'Contact' }
  ];

  return (
    <header className="bg-white shadow-lg fixed top-0 w-full z-50">
      <div className="container mx-auto px-4 lg:px-8 py-3 max-w-7xl">
        <div className="flex items-center justify-between">
          {/* Logo and Brand */}
          <div 
            onClick={() => navigate("/")} 
            className="flex items-center space-x-3 cursor-pointer group"
          >
            <div className="w-12 h-12 overflow-hidden transition-transform group-hover:scale-105">
              <img 
                src="https://res.cloudinary.com/dndqpr3wv/image/upload/v1736595037/gk88fcoqol5tahx8cius.png"
                alt="Logo" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="hidden sm:block">
              <h1 className="font-bold text-xl text-gray-800">FoodShareHub</h1>
              <p className="text-sm font-semibold text-gray-600">Share a Meal, Spread the Love</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navigationLinks.map(({ path, label }) => (
              <button
                key={path}
                onClick={() => navigate(path)}
                className="text-gray-700 hover:text-red-400 font-semibold transition-colors duration-200"
              >
                {label}
              </button>
            ))}
            <button
              onClick={() => navigate("/login")}
              className="flex items-center space-x-2 text-blue-700 hover:text-blue-900 transition-colors duration-200"
            >
              <CircleUser className="w-5 h-5" />
              <span className="font-bold">Login</span>
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors duration-200"
            aria-label="Toggle menu"
          >
            <svg 
              className="w-6 h-6 text-gray-600" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              {isMenuOpen ? (
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth="2" 
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth="2" 
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        <div className={`lg:hidden ${isMenuOpen ? 'block' : 'hidden'}`}>
          <nav className="mt-4 pb-4 space-y-2">
            {navigationLinks.map(({ path, label }) => (
              <button
                key={path}
                onClick={() => {
                  navigate(path);
                  setIsMenuOpen(false);
                }}
                className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors duration-200 font-bold"
              >
                {label}
              </button>
            ))}
            <button
              onClick={() => {
                navigate("/login");
                setIsMenuOpen(false);
              }}
              className="flex items-center space-x-2 w-full px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors duration-200"
            >
              <CircleUser className="w-5 h-5" />
              <span className="font-bold color-blue-600">Login</span>
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;