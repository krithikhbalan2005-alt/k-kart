import React, { useState } from 'react';
import Navbar from '../components/Navbar.jsx';
import Banner from '../components/Banner.jsx';
import CategoryCard from '../components/CategoryCard.jsx';
import ProductCard from '../components/ProductCard.jsx';
import Footer from '../components/Footer.jsx';
import productsData from '../data/products.json';

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  // Hardcoded list of categories matching products.json
  const categoriesList = [
    { name: 'All', icon: '🛍️' },
    { name: 'Electronics', icon: '💻' },
    { name: 'Fashion', icon: '👕' },
    { name: 'Home & Kitchen', icon: '🍳' },
    { name: 'Sports', icon: '⚽' },
  ];

  // Filter products based on search query and category
  const filteredProducts = productsData.filter((product) => {
    const matchesCategory = activeCategory === 'All' || product.category === activeCategory;
    const matchesSearch = 
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
      product.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col text-gray-900 font-sans font-medium">
      {/* Navbar carrying the Search state down */}
      <Navbar onSearch={setSearchQuery} />

      {/* Main content container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 md:px-8 py-6 space-y-8">
        
        {/* Banner Section */}
        <Banner />

        {/* Categories Section */}
        <div className="space-y-4">
          <h3 className="text-lg font-black text-gray-900 tracking-tight">Browse Categories</h3>
          <div className="flex items-center space-x-3 overflow-x-auto pb-2 scrollbar-none">
            {categoriesList.map((cat, index) => (
              <CategoryCard
                key={index}
                name={cat.name}
                icon={cat.icon}
                isActive={activeCategory === cat.name}
                onClick={() => setActiveCategory(cat.name)}
              />
            ))}
          </div>
        </div>

        {/* Product Grid Section */}
        <div className="space-y-6">
          <div className="flex items-center justify-between border-b border-gray-200 pb-3">
            <h3 className="text-xl font-black text-gray-900 tracking-tight">
              {activeCategory === 'All' ? 'Trending Products' : `${activeCategory} Collection`}
            </h3>
            <span className="text-xs font-bold font-mono text-gray-500 tracking-wider bg-gray-200 px-3 py-1 rounded-full uppercase">
              {filteredProducts.length} Results
            </span>
          </div>

          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-16 text-center bg-white rounded-2xl border border-gray-100 shadow-sm p-8 space-y-4">
              <span className="text-4xl">🔍</span>
              <div>
                <h4 className="text-lg font-bold text-gray-900">No products found</h4>
                <p className="text-xs text-gray-400 mt-1 max-w-xs font-light">
                  We couldn't find anything matching your search. Try checking your spelling or selecting a different category.
                </p>
              </div>
              <button 
                onClick={() => { setSearchQuery(''); setActiveCategory('All'); }}
                className="bg-[#131921] hover:bg-gray-800 text-white font-bold text-xs px-5 py-2.5 rounded-xl shadow transition"
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </main>

      {/* Footer component */}
      <Footer />
    </div>
  );
}
