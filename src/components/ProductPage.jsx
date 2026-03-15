import CartIcon from './CartIcon';
import React, { useState, useEffect } from 'react';
import logoImage from '../asset/Givenchy SA_id1NNdwJGB_0.svg';
import elegantNavyImage from '../asset/collections/Elegant Navy.png';
import api from '../lib/api';

const ProductPage = ({
  onBack,
  productType,
  heroImage,
  heroTitle,
  heroDescription,
  onCartClick,
  cartItemCount = 0, // total items in cart (default 0)
  onProfileClick,
  onSearchClick,
  onMenuClick,
  onLogoClick,
  onProductClick,
  onAddToCart,
}) => {
  const getSizes = (type) => {
    if (type === 'womens-shoes') return ['36', '37', '38', '39', '40', '41'];
    if (type === 'mens-shoes') return ['40', '41', '42', '43', '44', '45'];
    if (type === 'womens-handbags' || type === 'mens-handbags') return ['Small', 'Medium', 'Large'];
    if (type === 'jewelry') return ['One Size', 'Small', 'Medium', 'Large'];
    return ['One Size'];
  };

  const [items, setItems] = useState([]);
  const [filteredItems, setFilteredItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const [selectedStyle, setSelectedStyle] = useState('all');
  const [selectedSize, setSelectedSize] = useState('all');
  const [priceRange, setPriceRange] = useState({ min: 0, max: 10000 });
  const [sortBy, setSortBy] = useState('default');

  const sizes = ['all', ...getSizes(productType)];
  const styles = ['all', ...new Set(items.map(p => p.style).filter(Boolean))];

  // Fetch products from backend
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const res = await api.get(`/products?category=${productType}`);
        const products = (res.data.products || []).map(p => ({
          ...p,
          image: p.image_url || heroImage || elegantNavyImage,
          availableSizes: getSizes(productType),
          style: p.category,
          size: getSizes(productType)[0] || 'One Size',
        }));
        setItems(products);
        setFilteredItems(products);
      } catch (err) {
        console.error('Failed to fetch products:', err);
        setItems([]);
        setFilteredItems([]);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [productType]);

  // Apply filters
  useEffect(() => {
    let filtered = [...items];

    if (selectedStyle !== 'all') {
      filtered = filtered.filter((item) => item.style === selectedStyle);
    }

    if (selectedSize !== 'all') {
      filtered = filtered.filter((item) => item.size === selectedSize);
    }

    filtered = filtered.filter(
      (item) => item.price >= priceRange.min && item.price <= priceRange.max
    );

    if (sortBy === 'price-low') {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      filtered.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'name') {
      filtered.sort((a, b) => a.name.localeCompare(b.name));
    }

    setFilteredItems(filtered);
  }, [items, selectedStyle, selectedSize, priceRange, sortBy]);

  return (
    <div className="min-h-screen bg-white">
      {/* Navbar with centered logo - no animation */}
      <header className="w-full fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100">
        <nav className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Left: Back button */}
            <div className="flex-1 flex items-center">
              <button
                onClick={onBack}
                className="text-sm font-medium tracking-wider uppercase hover:opacity-70 transition-opacity luxury-ease"
              >
                ← Back
              </button>
            </div>

            {/* Center: Logo - centered by default, no animation */}
            <div className="flex-1 flex justify-center">
              <button
                onClick={onLogoClick}
                className="cursor-pointer hover:opacity-70 transition-opacity luxury-ease"
                aria-label="Home"
              >
                <img
                  src={logoImage}
                  alt="Givenchy"
                  className="w-auto h-8 md:h-10 object-contain"
                />
              </button>
            </div>

            {/* Right: Icons */}
            <div className="flex-1 flex items-center justify-end gap-6">
              {/* Shopping Cart */}
              <CartIcon onClick={onCartClick} count={cartItemCount} />

              {/* Profile */}
              <button
                onClick={onProfileClick}
                className="hover:opacity-70 transition-opacity luxury-ease"
                aria-label="Profile"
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
                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                  />
                </svg>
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

      {/* Hero Section */}
      <section className="relative w-full h-[60vh] md:h-[70vh] overflow-hidden mt-20">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src={heroImage || elegantNavyImage}
            alt={heroTitle}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/20"></div>
        </div>

        {/* Content */}
        <div className="relative h-full flex items-center justify-center">
          <div className="text-center px-6 z-10">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-light tracking-widest uppercase text-white mb-4">
              {heroTitle}
            </h1>
            <p className="text-sm md:text-base text-white/90 tracking-wide max-w-2xl mx-auto">
              {heroDescription}
            </p>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-light tracking-wider uppercase text-center mb-12">
            Collection
          </h2>

          {/* Filters */}
          <div className="mb-12 space-y-6">
            <div className="flex flex-wrap items-center gap-6 justify-center">
              {/* Style Filter */}
              <div>
                <label className="block text-xs font-medium tracking-wider uppercase text-gray-600 mb-2">
                  Style
                </label>
                <select
                  value={selectedStyle}
                  onChange={(e) => setSelectedStyle(e.target.value)}
                  className="px-4 py-2 border border-gray-300 text-sm focus:outline-none focus:border-black transition-colors luxury-ease"
                >
                  {styles.map((style) => (
                    <option key={style} value={style}>
                      {style === 'all' ? 'All Styles' : style}
                    </option>
                  ))}
                </select>
              </div>

              {/* Size Filter */}
              <div>
                <label className="block text-xs font-medium tracking-wider uppercase text-gray-600 mb-2">
                  Size
                </label>
                <select
                  value={selectedSize}
                  onChange={(e) => setSelectedSize(e.target.value)}
                  className="px-4 py-2 border border-gray-300 text-sm focus:outline-none focus:border-black transition-colors luxury-ease"
                >
                  {sizes.map((size) => (
                    <option key={size} value={size}>
                      {size === 'all' ? 'All Sizes' : size}
                    </option>
                  ))}
                </select>
              </div>

              {/* Price Range */}
              <div>
                <label className="block text-xs font-medium tracking-wider uppercase text-gray-600 mb-2">
                  Price Range: ${priceRange.min} - ${priceRange.max}
                </label>
                <div className="flex gap-2 items-center">
                  <input
                    type="range"
                    min="0"
                    max="5000"
                    value={priceRange.max}
                    onChange={(e) =>
                      setPriceRange({
                        ...priceRange,
                        max: parseInt(e.target.value),
                      })
                    }
                    className="w-32"
                  />
                </div>
              </div>

              {/* Sort */}
              <div>
                <label className="block text-xs font-medium tracking-wider uppercase text-gray-600 mb-2">
                  Sort By
                </label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-4 py-2 border border-gray-300 text-sm focus:outline-none focus:border-black transition-colors luxury-ease"
                >
                  <option value="default">Default</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="name">Name: A to Z</option>
                </select>
              </div>
            </div>
          </div>

          {/* Products Grid */}
          {loading ? (
            <div className="text-center py-20">
              <p className="text-gray-600">Loading collection...</p>
            </div>
          ) : filteredItems.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-gray-600">
                No items found matching your filters.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredItems.map((item) => (
                <div
                  key={item.id}
                  className="group cursor-pointer"
                  onClick={() => onProductClick && onProductClick(item)}
                >
                  <div className="aspect-square overflow-hidden bg-gray-100 mb-4">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 luxury-ease"
                    />
                  </div>
                  <div className="text-center">
                    <h3 className="text-sm font-medium tracking-wider uppercase text-black mb-2">
                      {item.name}
                    </h3>
                    <p className="text-xs text-gray-600 mb-2">
                      {item.style || item.category} • Size {item.size}
                    </p>
                    <p className="text-base font-medium text-black">
                      ${item.price.toLocaleString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default ProductPage;