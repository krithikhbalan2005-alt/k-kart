import React, { useState, useEffect } from 'react';

export default function Banner() {
  const slides = [
    {
      title: "The Sound of Luxury",
      highlight: "Save Up To 30%",
      description: "Upgrade your listening experience with K-Sound Pro Series noise-canceling headphones.",
      buttonText: "Shop Audio Deals",
      bgGradient: "from-indigo-900 via-[#131921] to-[#232f3e]",
      badge: "Electronics Event",
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80"
    },
    {
      title: "Redefine Your Style",
      highlight: "New Fashion Drops",
      description: "Step out in confidence with curated premium denim, lightweight sunglasses, and leather jackets.",
      buttonText: "Explore Wardrobe",
      bgGradient: "from-purple-950 via-[#131921] to-[#232f3e]",
      badge: "Summer Lookbook",
      image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&auto=format&fit=crop&q=80"
    },
    {
      title: "Elevate Your Home space",
      highlight: "Unmatched Kitchen Deals",
      description: "Find professional espresso makers, premium knife sets, and minimalist adjustable desk lamps.",
      buttonText: "Browse Living Room",
      bgGradient: "from-emerald-950 via-[#131921] to-[#232f3e]",
      badge: "Home Makeover",
      image: "https://images.unsplash.com/photo-1517256064527-09c53b2d0bc6?w=800&auto=format&fit=crop&q=80"
    }
  ];

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 6000); // changes every 6s
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <div className="relative w-full h-[320px] md:h-[420px] bg-[#131921] overflow-hidden rounded-2xl shadow-xl">
      {/* Background Slides */}
      {slides.map((slide, idx) => (
        <div
          key={idx}
          className={`absolute inset-0 w-full h-full flex flex-col md:flex-row items-center justify-between p-8 md:p-16 transition-opacity duration-1000 ease-in-out bg-gradient-to-r ${slide.bgGradient} ${
            idx === current ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
          }`}
        >
          {/* Decorative radial lighting */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(255,153,0,0.06),transparent_50%)] pointer-events-none"></div>

          {/* Left Text Column */}
          <div className="flex-1 space-y-4 md:space-y-6 z-10 text-center md:text-left">
            <span className="inline-block bg-[#FF9900]/10 text-[#FF9900] text-xs font-black tracking-widest uppercase px-3 py-1 rounded-full border border-[#FF9900]/25">
              {slide.badge}
            </span>
            <h2 className="text-3xl md:text-5xl font-black tracking-tight text-white leading-tight">
              {slide.title} <br className="hidden md:inline" />
              <span className="text-[#FF9900] drop-shadow-[0_0_12px_rgba(255,153,0,0.3)]">{slide.highlight}</span>
            </h2>
            <p className="text-gray-300 text-sm md:text-base font-light max-w-lg leading-relaxed">
              {slide.description}
            </p>
            <div className="pt-2">
              <button className="bg-[#FF9900] hover:bg-[#e68a00] text-black font-black px-6 py-2.5 rounded-lg shadow-lg hover:shadow-xl hover:shadow-[#FF9900]/10 transition-all duration-300 transform hover:-translate-y-0.5">
                {slide.buttonText}
              </button>
            </div>
          </div>

          {/* Right Image Container */}
          <div className="hidden md:flex flex-1 justify-end h-full items-center z-10 select-none relative">
            <div className="absolute -inset-1 bg-gradient-to-r from-[#FF9900]/20 to-[#ffb84d]/20 rounded-2xl blur-lg"></div>
            <img
              src={slide.image}
              alt={slide.title}
              className="w-[380px] h-[260px] object-cover rounded-xl shadow-2xl border border-gray-800"
            />
          </div>
        </div>
      ))}

      {/* Manual Indicators */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2 z-20">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrent(idx)}
            className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
              idx === current ? "bg-[#FF9900] w-6" : "bg-gray-600 hover:bg-gray-400"
            }`}
          ></button>
        ))}
      </div>
    </div>
  );
}
