import React from 'react';
import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#131921] text-white flex flex-col items-center justify-center p-4">
      <div className="text-center space-y-6 max-w-md">
        <h1 className="text-9xl font-black text-[#FF9900] tracking-widest animate-bounce">404</h1>
        <h2 className="text-2xl font-bold">Oops! Page Not Found</h2>
        <p className="text-gray-400">
          The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
        </p>
        <Link 
          to="/home" 
          className="inline-block bg-[#FF9900] hover:bg-[#e68a00] text-black font-bold px-8 py-3 rounded-lg transition-all duration-300 shadow-lg transform hover:-translate-y-1"
        >
          Go Back Home
        </Link>
      </div>
    </div>
  );
}
