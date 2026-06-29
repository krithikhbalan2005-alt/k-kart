import React from 'react';

export default function SearchBar({ onSearch, placeholder = "Search K-Kart..." }) {
  const handleChange = (e) => {
    if (onSearch) {
      onSearch(e.target.value);
    }
  };

  return (
    <div className="relative w-full max-w-xl flex items-center">
      <input
        type="text"
        onChange={handleChange}
        placeholder={placeholder}
        className="w-full bg-white text-gray-900 pl-4 pr-12 py-2 md:py-2.5 rounded-lg border border-transparent focus:outline-none focus:ring-2 focus:ring-[#FF9900] text-sm shadow-sm transition duration-200"
      />
      <button className="absolute right-1 top-1 bottom-1 px-4 bg-[#FF9900] hover:bg-[#e68a00] text-black rounded-md flex items-center justify-center transition duration-200">
        <svg 
          className="w-4 h-4" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="2.5" 
          viewBox="0 0 24 24" 
          xmlns="http://www.w3.org/2000/svg"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
        </svg>
      </button>
    </div>
  );
}
