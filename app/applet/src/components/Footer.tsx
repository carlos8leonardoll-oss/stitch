import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full py-16 bg-[#0e0e0e] border-t border-[#5f3f3a]/40 mt-auto">
      <div className="flex flex-col items-center gap-6 px-4 md:px-12 w-full max-w-7xl mx-auto text-center">
        
        {/* Brand Title */}
        <div className="font-headline text-3xl font-black text-[#e60000] italic tracking-tight glow-red-sm">
          LEON GAMES
        </div>

        {/* Links */}
        <div className="flex flex-wrap justify-center gap-6 font-label text-xs uppercase tracking-wider">
          <a href="#" className="text-[#bab8b7] hover:text-[#e60000] transition-colors">
            Terms of Service
          </a>
          <a href="#" className="text-[#bab8b7] hover:text-[#e60000] transition-colors">
            Privacy Policy
          </a>
          <a href="#" className="text-[#bab8b7] hover:text-[#e60000] transition-colors">
            Cookie Settings
          </a>
          <a href="#" className="text-[#bab8b7] hover:text-[#e60000] transition-colors">
            Legal
          </a>
        </div>

        {/* Copyright */}
        <p className="font-label text-xs text-[#e9bcb5]/60 mt-2">
          © 2024 LEON GAMES E JOGOS. ALL RIGHTS RESERVED.
        </p>

      </div>
    </footer>
  );
};
