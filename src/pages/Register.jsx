import React, { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Register() {
  const navigate = useNavigate();
  const location = useLocation();
  const { registerUser } = useAuth();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });
  const [error, setError] = useState(null);

  // Retrieve redirect target from state or default to /home
  const redirectTarget = location.state?.from || '/home';

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError(null);
    try {
      registerUser(formData);
      navigate(redirectTarget, { replace: true });
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-6 text-gray-900 font-sans">
      {/* Brand Header */}
      <div 
        onClick={() => navigate('/home')}
        className="mb-8 flex items-center space-x-2 cursor-pointer select-none"
      >
        <div className="bg-[#FF9900] text-[#131921] p-1.5 rounded-lg font-black text-xl shadow-md">
          KK
        </div>
        <span className="text-3xl font-black tracking-tight text-[#131921]">
          K<span className="text-[#FF9900] drop-shadow-[0_0_6px_rgba(255,153,0,0.4)]">-</span>Kart
        </span>
      </div>

      {/* Register Card */}
      <div className="bg-white rounded-3xl border border-gray-100 shadow-2xl p-8 max-w-md w-full space-y-6">
        <div className="text-center space-y-1">
          <h2 className="text-2xl font-black text-gray-900">Create Account</h2>
          <p className="text-xs text-gray-400 font-medium">Join us for a premium shopping experience</p>
        </div>

        {error && (
          <div className="bg-red-50 text-red-600 border border-red-100/50 p-4 rounded-2xl text-xs font-bold flex items-center space-x-2">
            <span>⚠️</span>
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label htmlFor="name" className="text-xs font-bold text-gray-700">Full Name</label>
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
            <label htmlFor="email" className="text-xs font-bold text-gray-700">Email Address</label>
            <input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="e.g. name@example.com"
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
            <label htmlFor="password" className="text-xs font-bold text-gray-700">Password</label>
            <input
              id="password"
              name="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="At least 6 characters"
              required
              className="w-full bg-gray-50 text-gray-900 px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#FF9900] focus:bg-white text-sm transition"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="confirmPassword" className="text-xs font-bold text-gray-700">Confirm Password</label>
            <input
              id="confirmPassword"
              name="confirmPassword"
              type="password"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Re-enter your password"
              required
              className="w-full bg-gray-50 text-gray-900 px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#FF9900] focus:bg-white text-sm transition"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-[#FF9900] hover:bg-[#e68a00] text-black font-extrabold text-xs py-3.5 px-6 rounded-xl shadow-md hover:shadow-lg transition duration-200 transform hover:-translate-y-0.5 active:translate-y-0"
          >
            Create Account
          </button>
        </form>

        <div className="border-t border-gray-100 pt-6 text-center">
          <p className="text-xs text-gray-500 font-medium">
            Already have an account?{' '}
            <Link 
              to="/login" 
              state={{ from: redirectTarget }}
              className="text-[#FF9900] font-bold hover:underline"
            >
              Sign In
            </Link>
          </p>
        </div>
      </div>

      {/* Footer Details */}
      <div className="mt-8 text-center text-[10px] text-gray-400 space-x-4">
        <a href="#terms" className="hover:underline">Conditions of Use</a>
        <a href="#privacy" className="hover:underline">Privacy Notice</a>
        <span>© 2026 K-Kart Inc.</span>
      </div>
    </div>
  );
}
