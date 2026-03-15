import React from 'react';

const MenuPanel = ({ isOpen, onClose, onAccountClick, onWishlistClick, onOrdersClick }) => {
  const menuItems = [
    { label: 'Women', href: '#women' },
    { label: 'Men', href: '#men' },
    { label: 'Accessories', href: '#accessories' },
    { label: 'Jewelry', href: '#jewelry' },
    { label: 'Beauty', href: '#beauty' },
    { label: 'Collections', href: '#collections' },
    { label: 'World of Givenchy', href: '#world' },
  ];

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 bg-black/50 z-[110] transition-opacity duration-500 luxury-ease ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        onClick={onClose}
      />

      {/* Panel */}
      <div
        className={`fixed top-0 right-0 h-full w-full max-w-md bg-white shadow-2xl z-[120] transform transition-transform duration-700 luxury-ease ${isOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
      >
        <div className="h-full flex flex-col">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <h2 className="text-2xl font-light tracking-wider uppercase">
              Menu
            </h2>
            <button
              onClick={onClose}
              className="w-10 h-10 flex items-center justify-center hover:opacity-70 transition-opacity luxury-ease"
              aria-label="Close"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-6">
            <nav className="space-y-1">
              {menuItems.map((item, index) => (
                <a
                  key={index}
                  href={item.href}
                  onClick={onClose}
                  className="block py-4 text-lg font-light tracking-wider uppercase border-b border-gray-100 hover:opacity-70 transition-opacity luxury-ease"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            {/* Footer links */}
            <div className="mt-12 pt-8 border-t border-gray-200 space-y-4">
              <button
                onClick={() => { onClose(); onAccountClick && onAccountClick(); }}
                className="block w-full text-left text-sm font-medium tracking-wider uppercase hover:opacity-70 transition-opacity luxury-ease"
              >
                My Account
              </button>
              <button
                onClick={() => { onClose(); onWishlistClick && onWishlistClick(); }}
                className="block w-full text-left text-sm font-medium tracking-wider uppercase hover:opacity-70 transition-opacity luxury-ease"
              >
                Wishlist
              </button>
              <button
                onClick={() => { onClose(); onOrdersClick && onOrdersClick(); }}
                className="block w-full text-left text-sm font-medium tracking-wider uppercase hover:opacity-70 transition-opacity luxury-ease"
              >
                Orders
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default MenuPanel;

