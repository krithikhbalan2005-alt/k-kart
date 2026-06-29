import React from 'react';

export default function CategoryCard({ name, icon, isActive, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center space-x-3 px-5 py-3 rounded-xl border font-bold text-sm tracking-wide transition-all duration-300 transform hover:-translate-y-0.5 shadow-sm hover:shadow-md ${
        isActive
          ? "bg-[#131921] border-[#FF9900] text-white ring-2 ring-[#FF9900]/20"
          : "bg-white border-gray-200 text-gray-700 hover:border-gray-300 hover:bg-gray-50"
      }`}
    >
      <span className="text-xl">{icon}</span>
      <span className={isActive ? "text-[#FF9900]" : "text-gray-800"}>
        {name}
      </span>
    </button>
  );
}
