import React from 'react';

export default function Button({ children, variant = 'primary', onClick, className = '' }) {
  const baseStyles = "px-6 py-2.5 rounded-md text-sm font-semibold transition-all duration-300 transform active:scale-95";
  
  const variants = {
    primary: "bg-[#E31E24] hover:bg-[#c21419] text-white shadow-lg shadow-red-900/20 hover:-translate-y-0.5",
    secondary: "border border-gray-700 text-gray-300 hover:text-white hover:border-white bg-transparent"
  };

  return (
    <button
      onClick={onClick}
      className={`${baseStyles} ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
}