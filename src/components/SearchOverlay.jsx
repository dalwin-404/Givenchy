import React, { useEffect, useRef, useState, useCallback } from 'react';
import { gsap } from 'gsap';
import api from '../lib/api';

const SearchOverlay = ({ isOpen, onClose, onProductClick }) => {
  const overlayRef = useRef(null);
  const inputRef = useRef(null);
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const debounceRef = useRef(null);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
    if (!isOpen) {
      setQuery('');
      setResults([]);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!overlayRef.current) return;
    if (isOpen) {
      gsap.fromTo(overlayRef.current, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: 'power2.out' });
    }
  }, [isOpen]);

  // Debounced search — waits 300ms after user stops typing
  const handleSearch = (value) => {
    setQuery(value);
    clearTimeout(debounceRef.current);

    if (!value.trim()) {
      setResults([]);
      return;
    }

    setLoading(true);
    debounceRef.current = setTimeout(async () => {
      try {
        const res = await api.get(`/products?search=${encodeURIComponent(value)}`);
        let products = res.data.products || [];
        products = await enrichWithImages(products);
        setResults(products);
      } catch (err) {
        setResults([]);
      } finally {
        setLoading(false);
      }
    }, 300);
  };

  // when backend result doesn't include any image field, fetch one from Pexels
  const enrichWithImages = async (prods) => {
    const PEXELS_API_KEY =
      import.meta.env.VITE_PEXELS_API_KEY ||
      'CgJL2ymwXvu3S1zP73NZ8LDCnjqoccThT6ALsQEmJUAxSN2D2Xib0qsY';

    const mapped = await Promise.all(
      prods.map(async (p) => {
        if (p.image_url || p.image || (p.images && p.images.length)) return p;
        try {
          const queryStr = encodeURIComponent(p.name || p.title || 'luxury');
          const resp = await fetch(
            `https://api.pexels.com/v1/search?query=${queryStr}&per_page=1`,
            {
              headers: { Authorization: PEXELS_API_KEY },
            }
          );
          if (!resp.ok) throw new Error('pexels failed');
          const data = await resp.json();
          const img =
            data.photos?.[0]?.src?.large ||
            data.photos?.[0]?.src?.original ||
            '';
          return { ...p, image: img };
        } catch (e) {
          console.warn('Pexels image fetch error for', p.name, e);
          return p;
        }
      })
    );

    return mapped;
  };

  const handleProductClick = (product) => {
    onClose();
    setQuery('');
    setResults([]);
    if (onProductClick) onProductClick(product);
  };

  if (!isOpen) return null;

  const trendingSearches = ['Handbags', 'Shoes', 'Jewelry', 'Boots'];
  const newInItems = ['Women', 'Men'];
  const giftItems = ['Gift Cards', 'Holiday Gifts', 'Luxury Sets', 'Personalized Items'];

  return (
    <>
      <div className="fixed inset-0 bg-black/30 z-[130]" onClick={onClose} />

      <div ref={overlayRef} className="fixed inset-0 z-[140] flex items-start justify-center pointer-events-none pt-0">
        <div
          className="bg-white w-full max-w-4xl mx-auto px-6 lg:px-8 py-6 shadow-2xl pointer-events-auto"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Search Input */}
          <div className="mb-6">
            <div className="flex items-center gap-4 w-full">
              <div className="relative flex-1">
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => handleSearch(e.target.value)}
                  placeholder="Search products..."
                  className="w-full px-4 py-3 text-base border-2 border-black focus:outline-none text-black placeholder-gray-400"
                />
                {loading && (
                  <div className="absolute right-4 top-1/2 -translate-y-1/2">
                    <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                  </div>
                )}
              </div>
              <button
                onClick={onClose}
                className="text-black text-sm font-medium tracking-wider uppercase hover:opacity-70 transition-opacity whitespace-nowrap"
              >
                Cancel
              </button>
            </div>
          </div>

          {/* Search Results */}
          {query.trim() && (
            <div className="mb-6">
              {loading ? (
                <p className="text-sm text-gray-400 tracking-wider">Searching...</p>
              ) : results.length === 0 ? (
                <p className="text-sm text-gray-400 tracking-wider">No results found for "{query}"</p>
              ) : (
                <div>
                  <p className="text-xs font-medium tracking-widest uppercase text-gray-400 mb-4">
                    {results.length} result{results.length !== 1 ? 's' : ''} for "{query}"
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-h-72 overflow-y-auto">
                    {results.map((product) => {
                      // search endpoint sometimes returns `image` instead of `image_url`,
                      // and names might be on `title` in some versions of the API.
                      const imageSrc = product.image_url || product.image || product.images?.[0] || '';
                      const displayName = product.name || product.title || '';
                      return (
                        <button
                          key={product.id}
                          onClick={() => handleProductClick(product)}
                          className="text-left group"
                        >
                          {/* Product image */}
                          <div className="aspect-square bg-gray-50 mb-2 overflow-hidden">
                            {imageSrc ? (
                              <img
                                src={imageSrc}
                                alt={displayName}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center">
                                <svg className="w-8 h-8 text-gray-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                </svg>
                              </div>
                            )}
                          </div>
                          <p className="text-xs font-medium tracking-wider truncate">{displayName}</p>
                          <p className="text-xs text-gray-500">${Number(product.price).toLocaleString()}</p>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Default columns — hide when searching */}
          {!query.trim() && (
            <div className="flex items-start gap-6">
              <div className="flex flex-col flex-1">
                <h3 className="text-sm font-bold tracking-widest uppercase text-black mb-4">TRENDING SEARCHES</h3>
                <nav className="flex flex-col space-y-3">
                  {trendingSearches.map((item, index) => (
                    <button
                      key={index}
                      onClick={() => handleSearch(item)}
                      className="flex items-center gap-3 text-black hover:opacity-70 transition-opacity text-left"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                      </svg>
                      <span className="text-sm">{item}</span>
                    </button>
                  ))}
                </nav>
              </div>

              <div className="w-px bg-gray-300 self-stretch" />

              <div className="flex flex-col flex-1">
                <h3 className="text-sm font-bold tracking-widest uppercase text-black mb-4">NEW IN</h3>
                <nav className="flex flex-col space-y-3">
                  {newInItems.map((item, index) => (
                    <button key={index} onClick={() => handleSearch(item)}
                      className="text-black hover:opacity-70 transition-opacity text-sm text-left">
                      {item}
                    </button>
                  ))}
                </nav>
              </div>

              <div className="w-px bg-gray-300 self-stretch" />

              <div className="flex flex-col flex-1">
                <h3 className="text-sm font-bold tracking-widest uppercase text-black mb-4">FIND THE PERFECT GIFT</h3>
                <nav className="flex flex-col space-y-3">
                  {giftItems.map((item, index) => (
                    <button key={index} onClick={() => handleSearch(item)}
                      className="text-black hover:opacity-70 transition-opacity text-sm text-left">
                      {item}
                    </button>
                  ))}
                </nav>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default SearchOverlay;