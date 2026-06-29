import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';
import productsData from '../data/products.json';
import { useCart } from '../context/CartContext.jsx';
import { useAuth } from '../context/AuthContext.jsx';

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, getDiscountedPrice } = useCart();
  const { isLoggedIn } = useAuth();

  // Find the product in the local data matching the ID
  const product = productsData.find((p) => p.id === parseInt(id));

  // State for quantity and active thumbnail filter
  const [quantity, setQuantity] = useState(1);
  const [activeImgIndex, setActiveImgIndex] = useState(0);
  const [cartAlert, setCartAlert] = useState(null);

  // Scroll to top on page load
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col text-gray-900 font-sans">
        <Navbar onSearch={() => {}} />
        <div className="flex-1 max-w-md mx-auto flex flex-col items-center justify-center p-6 text-center">
          <span className="text-5xl mb-4">🔍</span>
          <h2 className="text-2xl font-black text-gray-900 mb-2">Product Not Found</h2>
          <p className="text-gray-500 mb-6">The product you are looking for does not exist in our catalog.</p>
          <button 
            onClick={() => navigate('/home')}
            className="bg-[#FF9900] hover:bg-[#e68a00] text-black font-extrabold px-6 py-2.5 rounded-xl shadow-md transition duration-200"
          >
            Return to Home
          </button>
        </div>
        <Footer />
      </div>
    );
  }

  const { name, brand, rating, reviewsCount, price, discount, deliveryText, stockStatus, description, features, image } = product;
  
  // Calculate pricing using CartContext utility
  const discountedPrice = getDiscountedPrice(product);
  const totalTax = (discountedPrice * 0.18).toLocaleString('en-IN', { maximumFractionDigits: 2 }); // 18% GST estimate

  // Generate 4 camera angle/color thumbnails from the single image using Tailwind CSS filters
  const imagesList = [
    { name: "Main Angle", filterClass: "" },
    { name: "Side View", filterClass: "hue-rotate-15 saturate-125" },
    { name: "Detail Zoom", filterClass: "hue-rotate-60 contrast-125" },
    { name: "Lifestyle", filterClass: "brightness-95 sepia-[20%]" }
  ];

  // Render rating stars
  const renderStars = (val) => {
    const fullStars = Math.round(val);
    return (
      <div className="flex items-center text-amber-400 text-sm">
        {"★".repeat(fullStars)}{"☆".repeat(5 - fullStars)}
        <span className="ml-2 font-bold text-gray-600 font-mono">({val} / 5)</span>
      </div>
    );
  };

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setCartAlert(`Added ${quantity} x ${name} to your K-Kart!`);
    setTimeout(() => {
      setCartAlert(null);
    }, 4000);
  };

  const handleBuyNow = () => {
    addToCart(product, quantity);
    if (isLoggedIn()) {
      navigate('/delivery-address');
    } else {
      // Prompt login, with redirect back to /delivery-address
      navigate('/login', { state: { from: '/delivery-address' } });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col text-gray-900 font-sans">
      <Navbar onSearch={() => {}} />

      {/* Floating success banner */}
      {cartAlert && (
        <div className="fixed top-6 right-6 z-50 bg-[#131921] border-l-4 border-[#FF9900] text-white px-5 py-4 rounded-xl shadow-2xl animate-fade-in-up flex items-center space-x-3 max-w-sm">
          <span className="text-[#FF9900] text-lg">🛒</span>
          <div>
            <h5 className="font-bold text-xs">Success!</h5>
            <p className="text-[11px] text-gray-300 mt-0.5">{cartAlert}</p>
          </div>
        </div>
      )}

      {/* Breadcrumb Navigation */}
      <div className="max-w-7xl w-full mx-auto px-4 md:px-8 pt-4">
        <div className="flex items-center space-x-2 text-xs text-gray-500 font-medium">
          <span className="hover:text-gray-800 cursor-pointer" onClick={() => navigate('/home')}>Home</span>
          <span>/</span>
          <span className="hover:text-gray-800 cursor-pointer" onClick={() => navigate('/home')}>Products</span>
          <span>/</span>
          <span className="text-gray-800 font-bold truncate">{name}</span>
        </div>
      </div>

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 md:px-8 py-6">
        <div className="bg-white rounded-3xl border border-gray-100 shadow-xl overflow-hidden p-6 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Image Area */}
          <div className="lg:col-span-5 flex flex-col space-y-4">
            {/* Large Product Image Frame */}
            <div className="relative bg-gray-50 rounded-2xl overflow-hidden border border-gray-100 flex items-center justify-center h-[340px] md:h-[450px]">
              <img 
                src={image} 
                alt={name} 
                className={`w-full h-full object-cover transition-all duration-300 ${imagesList[activeImgIndex].filterClass}`}
              />
              {discount > 0 && (
                <span className="absolute top-4 left-4 bg-red-500 text-white text-xs font-black tracking-wider uppercase px-3 py-1.5 rounded-full shadow-md">
                  {discount}% SPECIAL OFF
                </span>
              )}
            </div>

            {/* Thumbnail Selection Grid */}
            <div className="grid grid-cols-4 gap-3">
              {imagesList.map((item, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImgIndex(idx)}
                  className={`relative rounded-xl overflow-hidden h-16 md:h-20 bg-gray-50 border-2 transition-all ${
                    idx === activeImgIndex 
                      ? "border-[#FF9900] ring-2 ring-[#FF9900]/15" 
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  <img 
                    src={image} 
                    alt={`Thumbnail ${idx}`} 
                    className={`w-full h-full object-cover ${item.filterClass}`}
                  />
                  <div className="absolute inset-0 bg-black/5 hover:bg-transparent transition duration-200"></div>
                </button>
              ))}
            </div>
          </div>

          {/* Middle Column: Details Area */}
          <div className="lg:col-span-4 space-y-6">
            <div className="space-y-2">
              <span className="bg-gray-100 text-gray-800 text-[10px] font-extrabold uppercase tracking-widest px-2.5 py-1 rounded-md">
                Brand: {brand}
              </span>
              <h2 className="text-xl md:text-2xl font-black text-gray-900 leading-tight pt-1">
                {name}
              </h2>
              <div className="flex items-center space-x-3">
                {renderStars(rating)}
                <span className="text-xs font-bold text-blue-600 hover:underline cursor-pointer">
                  {reviewsCount} reviews
                </span>
              </div>
            </div>

            <hr className="border-gray-100" />

            {/* Price Details */}
            <div className="space-y-1">
              <div className="flex items-baseline space-x-3">
                <span className="text-3xl font-black text-gray-900 font-mono">₹{discountedPrice.toLocaleString('en-IN')}</span>
                {discount > 0 && (
                  <span className="text-lg text-gray-400 line-through font-mono">₹{price.toLocaleString('en-IN')}</span>
                )}
              </div>
              <p className="text-xs text-gray-500 font-bold tracking-wide text-emerald-600">
                Inclusive of all GST & local taxes (Estimated GST: ₹{totalTax})
              </p>
            </div>

            {/* Description */}
            <div className="space-y-2">
              <h5 className="font-bold text-gray-900 text-sm">Product Description</h5>
              <p className="text-xs text-gray-600 leading-relaxed font-light">
                {description}
              </p>
            </div>

            {/* Key Features */}
            <div className="space-y-3">
              <h5 className="font-bold text-gray-900 text-sm">Key Features</h5>
              <ul className="space-y-2">
                {features.map((feature, index) => (
                  <li key={index} className="flex items-start text-xs text-gray-700">
                    <span className="text-[#FF9900] mr-2">✔</span>
                    <span className="font-medium">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Column: Checkout Purchase Box */}
          <div className="lg:col-span-3 bg-gray-50 rounded-2xl border border-gray-100 p-6 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              {/* Delivery Info */}
              <div className="space-y-1">
                <h5 className="text-xs font-black text-gray-800 uppercase tracking-wider">Delivery Details</h5>
                <p className="text-xs text-gray-600 font-medium">🚚 {deliveryText}</p>
                <p className="text-[10px] text-gray-400">Order within 4 hrs to lock this delivery speed.</p>
              </div>

              <hr className="border-gray-200/50" />

              {/* Stock Status */}
              <div className="space-y-1">
                <h5 className="text-xs font-black text-gray-800 uppercase tracking-wider">Stock Status</h5>
                <p className={`text-xs font-bold ${
                  stockStatus.includes('Only') ? 'text-red-500 animate-pulse' : 'text-emerald-600'
                }`}>
                  ● {stockStatus}
                </p>
              </div>

              <hr className="border-gray-200/50" />

              {/* Quantity Selector */}
              <div className="flex items-center justify-between">
                <label htmlFor="quantity" className="text-xs font-bold text-gray-700">Quantity:</label>
                <select 
                  id="quantity" 
                  value={quantity}
                  onChange={(e) => setQuantity(parseInt(e.target.value))}
                  className="bg-white border border-gray-200 rounded-lg text-xs font-bold p-1.5 focus:outline-none focus:ring-1 focus:ring-[#FF9900]"
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                    <option key={num} value={num}>{num}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Call to Actions */}
            <div className="space-y-3 pt-4 border-t border-gray-200/50">
              <button 
                onClick={handleAddToCart}
                className="w-full bg-[#FF9900] hover:bg-[#e68a00] text-black font-extrabold text-xs py-3.5 px-6 rounded-xl shadow-md hover:shadow-lg transition duration-200 transform hover:-translate-y-0.5 active:translate-y-0"
              >
                Add to Cart
              </button>
              <button 
                onClick={handleBuyNow}
                className="w-full bg-white hover:bg-gray-150 border border-gray-300 text-gray-800 font-extrabold text-xs py-3.5 px-6 rounded-xl transition duration-200 hover:bg-gray-100"
              >
                Buy Now
              </button>
            </div>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
