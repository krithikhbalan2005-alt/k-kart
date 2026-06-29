import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Splash() {
  const navigate = useNavigate();
  const [progress, setProgress] = useState(0);
  const [logoSrc, setLogoSrc] = useState(null);
  const [logoError, setLogoError] = useState(false);

  useEffect(() => {
    // Dynamic import to prevent build crash if logo file is missing
    import('../assets/k-kart-logo.jpeg')
      .then((res) => {
        setLogoSrc(res.default);
      })
      .catch((err) => {
        setLogoError(true);
        console.log('Logo image not found, using clean text branding');
      });
  }, []);

  useEffect(() => {
    // Smoothly increment progress bar to 100% over 2500ms
    const intervalTime = 25; // ms
    const totalDuration = 2500; // ms
    const steps = totalDuration / intervalTime;
    const increment = 100 / steps;

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + increment;
      });
    }, intervalTime);

    const timer = setTimeout(() => {
      navigate('/home', { replace: true });
    }, totalDuration);

    return () => {
      clearInterval(interval);
      clearTimeout(timer);
    };
  }, [navigate]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-b from-[#131921] via-[#1a2330] to-[#131921] text-white overflow-hidden relative">
      {/* Decorative Background Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#FF9900] opacity-10 rounded-full blur-[100px] pointer-events-none"></div>
      
      <div className="text-center space-y-8 z-10 flex flex-col items-center px-4">
        {/* Animated Brand Logo Image */}
        <div className="relative group">
          <div className="absolute -inset-1.5 bg-[#FF9900] rounded-full blur opacity-45 group-hover:opacity-75 transition duration-1000 group-hover:duration-200 animate-pulse"></div>
          <div className="relative bg-[#1a2330] w-32 h-32 rounded-full border border-gray-800 shadow-2xl flex items-center justify-center overflow-hidden">
            {!logoError && logoSrc ? (
              <img 
                src={logoSrc} 
                alt="K-Kart Logo" 
                onError={() => setLogoError(true)}
                className="w-full h-full object-cover scale-[1.05]"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-[#FF9900] text-black font-black text-3xl select-none">
                KK
              </div>
            )}
          </div>
        </div>

        {/* Title and Branding */}
        <div className="space-y-3 animate-fade-in-up">
          <h1 className="text-5xl md:text-6xl font-black tracking-tight text-white select-none">
            K<span className="text-[#FF9900] drop-shadow-[0_0_8px_rgba(255,153,0,0.6)]">-</span>Kart
          </h1>
          <p className="text-xs md:text-sm font-light tracking-[0.25em] text-gray-400 uppercase select-none">
            Shop Smart, Shop Easy
          </p>
        </div>

        {/* Loading indicator and Progress bar */}
        <div className="pt-6 w-64 flex flex-col items-center space-y-4">
          <div className="w-full h-1.5 bg-gray-800 rounded-full overflow-hidden shadow-inner border border-gray-800/50">
            <div 
              className="h-full bg-gradient-to-r from-[#FF9900] to-[#ffc066] shadow-[0_0_12px_#FF9900] transition-all duration-[25ms] ease-out rounded-full"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          <span className="text-xs font-mono text-gray-500 tracking-widest uppercase">
            Loading... {Math.round(progress)}%
          </span>
        </div>
      </div>

      {/* Footer Text */}
      <div className="absolute bottom-8 text-center text-xs text-gray-600 tracking-wider font-light">
        © 2026 K-Kart Inc. All rights reserved.
      </div>
    </div>
  );
}
