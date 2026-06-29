import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import SearchBar from './SearchBar.jsx';
import { useCart } from '../context/CartContext.jsx';
import { useAuth } from '../context/AuthContext.jsx';

export default function Navbar({ onSearch }) {
  const navigate = useNavigate();
  const { getCartCount } = useCart();
  const { currentUser, logoutUser, isLoggedIn } = useAuth();
  
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [logoSrc, setLogoSrc] = useState(null);
  const [logoError, setLogoError] = useState(false);

  useEffect(() => {
    // Dynamic import to prevent build crash if logo file is missing
    import('../assets/k-kart-logo.jpeg')
      .then((res) => {
        setLogoSrc(res.default);
      })
      .catch(() => {
        setLogoError(true);
        console.log('Navbar: Logo image not found, using initials');
      });
  }, []);

  const handleProfileClick = () => {
    if (isLoggedIn()) {
      setDropdownOpen(!dropdownOpen);
    } else {
      navigate('/login');
    }
  };

  const handleLogout = () => {
    logoutUser();
    setDropdownOpen(false);
    navigate('/home');
  };

  return (
    <div className="flex flex-col w-full sticky top-0 z-50 shadow-md">
      {/* Primary Header Bar */}
      <nav className="bg-[#131921] text-white py-3 px-4 md:px-8 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 md:gap-4 border-b border-gray-800">
        
        {/* Top Row container for Mobile */}
        <div className="flex items-center justify-between w-full md:w-auto">
          {/* Brand Logo Image next to text */}
          <div 
            onClick={() => navigate('/home')}
            className="flex items-center space-x-3 cursor-pointer select-none group"
          >
            <div className="w-9 h-9 rounded-full border border-gray-700 overflow-hidden shadow-md bg-gray-800 flex items-center justify-center transition transform group-hover:scale-105">
              {!logoError && logoSrc ? (
                <img 
                  src={logoSrc} 
                  alt="K-Kart Logo" 
                  onError={() => setLogoError(true)}
                  className="w-full h-full object-cover scale-[1.05]" 
                />
              ) : (
                <span className="text-xs font-black text-[#FF9900] select-none">KK</span>
              )}
            </div>
            <span className="text-2xl font-black tracking-tight text-white">
              K<span className="text-[#FF9900] drop-shadow-[0_0_6px_rgba(255,153,0,0.4)]">-</span>Kart
            </span>
          </div>

          {/* Action Controls for Mobile (Visible on Mobile only) */}
          <div className="flex md:hidden items-center space-x-4">
            
            {/* User Account/Profile dropdown */}
            <div className="relative">
              <div 
                onClick={handleProfileClick}
                className="flex items-center space-x-2 group cursor-pointer select-none"
              >
                <div className="w-8 h-8 rounded-full bg-gray-800 border border-gray-700 flex items-center justify-center text-sm font-bold text-[#FF9900] group-hover:border-[#FF9900] transition duration-200">
                  {currentUser ? currentUser.name.charAt(0).toUpperCase() : "👤"}
                </div>
              </div>

              {/* Profile Dropdown menu */}
              {dropdownOpen && currentUser && (
                <div className="absolute right-0 mt-3 w-48 bg-white text-gray-900 rounded-2xl shadow-2xl border border-gray-100 py-2.5 z-50 animate-fade-in text-xs font-bold">
                  <div className="px-4 py-2 border-b border-gray-100">
                    <p className="text-gray-400 text-[10px] font-medium uppercase">Logged in as</p>
                    <p className="text-gray-900 truncate mt-0.5">{currentUser.email}</p>
                  </div>
                  <button 
                    onClick={() => { setDropdownOpen(false); navigate('/profile'); }}
                    className="w-full text-left px-4 py-2.5 hover:bg-gray-50 hover:text-[#FF9900] transition"
                  >
                    My Profile Details
                  </button>
                  <hr className="border-gray-100 my-1" />
                  <button 
                    onClick={handleLogout}
                    className="w-full text-left px-4 py-2.5 hover:bg-red-50 text-red-500 transition"
                  >
                    Sign Out
                  </button>
                </div>
              )}
            </div>

            {/* Cart Icon UI */}
            <div 
              onClick={() => navigate('/cart')}
              className="relative group cursor-pointer flex items-center space-x-2"
            >
              <div className="p-2 rounded-full bg-gray-800 border border-gray-700 group-hover:border-[#FF9900] text-xl transition duration-200 flex items-center justify-center">
                🛒
              </div>
              <span className="absolute -top-1 -right-1.5 bg-[#FF9900] text-black text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center border-2 border-[#131921] shadow-md animate-bounce">
                {getCartCount()}
              </span>
            </div>

          </div>
        </div>

        {/* Embedded Search Bar */}
        <div className="w-full md:flex-1 md:max-w-2xl mx-0 md:mx-8">
          <SearchBar onSearch={onSearch} placeholder="Search products, brands or categories..." />
        </div>

        {/* Action Controls for Desktop (Hidden on Mobile) */}
        <div className="hidden md:flex items-center space-x-6 justify-end">
          
          {/* User Account/Profile dropdown */}
          <div className="relative">
            <div 
              onClick={handleProfileClick}
              className="flex items-center space-x-2 group cursor-pointer select-none"
            >
              <div className="w-8 h-8 rounded-full bg-gray-800 border border-gray-700 flex items-center justify-center text-sm font-bold text-[#FF9900] group-hover:border-[#FF9900] transition duration-200">
                {currentUser ? currentUser.name.charAt(0).toUpperCase() : "👤"}
              </div>
              <div className="text-left hidden sm:block">
                <p className="text-[10px] text-gray-400 font-medium">
                  {currentUser ? `Hello, ${currentUser.name.split(' ')[0]}` : 'Hello, Sign In'}
                </p>
                <p className="text-xs font-bold text-gray-200 group-hover:text-[#FF9900] transition duration-200">
                  {currentUser ? 'Account & Profile' : 'Account & Lists'}
                </p>
              </div>
            </div>

            {/* Profile Dropdown menu */}
            {dropdownOpen && currentUser && (
              <div className="absolute right-0 mt-3 w-48 bg-white text-gray-900 rounded-2xl shadow-2xl border border-gray-100 py-2.5 z-50 animate-fade-in text-xs font-bold">
                <div className="px-4 py-2 border-b border-gray-100">
                  <p className="text-gray-400 text-[10px] font-medium uppercase">Logged in as</p>
                  <p className="text-gray-900 truncate mt-0.5">{currentUser.email}</p>
                </div>
                <button 
                  onClick={() => { setDropdownOpen(false); navigate('/profile'); }}
                  className="w-full text-left px-4 py-2.5 hover:bg-gray-50 hover:text-[#FF9900] transition"
                >
                  My Profile Details
                </button>
                <hr className="border-gray-100 my-1" />
                <button 
                  onClick={handleLogout}
                  className="w-full text-left px-4 py-2.5 hover:bg-red-50 text-red-500 transition"
                >
                  Sign Out
                </button>
              </div>
            )}
          </div>

          {/* Cart Icon UI */}
          <div 
            onClick={() => navigate('/cart')}
            className="relative group cursor-pointer flex items-center space-x-2"
          >
            <div className="p-2 rounded-full bg-gray-800 border border-gray-700 group-hover:border-[#FF9900] text-xl transition duration-200 flex items-center justify-center">
              🛒
            </div>
            <span className="absolute -top-1 -right-1.5 bg-[#FF9900] text-black text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center border-2 border-[#131921] shadow-md animate-bounce">
              {getCartCount()}
            </span>
            <div className="hidden sm:block">
              <p className="text-[10px] text-gray-400 font-medium">Your Cart</p>
              <p className="text-xs font-bold text-gray-200 group-hover:text-[#FF9900] transition duration-200">Cart</p>
            </div>
          </div>
        </div>
      </nav>

      {/* Secondary Menu Bar */}
      <div className="bg-[#232f3e] text-white px-4 md:px-8 py-2 flex items-center space-x-6 text-[11px] font-bold border-b border-gray-800/40">
        <Link to="/home" className="hover:text-[#FF9900] transition">Home</Link>
        <Link to="/cart" className="hover:text-[#FF9900] transition">Cart</Link>
        <Link to="/order-history" className="hover:text-[#FF9900] transition">Your Orders</Link>
        {isLoggedIn() && (
          <Link to="/profile" className="hover:text-[#FF9900] transition">Profile</Link>
        )}
      </div>
    </div>
  );
}
