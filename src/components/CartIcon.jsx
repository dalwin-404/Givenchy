import React from 'react';

const CartIcon = ({ onClick, count = 0, className = '' }) => (
    <button
        onClick={onClick}
        className={`relative hover:opacity-70 transition-opacity luxury-ease ${className}`}
        aria-label="Shopping Cart"
    >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
        {count > 0 && (
            <span className="absolute -top-2 -right-2 w-4 h-4 bg-black text-white text-xs rounded-full flex items-center justify-center font-medium">
                {count > 9 ? '9+' : count}
            </span>
        )}
    </button>
);

export default CartIcon;