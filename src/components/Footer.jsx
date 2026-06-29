import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-[#131921] border-t border-gray-800 text-gray-400 py-12 px-4 md:px-8 mt-16 text-sm">
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 mb-8 border-b border-gray-800 pb-8">
        {/* Column 1 */}
        <div className="space-y-3">
          <h5 className="font-extrabold text-white text-xs tracking-widest uppercase">Get to Know Us</h5>
          <ul className="space-y-2 text-xs">
            <li><a href="#about" className="hover:text-white transition">About K-Kart</a></li>
            <li><a href="#careers" className="hover:text-white transition">Careers</a></li>
            <li><a href="#press" className="hover:text-white transition">Press Releases</a></li>
            <li><a href="#science" className="hover:text-white transition">K-Kart Science</a></li>
          </ul>
        </div>

        {/* Column 2 */}
        <div className="space-y-3">
          <h5 className="font-extrabold text-white text-xs tracking-widest uppercase">Connect with Us</h5>
          <ul className="space-y-2 text-xs">
            <li><a href="#facebook" className="hover:text-white transition">Facebook</a></li>
            <li><a href="#twitter" className="hover:text-white transition">Twitter / X</a></li>
            <li><a href="#instagram" className="hover:text-white transition">Instagram</a></li>
            <li><a href="#linkedin" className="hover:text-white transition">LinkedIn</a></li>
          </ul>
        </div>

        {/* Column 3 */}
        <div className="space-y-3">
          <h5 className="font-extrabold text-white text-xs tracking-widest uppercase">Make Money with Us</h5>
          <ul className="space-y-2 text-xs">
            <li><a href="#sell" className="hover:text-white transition">Sell on K-Kart</a></li>
            <li><a href="#affiliate" className="hover:text-white transition">Protect Your Brand</a></li>
            <li><a href="#advertise" className="hover:text-white transition">Advertise Your Products</a></li>
            <li><a href="#merchant" className="hover:text-white transition">K-Kart Global Selling</a></li>
          </ul>
        </div>

        {/* Column 4 */}
        <div className="space-y-3">
          <h5 className="font-extrabold text-white text-xs tracking-widest uppercase">Let Us Help You</h5>
          <ul className="space-y-2 text-xs">
            <li><a href="#account" className="hover:text-white transition">Your Account</a></li>
            <li><a href="#orders" className="hover:text-white transition">Returns Centre</a></li>
            <li><a href="#safety" className="hover:text-white transition">100% Purchase Protection</a></li>
            <li><a href="#help" className="hover:text-white transition">Help & Support</a></li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Brand */}
        <div className="flex items-center space-x-2 select-none">
          <span className="text-xl font-black text-white tracking-tight">
            K<span className="text-[#FF9900]">-</span>Kart
          </span>
        </div>

        {/* Terms */}
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-gray-500 text-center">
          <a href="#conditions" className="hover:text-gray-300 transition">Conditions of Use</a>
          <a href="#privacy" className="hover:text-gray-300 transition">Privacy Notice</a>
          <a href="#interest" className="hover:text-gray-300 transition">Interest-Based Ads</a>
        </div>

        <div className="text-xs text-gray-500 text-center">
          © 2026 K-Kart, Inc. or its affiliates. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
