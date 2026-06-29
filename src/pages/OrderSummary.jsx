import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { useCart } from '../context/CartContext.jsx';
import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';

export default function OrderSummary() {
  const navigate = useNavigate();
  const { isLoggedIn, currentUser } = useAuth();
  const { 
    cart, 
    clearCart,
    getDiscountedPrice, 
    getSubtotal, 
    getGST, 
    getDeliveryCharge, 
    getGrandTotal 
  } = useCart();

  // Redirect checks
  useEffect(() => {
    if (!isLoggedIn()) {
      navigate('/login', { state: { from: '/order-summary' } });
    } else if (cart.length === 0) {
      navigate('/cart');
    }
  }, [isLoggedIn, cart.length, navigate]);

  // Load address and payment info from LocalStorage
  const address = (() => {
    const saved = localStorage.getItem('kkart_checkout_address');
    return saved ? JSON.parse(saved) : null;
  })();

  const paymentMethod = (() => {
    const saved = localStorage.getItem('kkart_checkout_payment') || 'gpay';
    const namesMap = {
      gpay: 'Google Pay (UPI)',
      phonepe: 'PhonePe (UPI)',
      paytm: 'Paytm (UPI/Wallet)',
      upi: 'UPI ID',
      credit: 'Credit Card',
      debit: 'Debit Card',
      cod: 'Cash on Delivery'
    };
    return namesMap[saved] || saved;
  })();

  // Handle address/payment fallback redirection
  useEffect(() => {
    if (!address) {
      navigate('/delivery-address');
    }
  }, [address, navigate]);

  const [placing, setPlacing] = useState(false);

  const handlePlaceOrder = () => {
    if (!address || !currentUser) return;
    setPlacing(true);

    // Generate random order details
    const orderId = `KK-${Math.floor(100000 + Math.random() * 900000)}`;
    
    const orderDate = new Date().toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });

    const estimatedDeliveryDate = new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toLocaleDateString('en-IN', {
      weekday: 'long',
      day: 'numeric',
      month: 'long'
    });

    const newOrder = {
      orderId,
      orderDate,
      estimatedDeliveryDate,
      products: cart,
      address,
      paymentMethod,
      totalAmount: getGrandTotal(),
      status: "Order Placed",
      userEmail: currentUser.email // Save logged-in user email
    };

    // Save order in localStorage history (preserving past order list arrays)
    const existingHistory = localStorage.getItem('orderHistory');
    const history = existingHistory ? JSON.parse(existingHistory) : [];
    localStorage.setItem('orderHistory', JSON.stringify([...history, newOrder]));

    // Store temporarily as latest order for checkout flows
    localStorage.setItem('latestOrder', JSON.stringify(newOrder));

    // Clear cart and navigate to success screen
    setTimeout(() => {
      clearCart();
      navigate('/order-success');
    }, 1500); // quick placement simulation
  };

  if (!address) return null;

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
            <span className="text-[9px] sm:text-[10px] font-bold text-[#131921] mt-1 uppercase">Address</span>
          </div>
          <div className="flex-1 h-0.5 bg-gray-200 mx-2 sm:mx-4"></div>
          <div className="flex flex-col items-center">
            <span className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-gray-150 text-gray-600 text-[10px] sm:text-xs font-bold flex items-center justify-center border border-gray-200">
              2
            </span>
            <span className="text-[9px] sm:text-[10px] font-bold text-[#131921] mt-1 uppercase">Payment</span>
          </div>
          <div className="flex-1 h-0.5 bg-gray-200 mx-2 sm:mx-4"></div>
          <div className="flex flex-col items-center">
            <span className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-[#131921] text-[#FF9900] text-[10px] sm:text-xs font-black flex items-center justify-center border-2 border-[#FF9900] shadow-md">
              3
            </span>
            <span className="text-[9px] sm:text-[10px] font-black text-gray-900 mt-1 uppercase">Summary</span>
          </div>
        </div>
      </div>

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 md:px-8 py-6 sm:py-8">
        <h2 className="text-2xl md:text-3xl font-black text-gray-900 tracking-tight mb-6 sm:mb-8">
          Review Your Order
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Shipment Breakdown */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* Delivery address review */}
            <div className="bg-white rounded-2xl sm:rounded-3xl border border-gray-100 p-4 sm:p-8 shadow-xl space-y-3">
              <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                <h4 className="font-extrabold text-sm text-gray-900 uppercase tracking-wider">1. Shipping Address</h4>
                <button 
                  onClick={() => navigate('/delivery-address')} 
                  className="text-xs font-bold text-blue-600 hover:text-blue-700 hover:underline"
                >
                  Change
                </button>
              </div>
              <div className="text-xs space-y-1 font-medium text-gray-600">
                <p className="font-bold text-gray-900">{address.name}</p>
                <p>{address.address}</p>
                <p>{address.city}, {address.state} - {address.pincode}</p>
                <p className="pt-1">📞 {address.phone}</p>
              </div>
            </div>

            {/* Payment review */}
            <div className="bg-white rounded-2xl sm:rounded-3xl border border-gray-100 p-4 sm:p-8 shadow-xl space-y-3">
              <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                <h4 className="font-extrabold text-sm text-gray-900 uppercase tracking-wider">2. Payment Method</h4>
                <button 
                  onClick={() => navigate('/payment')} 
                  className="text-xs font-bold text-blue-600 hover:text-blue-700 hover:underline"
                >
                  Change
                </button>
              </div>
              <p className="text-xs font-bold text-gray-800">
                💳 {paymentMethod}
              </p>
            </div>

            {/* Product items review */}
            <div className="bg-white rounded-2xl sm:rounded-3xl border border-gray-100 p-4 sm:p-8 shadow-xl space-y-4">
              <h4 className="font-extrabold text-sm text-gray-900 uppercase tracking-wider border-b border-gray-100 pb-3">
                3. Review Items
              </h4>
              <div className="divide-y divide-gray-100">
                {cart.map((item) => {
                  const finalPrice = getDiscountedPrice(item);
                  return (
                    <div key={item.id} className="py-4 first:pt-0 last:pb-0 flex items-center justify-between gap-4">
                      <div className="flex items-center space-x-4">
                        <div className="w-14 h-14 bg-gray-50 rounded-lg overflow-hidden border border-gray-100 flex-shrink-0">
                          <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                        </div>
                        <div>
                          <h5 className="font-bold text-gray-900 text-xs line-clamp-1">{item.name}</h5>
                          <p className="text-[10px] text-gray-400 font-medium mt-0.5">Qty: {item.quantity}</p>
                        </div>
                      </div>
                      <span className="font-mono text-xs font-bold text-gray-900">
                        ₹{(finalPrice * item.quantity).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>

          {/* Right Column: Pricing Summary */}
          <div className="lg:col-span-4 bg-white rounded-2xl sm:rounded-3xl border border-gray-100 shadow-xl overflow-hidden p-4 sm:p-8 space-y-6">
            <h3 className="text-lg font-black text-gray-900 tracking-tight pb-3 border-b border-gray-100">
              Order Summary
            </h3>

            <div className="space-y-4 text-xs font-semibold text-gray-600 font-mono">
              <div className="flex items-center justify-between">
                <span>Items Subtotal</span>
                <span className="text-gray-900 font-semibold">₹{getSubtotal().toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>GST (18%)</span>
                <span className="text-gray-900 font-semibold">₹{getGST().toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Delivery Charges</span>
                <span className={getDeliveryCharge() === 0 ? 'text-emerald-600 font-bold' : 'text-gray-900 font-semibold'}>
                  {getDeliveryCharge() === 0 ? 'FREE' : `₹${getDeliveryCharge().toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
                </span>
              </div>

              <hr className="border-gray-100" />

              <div className="flex items-baseline justify-between text-base font-black text-gray-900 font-sans">
                <span>Grand Total</span>
                <span className="text-xl font-mono text-[#FF9900]">₹{getGrandTotal().toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
              </div>
            </div>

            {/* Place Order CTA Button */}
            <button 
              onClick={handlePlaceOrder}
              disabled={placing}
              className="w-full bg-[#FF9900] hover:bg-[#e68a00] text-black font-extrabold text-xs py-3.5 px-6 rounded-xl shadow-md hover:shadow-lg transition duration-200 transform hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {placing ? 'Placing Order...' : 'Place Your Order'}
            </button>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
