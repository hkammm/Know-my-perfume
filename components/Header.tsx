
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-50 w-full glass-card border-b border-amber-100 py-4 px-6">
      <div className="max-w-7xl mx-auto flex justify-center items-center">
        <div className="flex flex-col items-center space-y-2">
          <div className="w-10 h-10 bg-black flex items-center justify-center rounded-sm">
            <span className="text-white font-serif font-bold text-lg">K</span>
          </div>
          <span className="font-serif text-lg tracking-widest font-semibold uppercase">Know My Perfume</span>
        </div>
      </div>
    </header>
  );
};

export default Header;
