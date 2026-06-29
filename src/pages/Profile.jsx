import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';

export default function Profile() {
  const navigate = useNavigate();
  const { currentUser, logoutUser, isLoggedIn } = useAuth();

  const [savedAddress, setSavedAddress] = useState(null);
  const [ordersCount, setOrdersCount] = useState(0);

  // Redirect to login if user is not authenticated
  useEffect(() => {
    if (!isLoggedIn()) {
      navigate('/login', { state: { from: '/profile' } });
    }

    // Load saved address
    const savedAddr = localStorage.getItem('kkart_checkout_address');
    if (savedAddr) {
      setSavedAddress(JSON.parse(savedAddr));
    }

    // Load order count
    const savedHistory = localStorage.getItem('orderHistory');
    if (savedHistory && currentUser) {
      const allOrders = JSON.parse(savedHistory);
      const userOrders = allOrders.filter(
        (o) => !o.userEmail || o.userEmail === currentUser.email
      );
      setOrdersCount(userOrders.length);
    }
  }, [currentUser, navigate, isLoggedIn]);

  if (!currentUser) return null;

  const handleLogout = () => {
    logoutUser();
    navigate('/home');
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col text-gray-900 font-sans">
      <Navbar onSearch={() => {}} />

      {/* Main Container */}
      <main className="flex-1 max-w-4xl w-full mx-auto px-4 py-6 sm:py-12">
        <div className="bg-white rounded-2xl sm:rounded-3xl border border-gray-100 shadow-2xl overflow-hidden p-4 sm:p-8 space-y-8">
          
          {/* Header Row */}
          <div className="flex flex-col sm:flex-row items-center sm:justify-between gap-4 border-b border-gray-100 pb-6 text-center sm:text-left">
            <div className="flex flex-col sm:flex-row items-center space-y-3 sm:space-y-0 sm:space-x-4">
              <div className="w-16 h-16 rounded-full bg-[#131921] border-2 border-[#FF9900] flex items-center justify-center text-2xl font-black text-[#FF9900] shadow-md select-none">
                {currentUser.name.charAt(0).toUpperCase()}
              </div>
              <div>
                <h2 className="text-xl md:text-2xl font-black text-gray-900 tracking-tight">{currentUser.name}</h2>
                <p className="text-xs text-gray-400 font-medium">K-Kart Premium Member</p>
              </div>
            </div>
            <button 
              onClick={handleLogout}
              className="bg-red-50 hover:bg-red-100 text-red-500 font-bold text-xs px-5 py-2.5 rounded-xl transition"
            >
              Sign Out Account
            </button>
          </div>

          {/* Quick links & count summary boxes */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div 
              onClick={() => navigate('/order-history')}
              className="bg-gray-50 hover:bg-gray-100/75 border border-gray-100 p-5 rounded-2xl cursor-pointer text-center space-y-1.5 transition"
            >
              <span className="text-2xl">📦</span>
              <h4 className="font-extrabold text-xs text-gray-505 uppercase tracking-wider">My Orders</h4>
              <p className="text-2xl font-black text-[#FF9900] font-mono">{ordersCount}</p>
            </div>
            
            <div 
              onClick={() => navigate('/cart')}
              className="bg-gray-50 hover:bg-gray-100/75 border border-gray-100 p-5 rounded-2xl cursor-pointer text-center space-y-1.5 transition"
            >
              <span className="text-2xl">🛒</span>
              <h4 className="font-extrabold text-xs text-gray-505 uppercase tracking-wider">My Cart</h4>
              <p className="text-xs text-blue-600 font-bold hover:underline mt-2">View Cart Items</p>
            </div>

            <div 
              onClick={() => navigate('/home')}
              className="bg-gray-50 hover:bg-gray-100/75 border border-gray-100 p-5 rounded-2xl cursor-pointer text-center space-y-1.5 transition"
            >
              <span className="text-2xl">🛍️</span>
              <h4 className="font-extrabold text-xs text-gray-505 uppercase tracking-wider">Continue Shopping</h4>
              <p className="text-xs text-blue-600 font-bold hover:underline mt-2">Browse Store</p>
            </div>
          </div>

          {/* User profile data fields */}
          <div className="space-y-4">
            <h3 className="text-sm font-black text-gray-900 uppercase tracking-wider">Personal Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1">
                <span className="text-[10px] font-black text-gray-400 uppercase tracking-wider">Full Name</span>
                <p className="bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-xs font-bold text-gray-800">
                  {currentUser.name}
                </p>
              </div>
              
              <div className="space-y-1">
                <span className="text-[10px] font-black text-gray-400 uppercase tracking-wider">Email Address</span>
                <p className="bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-xs font-bold text-gray-800">
                  {currentUser.email}
                </p>
              </div>

              <div className="space-y-1">
                <span className="text-[10px] font-black text-gray-400 uppercase tracking-wider">Mobile Number</span>
                <p className="bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-xs font-bold text-gray-800">
                  {currentUser.phone}
                </p>
              </div>
            </div>
          </div>

          {/* Saved Delivery address review */}
          <div className="space-y-4 pt-2">
            <h3 className="text-sm font-black text-gray-900 uppercase tracking-wider">Default Shipping Address</h3>
            {savedAddress ? (
              <div className="bg-gray-50 border border-gray-100 rounded-2xl p-5 text-xs text-gray-600 font-medium space-y-1 relative">
                <button 
                  onClick={() => navigate('/delivery-address')} 
                  className="absolute top-4 right-4 text-xs font-bold text-blue-600 hover:underline"
                >
                  Edit
                </button>
                <p className="font-bold text-gray-900">{savedAddress.name}</p>
                <p>{savedAddress.address}</p>
                <p>{savedAddress.city}, {savedAddress.state} - {savedAddress.pincode}</p>
                <p className="pt-1">📞 {savedAddress.phone}</p>
              </div>
            ) : (
              <div className="border-2 border-dashed border-gray-250 rounded-2xl p-6 text-center text-xs text-gray-400 font-semibold">
                No delivery address saved yet.{' '}
                <button 
                  onClick={() => navigate('/delivery-address')}
                  className="text-[#FF9900] hover:underline font-bold ml-1"
                >
                  Add Now
                </button>
              </div>
            )}
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
