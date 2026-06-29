import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';

export default function OrderHistory() {
  const navigate = useNavigate();
  const { currentUser, isLoggedIn } = useAuth();
  const [orders, setOrders] = useState([]);

  // Redirect checks
  useEffect(() => {
    if (!isLoggedIn()) {
      navigate('/login', { state: { from: '/order-history' } });
      return;
    }

    // Load and filter orders
    const saved = localStorage.getItem('orderHistory');
    if (saved) {
      const allOrders = JSON.parse(saved);
      // Filter by logged-in user email (allow legacy orders that don't have userEmail for compatibility)
      const userOrders = allOrders.filter(
        (order) => !order.userEmail || order.userEmail === currentUser.email
      );
      // Show newest orders first
      setOrders(userOrders.reverse());
    }
  }, [isLoggedIn, currentUser, navigate]);

  if (!currentUser) return null;

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col text-gray-900 font-sans">
      <Navbar onSearch={() => {}} />

      {/* Main Container */}
      <main className="flex-1 max-w-4xl w-full mx-auto px-4 py-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <h2 className="text-2xl md:text-3xl font-black text-gray-900 tracking-tight">Your Orders</h2>
          <button
            onClick={() => navigate('/home')}
            className="text-xs font-bold text-[#FF9900] hover:underline"
          >
            ← Continue Shopping
          </button>
        </div>

        {orders.length > 0 ? (
          <div className="space-y-6">
            {orders.map((order) => (
              <div 
                key={order.orderId}
                className="bg-white rounded-2xl sm:rounded-3xl border border-gray-100 shadow-xl overflow-hidden"
              >
                {/* Card Header (Meta Info Summary) */}
                <div className="bg-gray-50 border-b border-gray-100 p-4 sm:p-6 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 text-xs font-semibold text-gray-500">
                  <div>
                    <p className="uppercase text-[10px] tracking-wider text-gray-400">Order Placed</p>
                    <p className="text-gray-800 mt-1 font-sans">{order.orderDate}</p>
                  </div>
                  <div>
                    <p className="uppercase text-[10px] tracking-wider text-gray-400">Total Paid</p>
                    <p className="text-gray-800 font-mono mt-1 font-black">₹{parseFloat(order.totalAmount).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
                  </div>
                  <div>
                    <p className="uppercase text-[10px] tracking-wider text-gray-400">Ship To</p>
                    <p className="text-gray-800 mt-1 truncate font-sans">{order.address?.name || 'N/A'}</p>
                  </div>
                  <div className="text-right flex flex-col items-end">
                    <p className="uppercase text-[10px] tracking-wider text-gray-400">Order ID</p>
                    <p className="text-gray-800 font-mono mt-1 font-black">{order.orderId}</p>
                  </div>
                </div>

                {/* Card Body (Items Details) */}
                <div className="p-4 sm:p-6 space-y-6">
                  {/* Status Indicator */}
                  <div className="flex items-center space-x-2 text-xs font-bold">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping"></span>
                    <span className="text-emerald-600">● {order.status}</span>
                    <span className="text-gray-400 font-medium">— Estimated Delivery: {order.estimatedDeliveryDate}</span>
                  </div>

                  <hr className="border-gray-100" />

                  {/* Products list */}
                  <div className="space-y-4">
                    {order.products.map((item) => (
                      <div key={item.id} className="flex items-center justify-between gap-4">
                        <div className="flex items-center space-x-4">
                          <div className="w-16 h-16 bg-gray-50 rounded-xl overflow-hidden border border-gray-100 flex-shrink-0">
                            <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                          </div>
                          <div>
                            <h4 className="font-bold text-gray-900 text-sm line-clamp-1">{item.name}</h4>
                            <p className="text-[10px] text-gray-400 font-bold uppercase mt-0.5">{item.brand}</p>
                            <p className="text-xs text-gray-500 font-medium mt-1 font-sans">Quantity: {item.quantity}</p>
                          </div>
                        </div>
                        <span className="font-mono text-sm font-bold text-gray-800">
                          ₹{( (item.discount > 0 ? item.price * (1 - item.discount / 100) : item.price) * item.quantity ).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </span>
                      </div>
                    ))}
                  </div>

                  <hr className="border-gray-100" />

                  {/* Footer Meta: Payment & Address Summary */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1 text-xs font-medium text-gray-600 leading-relaxed font-semibold">
                    <div className="font-sans font-medium">
                      <h5 className="font-bold text-gray-900 text-xs mb-1 font-sans">Shipping Destination:</h5>
                      <p>{order.address?.address}</p>
                      <p>{order.address?.city}, {order.address?.state} - {order.address?.pincode}</p>
                    </div>
                    <div className="font-sans font-medium">
                      <h5 className="font-bold text-gray-900 text-xs mb-1 font-sans">Payment summary:</h5>
                      <p>Payment Method: {order.paymentMethod}</p>
                      <p>Status: Completed</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Empty History State */
          <div className="bg-white rounded-3xl border border-gray-150 shadow-xl overflow-hidden p-12 text-center flex flex-col items-center max-w-lg mx-auto space-y-6">
            <span className="text-6xl animate-bounce">📦</span>
            <div>
              <h3 className="text-xl font-black text-gray-900">No Orders Found</h3>
              <p className="text-xs text-gray-400 mt-2 max-w-xs leading-relaxed font-light">
                Looks like you haven't placed any orders yet. Browse our products and purchase items to see them here!
              </p>
            </div>
            <button
              onClick={() => navigate('/home')}
              className="bg-[#FF9900] hover:bg-[#e68a00] text-black font-extrabold text-xs px-8 py-3.5 rounded-xl shadow-md transition duration-200 transform hover:-translate-y-0.5 active:translate-y-0"
            >
              Continue Shopping
            </button>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
