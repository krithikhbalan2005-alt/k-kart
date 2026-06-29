import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { useCart } from '../context/CartContext.jsx';
import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';

export default function DeliveryAddress() {
  const navigate = useNavigate();
  const { isLoggedIn } = useAuth();
  const { cart } = useCart();

  // Redirect checks
  useEffect(() => {
    if (!isLoggedIn()) {
      navigate('/login', { state: { from: '/delivery-address' } });
    } else if (cart.length === 0) {
      navigate('/cart');
    }
  }, [isLoggedIn, cart.length, navigate]);

  // Form State
  const [formData, setFormData] = useState(() => {
    const saved = localStorage.getItem('kkart_checkout_address');
    return saved ? JSON.parse(saved) : {
      name: '',
      phone: '',
      address: '',
      city: '',
      state: '',
      pincode: '',
    };
  });

  const [error, setError] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError(null);

    // Basic validation
    const { name, phone, address, city, state, pincode } = formData;
    if (!name || !phone || !address || !city || !state || !pincode) {
      setError('All fields are required.');
      return;
    }
    if (phone.length < 10) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }
    if (pincode.length < 6) {
      setError('Please enter a valid 6-digit pincode.');
      return;
    }

    // Save to LocalStorage
    localStorage.setItem('kkart_checkout_address', JSON.stringify(formData));
    navigate('/payment');
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col text-gray-900 font-sans">
      <Navbar onSearch={() => {}} />

      {/* Checkout Steps Progress Bar */}
      <div className="bg-white border-b border-gray-150 py-4 shadow-sm select-none">
        <div className="max-w-xl mx-auto flex items-center justify-between px-4 sm:px-6">
          <div className="flex flex-col items-center">
            <span className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-[#131921] text-[#FF9900] text-[10px] sm:text-xs font-black flex items-center justify-center border-2 border-[#FF9900] shadow-md">
              1
            </span>
            <span className="text-[9px] sm:text-[10px] font-black text-gray-900 mt-1 uppercase">Address</span>
          </div>
          <div className="flex-1 h-0.5 bg-gray-200 mx-2 sm:mx-4"></div>
          <div className="flex flex-col items-center">
            <span className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-gray-100 text-gray-400 text-[10px] sm:text-xs font-bold flex items-center justify-center border border-gray-200">
              2
            </span>
            <span className="text-[9px] sm:text-[10px] font-bold text-gray-400 mt-1 uppercase">Payment</span>
          </div>
          <div className="flex-1 h-0.5 bg-gray-200 mx-2 sm:mx-4"></div>
          <div className="flex flex-col items-center">
            <span className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-gray-100 text-gray-400 text-[10px] sm:text-xs font-bold flex items-center justify-center border border-gray-200">
              3
            </span>
            <span className="text-[9px] sm:text-[10px] font-bold text-gray-400 mt-1 uppercase">Summary</span>
          </div>
        </div>
      </div>

      {/* Main Container */}
      <main className="flex-1 max-w-2xl w-full mx-auto px-4 py-6 sm:py-8">
        <div className="bg-white rounded-2xl sm:rounded-3xl border border-gray-100 shadow-xl overflow-hidden p-4 sm:p-8 space-y-6">
          <div className="space-y-1">
            <h2 className="text-2xl font-black text-gray-900 tracking-tight">Delivery Address</h2>
            <p className="text-xs text-gray-400 font-medium">Please specify where we should ship your items</p>
          </div>

          {error && (
            <div className="bg-red-50 text-red-600 border border-red-100/50 p-4 rounded-2xl text-xs font-bold flex items-center space-x-2 animate-pulse">
              <span>⚠️</span>
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            <div className="sm:col-span-2 space-y-1.5">
              <label htmlFor="name" className="text-xs font-bold text-gray-700">Receiver's Full Name</label>
              <input
                id="name"
                name="name"
                type="text"
                value={formData.name}
                onChange={handleChange}
                placeholder="First and last name"
                required
                className="w-full bg-gray-50 text-gray-900 px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#FF9900] focus:bg-white text-sm transition"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="phone" className="text-xs font-bold text-gray-700">Phone Number</label>
              <input
                id="phone"
                name="phone"
                type="tel"
                value={formData.phone}
                onChange={handleChange}
                placeholder="10-digit mobile number"
                required
                className="w-full bg-gray-50 text-gray-900 px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#FF9900] focus:bg-white text-sm transition"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="pincode" className="text-xs font-bold text-gray-700">Pincode</label>
              <input
                id="pincode"
                name="pincode"
                type="text"
                value={formData.pincode}
                onChange={handleChange}
                placeholder="6-digit PIN code"
                required
                className="w-full bg-gray-50 text-gray-900 px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#FF9900] focus:bg-white text-sm transition"
              />
            </div>

            <div className="sm:col-span-2 space-y-1.5">
              <label htmlFor="address" className="text-xs font-bold text-gray-700">Flat, House no., Building, Company, Apartment</label>
              <input
                id="address"
                name="address"
                type="text"
                value={formData.address}
                onChange={handleChange}
                placeholder="Street address, P.O. box, c/o"
                required
                className="w-full bg-gray-50 text-gray-900 px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#FF9900] focus:bg-white text-sm transition"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="city" className="text-xs font-bold text-gray-700">Town/City</label>
              <input
                id="city"
                name="city"
                type="text"
                value={formData.city}
                onChange={handleChange}
                placeholder="Enter city name"
                required
                className="w-full bg-gray-50 text-gray-900 px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#FF9900] focus:bg-white text-sm transition"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="state" className="text-xs font-bold text-gray-700">State</label>
              <input
                id="state"
                name="state"
                type="text"
                value={formData.state}
                onChange={handleChange}
                placeholder="Enter state"
                required
                className="w-full bg-gray-50 text-gray-900 px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#FF9900] focus:bg-white text-sm transition"
              />
            </div>

            <div className="sm:col-span-2 pt-4">
              <button
                type="submit"
                className="w-full bg-[#FF9900] hover:bg-[#e68a00] text-black font-extrabold text-xs py-3.5 px-6 rounded-xl shadow-md hover:shadow-lg transition duration-200 transform hover:-translate-y-0.5 active:translate-y-0"
              >
                Continue to Payment
              </button>
            </div>

          </form>
        </div>
      </main>

      <Footer />
    </div>
  );
}
