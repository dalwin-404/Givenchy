import React from 'react';

const NewsletterPanel = ({ isOpen, onClose }) => {
  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 bg-black/50 z-[130] transition-opacity duration-500 luxury-ease ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
      />

      {/* Panel - slides from left */}
      <div
        className={`fixed top-0 left-0 h-full w-full max-w-md bg-white shadow-2xl z-[140] transform transition-transform duration-700 luxury-ease ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="h-full flex flex-col">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <h2 className="text-2xl font-light tracking-wider uppercase">
              Subscribe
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
            <div className="space-y-6">
              <p className="text-sm text-gray-700 leading-relaxed">
                Get exclusive updates on the collection's launch, personalised
                communication and the House's latest news.
              </p>

              <form className="space-y-4">
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium tracking-wider uppercase text-black mb-2"
                  >
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="Enter your email"
                    className="w-full px-4 py-3 border border-gray-300 text-sm focus:outline-none focus:border-black transition-colors luxury-ease"
                    required
                  />
                </div>

                <div>
                  <label
                    htmlFor="firstName"
                    className="block text-sm font-medium tracking-wider uppercase text-black mb-2"
                  >
                    First Name
                  </label>
                  <input
                    type="text"
                    id="firstName"
                    name="firstName"
                    placeholder="Enter your first name"
                    className="w-full px-4 py-3 border border-gray-300 text-sm focus:outline-none focus:border-black transition-colors luxury-ease"
                  />
                </div>

                <div>
                  <label
                    htmlFor="lastName"
                    className="block text-sm font-medium tracking-wider uppercase text-black mb-2"
                  >
                    Last Name
                  </label>
                  <input
                    type="text"
                    id="lastName"
                    name="lastName"
                    placeholder="Enter your last name"
                    className="w-full px-4 py-3 border border-gray-300 text-sm focus:outline-none focus:border-black transition-colors luxury-ease"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full px-6 py-3 bg-black text-white text-sm font-medium tracking-wider uppercase hover:opacity-90 transition-opacity luxury-ease"
                >
                  Subscribe
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default NewsletterPanel;

