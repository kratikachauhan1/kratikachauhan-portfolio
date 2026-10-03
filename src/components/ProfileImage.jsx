import React, { useState } from 'react';

export default function ProfileImage({ className = '', alt = 'Kratika Chauhan' }) {
  const imageSources = [
    '/images/profile/kratika.jpeg',
    '/images/profile/kratika-profile.jpg',
    '/images/profile/kratika.png',
    '/images/profile/kratika-profile.png'
  ];

  const [currentSrcIndex, setCurrentSrcIndex] = useState(0);
  const [hasError, setHasError] = useState(false);

  const handleError = () => {
    if (currentSrcIndex < imageSources.length - 1) {
      setCurrentSrcIndex(currentSrcIndex + 1);
    } else {
      setHasError(true);
    }
  };

  if (hasError) {
    return (
      <div className={`flex flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 text-amber-400 border border-amber-500/30 shadow-2xl relative overflow-hidden group ${className}`}>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(245,158,11,0.15),transparent_50%)]" />
        <div className="w-20 h-20 rounded-full bg-amber-500/10 border border-amber-500/30 flex items-center justify-center mb-3 shadow-inner group-hover:scale-105 transition-transform duration-300">
          <span className="font-outfit text-3xl font-extrabold text-amber-400 tracking-wider">KC</span>
        </div>
        <div className="text-center px-4 relative z-10 space-y-1">
          <span className="text-sm font-bold font-outfit text-white block">Kratika Chauhan</span>
          <span className="text-[11px] text-amber-400 font-mono block">BTech CSE (AI/ML)</span>
        </div>
      </div>
    );
  }

  return (
    <img
      src={imageSources[currentSrcIndex]}
      alt={alt}
      onError={handleError}
      className={`object-cover object-center ${className}`}
    />
  );
}
