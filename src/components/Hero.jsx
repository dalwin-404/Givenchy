import React from 'react';
import backgroundImage from '../asset/image/backGroundImage.jpg';

const Hero = ({ onMenClick, onWomenClick }) => {
  return (
    <section className="relative w-full h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={backgroundImage}
          alt="Background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/10"></div>
      </div>

      {/* MEN and WOMEN Buttons */}
      <div className="relative flex items-center gap-4 z-10">
        <button
          onClick={onMenClick}
          className="px-6 py-3 text-sm font-medium tracking-wider uppercase border-2 border-white text-white bg-black/30 backdrop-blur-sm hover:bg-white hover:text-black transition-colors luxury-ease"
        >
          MEN
        </button>
        <button
          onClick={onWomenClick}
          className="px-6 py-3 text-sm font-medium tracking-wider uppercase border-2 border-white text-white bg-black/30 backdrop-blur-sm hover:bg-white hover:text-black transition-colors luxury-ease"
        >
          WOMEN
        </button>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 animate-bounce z-10">
        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
};

export default Hero;