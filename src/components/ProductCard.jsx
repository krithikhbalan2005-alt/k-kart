import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';

export default function ProductCard({ product }) {
  const navigate = useNavigate();
  const { addToCart, getDiscountedPrice } = useCart();
  const { id, name, brand, rating, price, discount, deliveryText, image } = product;

  const [buttonText, setButtonText] = useState("Add to Cart");

  // Calculate discounted price
  const discountedPrice = getDiscountedPrice(product).toLocaleString('en-IN');

  const handleCardClick = () => {
    navigate(`/product/${id}`);
  };

  const handleAddToCart = (e) => {
    e.stopPropagation(); // Prevent navigating to details page
    addToCart(product, 1);
    
    // Quick success animation visual feedback
    setButtonText("Added! ✓");
    setTimeout(() => {
      setButtonText("Add to Cart");
    }, 2000);
  };

  // Render rating stars
  const renderStars = (val) => {
    const fullStars = Math.round(val);
    return (
      <div className="flex items-center text-amber-400 text-[10px] sm:text-xs">
        <span className="tracking-tighter">{"★".repeat(fullStars)}{"☆".repeat(5 - fullStars)}</span>
        <span className="ml-1 font-bold text-gray-500 font-mono">({val})</span>
      </div>
    );
  };

  return (
    <div 
      onClick={handleCardClick}
      className="bg-white rounded-xl sm:rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1.5 cursor-pointer overflow-hidden flex flex-col group animate-fade-in"
    >
      {/* Product Image */}
      <div className="relative overflow-hidden bg-gray-100 h-32 sm:h-48 md:h-52 flex items-center justify-center select-none">
        <img 
          src={image} 
          alt={name} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {discount > 0 && (
          <span className="absolute top-2 left-2 bg-red-500 text-white text-[8px] sm:text-[10px] font-black tracking-wider uppercase px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full shadow-md">
            {discount}% OFF
          </span>
        )}
      </div>

      {/* Product Details */}
      <div className="p-3 sm:p-4 flex-1 flex flex-col space-y-1.5 sm:space-y-2">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-[10px] sm:text-xs text-gray-400 font-medium">
          <span className="truncate">{brand}</span>
          {renderStars(rating)}
        </div>

        <h4 className="font-bold text-gray-900 text-xs sm:text-sm line-clamp-2 leading-snug group-hover:text-[#FF9900] transition duration-200">
          {name}
        </h4>

        {/* Pricing Info */}
        <div className="pt-0.5 sm:pt-1 flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5">
          <span className="text-sm sm:text-lg font-black text-gray-900 font-mono">
            ₹{discountedPrice}
          </span>
          {discount > 0 && (
            <span className="text-[10px] sm:text-xs text-gray-400 line-through font-mono">
              ₹{price.toLocaleString('en-IN')}
            </span>
          )}
        </div>

        {/* Delivery text */}
        <p className="text-[9px] sm:text-[11px] font-semibold text-emerald-600 tracking-wide">
          ✓ {deliveryText}
        </p>

        {/* Add to Cart Button */}
        <div className="pt-2 sm:pt-3 mt-auto">
          <button 
            onClick={handleAddToCart}
            className={`w-full text-black font-extrabold text-[10px] sm:text-xs py-2 sm:py-2.5 px-3 sm:px-4 rounded-lg sm:rounded-xl shadow-md transition duration-200 transform hover:-translate-y-0.5 active:translate-y-0 ${
              buttonText.includes('Added') 
                ? "bg-emerald-500 text-white hover:bg-emerald-600" 
                : "bg-[#FF9900] hover:bg-[#e68a00]"
            }`}
          >
            {buttonText}
          </button>
        </div>
      </div>
    </div>
  );
}
