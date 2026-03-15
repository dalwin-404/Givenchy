import React from 'react';
import { useAuth } from '../context/AuthContext';

const Header = ({
  isScrolled,
  onContactClick,
  onMenuClick,
  onCartClick,
  onProfileClick,
  onSearchClick,
  onWishlistClick,
  logoRef,
  mobileLogoRef,
  cartItemCount = 0,
}) => {
  const { user } = useAuth();
  return (
    <header
      className={`w-full transition-all duration-700 luxury-ease ${isScrolled
        ? 'fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100'
        : 'relative bg-transparent'
        }`}
    >
      <nav className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Left: Contact Us (desktop only, hidden on initial load, shown on scroll) */}
          <div
            className={`flex-1 flex items-center transition-opacity duration-500 hidden md:flex ${isScrolled ? 'opacity-100' : 'opacity-0 pointer-events-none'
              }`}
          >
            <button
              onClick={onContactClick}
              className="text-sm font-medium tracking-wider uppercase hover:opacity-70 transition-opacity luxury-ease"
            >
              + Contact Us
            </button>
          </div>

          {/* Left: Logo placeholder for mobile (actual logo will be positioned via GSAP) */}
          <div className="flex-1 flex items-center md:hidden">
            <div
              ref={mobileLogoRef}
              className="relative w-32 h-10"
              aria-hidden="true"
            >
            </div>
          </div>

          {/* Center: GIVENCHY brand name */}
          <div className="flex-1 hidden md:flex justify-center">
            <div ref={logoRef} className="relative flex items-center justify-center">
              <span
                className="text-xl font-light tracking-[0.4em] uppercase cursor-pointer select-none"
                style={{ fontFamily: 'serif', letterSpacing: '0.4em' }}
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              >
                GIVENCHY
              </span>
            </div>
          </div>

          {/* Right: Icons */}
          <div className="flex-1 flex items-center justify-end gap-6">
            {/* Shopping Cart */}
            <button
              onClick={onCartClick}
              className="relative hover:opacity-70 transition-opacity luxury-ease"
              aria-label="Shopping Cart"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                />
              </svg>
              {cartItemCount > 0 && (
                <span className="absolute -top-2 -right-2 w-4 h-4 bg-black text-white text-xs rounded-full flex items-center justify-center font-medium">
                  {cartItemCount > 9 ? '9+' : cartItemCount}
                </span>
              )}
            </button>

            {/* Wishlist */}
            <button
              onClick={onWishlistClick}
              className="hover:opacity-70 transition-opacity luxury-ease"
              aria-label="Wishlist"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                />
              </svg>
            </button>

            {/* Profile */}
            <button
              onClick={onProfileClick}
              className="hover:opacity-70 transition-opacity luxury-ease"
              aria-label="Profile"
            >
              {user?.avatar ? (
                <img
                  src={user.avatar}
                  alt={user.fullName || 'Profile'}
                  className="w-7 h-7 rounded-full object-cover ring-1 ring-gray-200"
                  onError={(e) => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex'; }}
                />
              ) : user ? (
                <div className="w-7 h-7 rounded-full bg-black text-white flex items-center justify-center text-xs font-medium tracking-wider">
                  {(user.fullName || user.email || '?')[0].toUpperCase()}
                </div>
              ) : (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              )}
            </button>

            {/* Search */}
            <button
              onClick={onSearchClick}
              className="hover:opacity-70 transition-opacity luxury-ease"
              aria-label="Search"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </button>

            {/* Menu */}
            <button
              onClick={onMenuClick}
              className="flex items-center gap-2 hover:opacity-70 transition-opacity luxury-ease"
              aria-label="Menu"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
              <span className="text-sm font-medium tracking-wider uppercase hidden sm:inline">
                MENU
              </span>
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;