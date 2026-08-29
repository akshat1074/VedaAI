'use client';

import React, { useState, useEffect } from 'react';

export const LoadingView: React.FC = () => {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);

  const steps = [
    'Extracting questions in sequence...',
    'Parsing sub-parts and question labels...',
    'Scanning student handwritten answer sheet...',
    'Detecting bounding regions & multi-page diagrams...',
    'Evaluating answers and generating AI feedback...'
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentStepIndex((prev) => (prev + 1) % steps.length);
    }, 1200);

    return () => clearInterval(timer);
  }, [steps.length]);

  return (
    <div className="flex-1 flex flex-col items-center justify-center p-6 select-none">
      <div className="flex flex-col items-center text-center max-w-sm">
        {/* Glowing Orange Sparkle Stars (Matching UI screenshot) */}
        <div className="relative mb-6 flex items-center justify-center">
          {/* Main 4-pointed star */}
          <div className="relative w-20 h-20 animate-pulse">
            <svg viewBox="0 0 100 100" className="w-full h-full text-[#ff5722] fill-current drop-shadow-md">
              <path d="M50 0 C50 35 65 50 100 50 C65 50 50 65 50 100 C50 65 35 50 0 50 C35 50 50 35 50 0 Z" />
            </svg>

            {/* Smaller secondary star */}
            <div className="absolute -bottom-4 -left-3 w-10 h-10 animate-bounce">
              <svg viewBox="0 0 100 100" className="w-full h-full text-[#ff7043] fill-current">
                <path d="M50 0 C50 35 65 50 100 50 C65 50 50 65 50 100 C50 65 35 50 0 50 C35 50 50 35 50 0 Z" />
              </svg>
            </div>

            {/* Tiny sparkle dot */}
            <div className="absolute top-3 -left-4 w-3.5 h-3.5 rounded-full bg-[#ff8a65] animate-ping" />
            <div className="absolute top-10 -right-4 w-3 h-3 rounded-full bg-[#ff7043]" />
          </div>
        </div>

        {/* Text */}
        <h2 className="text-2xl md:text-3xl font-extrabold text-slate-800 tracking-tight">
          Extracting...
        </h2>
        <p className="text-slate-400 font-medium text-sm mt-1 mb-6">
          This may take a while
        </p>

        {/* Dynamic progress step text */}
        <div className="bg-slate-50 border border-slate-200/80 px-4 py-2 rounded-full text-xs font-semibold text-slate-600 shadow-xs flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#ff5722] animate-ping" />
          <span>{steps[currentStepIndex]}</span>
        </div>
      </div>
    </div>
  );
};
