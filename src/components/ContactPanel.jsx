import React from 'react';

const ContactPanel = ({ isOpen, onClose }) => {
  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 bg-black/50 z-50 transition-opacity duration-500 luxury-ease ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
      />

      {/* Panel */}
      <div
        className={`fixed top-0 right-0 h-full w-full max-w-md bg-white shadow-2xl z-50 transform transition-transform duration-700 luxury-ease ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="h-full flex flex-col">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <h2 className="text-2xl font-light tracking-wider uppercase">
              Contact Us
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
            <div className="space-y-8">
              <div>
                <h3 className="text-sm font-medium tracking-wider uppercase text-gray-500 mb-4">
                  Customer Service
                </h3>
                <p className="text-sm text-gray-700 mb-2">
                  Phone: +1 (800) 123-4567
                </p>
                <p className="text-sm text-gray-700 mb-2">
                  Email: service@givenchy.com
                </p>
                <p className="text-sm text-gray-700">
                  Hours: Monday - Friday, 9AM - 6PM EST
                </p>
              </div>

              <div>
                <h3 className="text-sm font-medium tracking-wider uppercase text-gray-500 mb-4">
                  Store Locator
                </h3>
                <p className="text-sm text-gray-700 mb-4">
                  Find a Givenchy boutique near you
                </p>
                <button className="text-sm font-medium tracking-wider uppercase border border-black px-6 py-3 hover:bg-black hover:text-white transition-colors luxury-ease">
                  Find Stores
                </button>
              </div>

              <div>
                <h3 className="text-sm font-medium tracking-wider uppercase text-gray-500 mb-4">
                  Newsletter
                </h3>
                <p className="text-sm text-gray-700 mb-4">
                  Subscribe to receive exclusive updates
                </p>
                <div className="flex gap-2">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="flex-1 px-4 py-2 border border-gray-300 text-sm focus:outline-none focus:border-black"
                  />
                  <button className="px-6 py-2 bg-black text-white text-sm font-medium tracking-wider uppercase hover:opacity-90 transition-opacity luxury-ease">
                    Subscribe
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ContactPanel;

