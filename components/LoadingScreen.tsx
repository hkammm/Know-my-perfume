
import React, { useState, useEffect } from 'react';

const LoadingScreen: React.FC = () => {
  const [textIndex, setTextIndex] = useState(0);
  const messages = [
    "Analyzing scent profiles...",
    "Consulting with master perfumers...",
    "Blending top, heart, and base notes...",
    "Curating your personalized collection...",
    "Almost there..."
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setTextIndex((prev) => (prev + 1) % messages.length);
    }, 2000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] py-20 animate-in fade-in duration-1000">
      <div className="relative mb-12">
        <div className="w-24 h-32 border-2 border-amber-200 rounded-t-3xl relative animate-pulse">
            <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-8 h-6 bg-black rounded-sm" />
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-16 h-1 bg-amber-100 rounded-full" />
        </div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <div className="w-2 h-2 bg-amber-400 rounded-full animate-ping" />
        </div>
      </div>
      <h3 className="font-serif text-2xl italic mb-4 text-center">{messages[textIndex]}</h3>
      <p className="text-xs uppercase tracking-widest text-gray-400">Discovering your signature scent</p>
    </div>
  );
};

export default LoadingScreen;
