import React from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';

export default function OrderSuccess() {
  const navigate = useNavigate();

  // Retrieve the placed order details from localStorage key 'latestOrder'
  const saved = localStorage.getItem('latestOrder');
  const order = saved ? JSON.parse(saved) : null;

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col text-gray-900 font-sans">
      <Navbar onSearch={() => {}} />

      {/* Main Success Container */}
      <main className="flex-1 max-w-lg w-full mx-auto px-4 py-8 sm:py-16 flex flex-col items-center justify-center">
        {order ? (
          <div className="bg-white rounded-2xl sm:rounded-3xl border border-gray-100 shadow-2xl p-4 sm:p-8 text-center space-y-6 flex flex-col items-center w-full animate-fade-in">
            
            {/* Animated Success Checkmark Ring */}
            <div className="w-20 h-20 bg-emerald-50 text-emerald-500 border border-emerald-100 rounded-full flex items-center justify-center text-4xl shadow-inner animate-pulse select-none">
              ✓
            </div>

            <div className="space-y-2">
              <h2 className="text-2xl font-black text-gray-900 tracking-tight">Order Placed Successfully!</h2>
              <p className="text-xs text-gray-400 font-medium">Thank you for shopping with K-Kart. Your order has been processed.</p>
            </div>

            {/* Order Details box */}
            <div className="bg-gray-50 border border-gray-150 rounded-2xl p-5 w-full text-left space-y-3 font-semibold text-xs text-gray-600 font-mono">
              <div className="flex items-center justify-between font-sans">
                <span>Order ID:</span>
                <span className="font-mono text-gray-900 text-sm font-black">{order.orderId}</span>
              </div>
              <div className="flex items-center justify-between font-sans">
                <span>Estimated Delivery:</span>
                <span className="text-emerald-600 font-bold">{order.estimatedDeliveryDate}</span>
              </div>
              {order.totalAmount > 0 && (
                <div className="flex items-center justify-between border-t border-gray-250/20 pt-2.5 font-sans">
                  <span>Total Amount Paid:</span>
                  <span className="font-mono text-gray-900 font-black">₹{parseFloat(order.totalAmount).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                </div>
              )}
            </div>

            {/* Action buttons */}
            <div className="w-full space-y-3 pt-2">
              <button
                onClick={() => navigate('/home')}
                className="w-full bg-[#FF9900] hover:bg-[#e68a00] text-black font-extrabold text-xs py-3.5 px-6 rounded-xl shadow-md hover:shadow-lg transition duration-200 transform hover:-translate-y-0.5 active:translate-y-0"
              >
                Continue Shopping
              </button>
              <button
                onClick={() => navigate('/order-history')}
                className="w-full bg-white hover:bg-gray-50 border border-gray-200 text-gray-800 font-extrabold text-xs py-3.5 px-6 rounded-xl transition duration-200"
              >
                View Order History
              </button>
            </div>

          </div>
        ) : (
          <div className="bg-white rounded-2xl sm:rounded-3xl border border-gray-100 shadow-2xl p-4 sm:p-8 text-center space-y-6 flex flex-col items-center w-full animate-fade-in">
            {/* Warning Alert Ring */}
            <div className="w-20 h-20 bg-amber-50 text-amber-500 border border-amber-100 rounded-full flex items-center justify-center text-4xl shadow-inner animate-pulse select-none">
              ⚠️
            </div>

            <div className="space-y-2">
              <h2 className="text-2xl font-black text-gray-900 tracking-tight">No Recent Order Found</h2>
              <p className="text-xs text-gray-400 font-medium px-4">It seems you haven't placed an order recently, or your order details are no longer available in this session.</p>
            </div>

            {/* Action buttons */}
            <div className="w-full space-y-3 pt-2">
              <button
                onClick={() => navigate('/home')}
                className="w-full bg-[#FF9900] hover:bg-[#e68a00] text-black font-extrabold text-xs py-3.5 px-6 rounded-xl shadow-md hover:shadow-lg transition duration-200 transform hover:-translate-y-0.5 active:translate-y-0"
              >
                Go to Home
              </button>
              <button
                onClick={() => navigate('/order-history')}
                className="w-full bg-white hover:bg-gray-50 border border-gray-200 text-gray-800 font-extrabold text-xs py-3.5 px-6 rounded-xl transition duration-200"
              >
                View Order History
              </button>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
