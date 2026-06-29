import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { useCart } from '../context/CartContext.jsx';
import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';

export default function Payment() {
  const navigate = useNavigate();
  const { isLoggedIn } = useAuth();
  const { cart } = useCart();

  // Redirect checks
  useEffect(() => {
    if (!isLoggedIn()) {
      navigate('/login', { state: { from: '/payment' } });
    } else if (cart.length === 0) {
      navigate('/cart');
    }
  }, [isLoggedIn, cart.length, navigate]);

  const paymentOptions = [
    { id: 'gpay', name: 'Google Pay', icon: '📱', description: 'Pay secure via GPay UPI' },
    { id: 'phonepe', name: 'PhonePe', icon: '📲', description: 'Pay secure via PhonePe UPI' },
    { id: 'paytm', name: 'Paytm', icon: '👛', description: 'Pay secure via Paytm Wallet/UPI' },
    { id: 'upi', name: 'Other UPI ID', icon: '🌐', description: 'Enter any virtual payment address' },
    { id: 'credit', name: 'Credit Card', icon: '💳', description: 'Visa, Mastercard, RuPay' },
    { id: 'debit', name: 'Debit Card', icon: '🏦', description: 'All major banking cards supported' },
    { id: 'cod', name: 'Cash on Delivery', icon: '💵', description: 'Pay with cash at your doorstep' },
  ];

  const [selected, setSelected] = useState(() => {
    return localStorage.getItem('kkart_checkout_payment') || 'gpay';
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    localStorage.setItem('kkart_checkout_payment', selected);
    navigate('/order-summary');
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col text-gray-900 font-sans">
      <Navbar onSearch={() => {}} />

      {/* Checkout Steps Progress Bar */}
      <div className="bg-white border-b border-gray-150 py-4 shadow-sm select-none">
        <div className="max-w-xl mx-auto flex items-center justify-between px-4 sm:px-6">
          <div className="flex flex-col items-center">
            <span className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-gray-150 text-gray-600 text-[10px] sm:text-xs font-bold flex items-center justify-center border border-gray-200">
              1
            </span>
            <span className="text-[9px] sm:text-[10px] font-bold text-gray-505 mt-1 uppercase">Address</span>
          </div>
          <div className="flex-1 h-0.5 bg-gray-200 mx-2 sm:mx-4"></div>
          <div className="flex flex-col items-center">
            <span className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-[#131921] text-[#FF9900] text-[10px] sm:text-xs font-black flex items-center justify-center border-2 border-[#FF9900] shadow-md">
              2
            </span>
            <span className="text-[9px] sm:text-[10px] font-black text-gray-900 mt-1 uppercase">Payment</span>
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
      <main className="flex-1 max-w-xl w-full mx-auto px-4 py-6 sm:py-8">
        <div className="bg-white rounded-2xl sm:rounded-3xl border border-gray-100 shadow-xl overflow-hidden p-4 sm:p-8 space-y-6">
          <div className="space-y-1">
            <h2 className="text-2xl font-black text-gray-900 tracking-tight">Select Payment Method</h2>
            <p className="text-xs text-gray-400 font-medium">Choose a preferred secure option below to place order</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-3">
              {paymentOptions.map((opt) => (
                <div
                  key={opt.id}
                  onClick={() => setSelected(opt.id)}
                  className={`flex items-center justify-between p-4 rounded-2xl border-2 cursor-pointer transition transform hover:scale-[1.01] ${
                    selected === opt.id
                      ? "bg-gray-50/50 border-[#FF9900] shadow-md"
                      : "bg-white border-gray-100 hover:border-gray-200"
                  }`}
                >
                  <div className="flex items-center space-x-4">
                    <span className="text-2xl bg-gray-100 p-2 rounded-xl">{opt.icon}</span>
                    <div className="text-left">
                      <h4 className="font-bold text-sm text-gray-900">{opt.name}</h4>
                      <p className="text-[10px] text-gray-400 mt-0.5">{opt.description}</p>
                    </div>
                  </div>
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                    selected === opt.id ? "border-[#FF9900]" : "border-gray-300"
                  }`}>
                    {selected === opt.id && (
                      <div className="w-2.5 h-2.5 rounded-full bg-[#FF9900]"></div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-4">
              <button
                type="submit"
                className="w-full bg-[#FF9900] hover:bg-[#e68a00] text-black font-extrabold text-xs py-3.5 px-6 rounded-xl shadow-md hover:shadow-lg transition duration-200 transform hover:-translate-y-0.5 active:translate-y-0"
              >
                Continue to Order Summary
              </button>
            </div>
          </form>
        </div>
      </main>

      <Footer />
    </div>
  );
}
