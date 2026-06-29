import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';

export default function Cart() {
  const navigate = useNavigate();
  const { isLoggedIn } = useAuth();
  const { 
    cart, 
    removeFromCart, 
    updateQuantity, 
    clearCart,
    getDiscountedPrice, 
    getSubtotal, 
    getGST, 
    getDeliveryCharge, 
    getGrandTotal 
  } = useCart();

  const handleCheckout = () => {
    if (isLoggedIn()) {
      navigate('/delivery-address');
    } else {
      // Navigate to login page, saving target checkout page in location state
      navigate('/login', { state: { from: '/delivery-address' } });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col text-gray-900 font-sans">
      <Navbar onSearch={() => {}} />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 md:px-8 py-8">
        <h2 className="text-2xl md:text-3xl font-black text-gray-900 tracking-tight mb-8">
          Shopping Cart
        </h2>

        {cart.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Section: Cart Items List */}
            <div className="lg:col-span-8 bg-white rounded-3xl border border-gray-100 shadow-xl overflow-hidden p-6 md:p-8 space-y-6">
              <div className="flex items-center justify-between border-b border-gray-100 pb-4">
                <span className="text-xs font-bold text-gray-400 uppercase">Product Details</span>
                <button 
                  onClick={clearCart}
                  className="text-xs font-bold text-red-500 hover:text-red-600 hover:underline"
                >
                  Clear All Items
                </button>
              </div>

              <div className="divide-y divide-gray-100">
                {cart.map((item) => {
                  const finalPrice = getDiscountedPrice(item);
                  return (
                    <div key={item.id} className="py-6 first:pt-0 last:pb-0 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                      {/* Product details thumbnail & info */}
                      <div className="flex items-center space-x-4 flex-1">
                        <div 
                          onClick={() => navigate(`/product/${item.id}`)}
                          className="w-20 h-20 bg-gray-50 rounded-xl overflow-hidden border border-gray-100 flex-shrink-0 cursor-pointer hover:opacity-90 transition"
                        >
                          <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                        </div>
                        <div>
                          <h4 
                            onClick={() => navigate(`/product/${item.id}`)}
                            className="font-bold text-gray-900 text-sm hover:text-[#FF9900] cursor-pointer line-clamp-2 leading-snug"
                          >
                            {item.name}
                          </h4>
                          <p className="text-[10px] font-bold text-gray-400 uppercase mt-0.5">{item.brand}</p>
                          <p className="text-[10px] font-bold text-emerald-600 mt-1">✓ {item.deliveryText}</p>
                        </div>
                      </div>

                      {/* Quantity Selector and Price column */}
                      <div className="flex items-center justify-between sm:justify-end w-full sm:w-auto gap-6 border-t border-gray-100 pt-3 sm:border-t-0 sm:pt-0">
                        {/* Quantity adjust buttons */}
                        <div className="flex items-center bg-gray-100 rounded-lg p-1 border border-gray-200">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="w-7 h-7 flex items-center justify-center font-bold text-xs text-gray-600 hover:bg-white rounded-md transition shadow-sm"
                          >
                            -
                          </button>
                          <span className="w-8 text-center text-xs font-bold font-mono">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="w-7 h-7 flex items-center justify-center font-bold text-xs text-gray-600 hover:bg-white rounded-md transition shadow-sm"
                          >
                            +
                          </button>
                        </div>

                        {/* Price calculation display */}
                        <div className="text-right min-w-[90px]">
                          <p className="text-sm font-black text-gray-900 font-mono">
                            ₹{(finalPrice * item.quantity).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                          </p>
                          {item.quantity > 1 && (
                            <p className="text-[10px] text-gray-400 font-mono mt-0.5">
                              (₹{finalPrice.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} each)
                            </p>
                          )}
                        </div>

                        {/* Delete button */}
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-gray-400 hover:text-red-500 p-1.5 transition rounded-lg hover:bg-red-50"
                        >
                          🗑️
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Section: Pricing Summary */}
            <div className="lg:col-span-4 bg-white rounded-3xl border border-gray-100 shadow-xl overflow-hidden p-6 md:p-8 space-y-6">
              <h3 className="text-lg font-black text-gray-900 tracking-tight pb-3 border-b border-gray-100">
                Order Summary
              </h3>

              <div className="space-y-4 text-xs font-semibold text-gray-600">
                <div className="flex items-center justify-between">
                  <span>Subtotal</span>
                  <span className="font-mono text-gray-900">₹{getSubtotal().toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Estimated GST (18%)</span>
                  <span className="font-mono text-gray-900">₹{getGST().toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Delivery Charges</span>
                  <span className={`font-mono ${getDeliveryCharge() === 0 ? 'text-emerald-600 font-bold' : 'text-gray-900'}`}>
                    {getDeliveryCharge() === 0 ? 'FREE' : `₹${getDeliveryCharge().toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
                  </span>
                </div>
                
                {getDeliveryCharge() > 0 && (
                  <div className="p-3 bg-amber-50 text-amber-800 text-[10px] rounded-xl border border-amber-100/50">
                    💡 Add <b>₹{(500 - getSubtotal()).toLocaleString('en-IN', { maximumFractionDigits: 2 })}</b> more items to unlock <b>FREE Delivery</b>!
                  </div>
                )}

                <hr className="border-gray-100" />

                <div className="flex items-baseline justify-between text-base font-black text-gray-900">
                  <span>Grand Total</span>
                  <span className="text-xl font-mono text-[#FF9900]">₹{getGrandTotal().toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                </div>
              </div>

              {/* Action checkout buttons */}
              <button 
                onClick={handleCheckout}
                className="w-full bg-[#FF9900] hover:bg-[#e68a00] text-black font-extrabold text-xs py-3.5 px-6 rounded-xl shadow-md hover:shadow-lg transition duration-200 transform hover:-translate-y-0.5 active:translate-y-0"
              >
                Proceed to Checkout
              </button>
            </div>

          </div>
        ) : (
          /* Empty Cart State */
          <div className="bg-white rounded-3xl border border-gray-100 shadow-xl overflow-hidden p-12 text-center flex flex-col items-center max-w-lg mx-auto space-y-6">
            <span className="text-6xl animate-bounce">🛒</span>
            <div>
              <h3 className="text-xl font-black text-gray-900">Your Cart is Empty</h3>
              <p className="text-xs text-gray-400 mt-2 max-w-xs leading-relaxed font-light">
                Looks like you haven't added anything to your cart yet. Browse our collections to find amazing items!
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
