import React, { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const { loginUser } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);

  // Retrieve redirect target from state or default to /home
  const redirectTarget = location.state?.from || '/home';

  const handleSubmit = (e) => {
    e.preventDefault();
    setError(null);
    try {
      loginUser(email, password);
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

      {/* Login Card */}
      <div className="bg-white rounded-3xl border border-gray-100 shadow-2xl p-8 max-w-md w-full space-y-6">
        <div className="text-center space-y-1">
          <h2 className="text-2xl font-black text-gray-900">Sign In</h2>
          <p className="text-xs text-gray-400 font-medium">Please enter your credentials to continue shopping</p>
        </div>

        {error && (
          <div className="bg-red-50 text-red-600 border border-red-100/50 p-4 rounded-2xl text-xs font-bold flex items-center space-x-2">
            <span>⚠️</span>
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label htmlFor="email" className="text-xs font-bold text-gray-700">Email Address</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="e.g. name@example.com"
              required
              className="w-full bg-gray-50 text-gray-900 px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#FF9900] focus:bg-white text-sm transition"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="password" className="text-xs font-bold text-gray-700">Password</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
              className="w-full bg-gray-50 text-gray-900 px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#FF9900] focus:bg-white text-sm transition"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-[#FF9900] hover:bg-[#e68a00] text-black font-extrabold text-xs py-3.5 px-6 rounded-xl shadow-md hover:shadow-lg transition duration-200 transform hover:-translate-y-0.5 active:translate-y-0"
          >
            Sign In
          </button>
        </form>

        <div className="border-t border-gray-100 pt-6 text-center space-y-4">
          <p className="text-xs text-gray-500 font-medium">New to K-Kart?</p>
          <Link
            to="/register"
            state={{ from: redirectTarget }}
            className="inline-block w-full bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold text-xs py-3.5 px-6 rounded-xl transition duration-200"
          >
            Create your K-Kart Account
          </Link>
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
