import CartIcon from './CartIcon';
import React, { useState, useEffect } from 'react';
import logoImage from '../asset/Givenchy SA_id1NNdwJGB_0.svg';
import elegantNavyImage from '../asset/collections/Elegant Navy.png';

const WomenShoePage = ({ onBack, onCartClick, onProfileClick, onSearchClick, onMenuClick, onLogoClick }) => {
  // Product data (prices, styles, sizes, etc.)
  const shoeProducts = [
    {
      id: 1,
      name: 'Elegant Navy Heels',
      price: 1290,
      style: 'Heels',
      size: '38',
      description: 'Classic navy blue high heels',
    },
    {
      id: 2,
      name: 'Luxury Black Pumps',
      price: 1450,
      style: 'Heels',
      size: '37',
      description: 'Sophisticated black pumps',
    },
    {
      id: 3,
      name: 'Designer Flats',
      price: 890,
      style: 'Flats',
      size: '39',
      description: 'Comfortable designer flats',
    },
    {
      id: 4,
      name: 'Ankle Boots',
      price: 1650,
      style: 'Boots',
      size: '38',
      description: 'Stylish ankle boots',
    },
    {
      id: 5,
      name: 'Summer Sandals',
      price: 750,
      style: 'Sandals',
      size: '36',
      description: 'Elegant summer sandals',
    },
    {
      id: 6,
      name: 'Platform Heels',
      price: 1390,
      style: 'Heels',
      size: '40',
      description: 'Modern platform heels',
    },
    {
      id: 7,
      name: 'Classic Pumps',
      price: 1120,
      style: 'Heels',
      size: '39',
      description: 'Timeless classic pumps',
    },
    {
      id: 8,
      name: 'Comfort Flats',
      price: 680,
      style: 'Flats',
      size: '37',
      description: 'Everyday comfort flats',
    },
    {
      id: 9,
      name: 'Knee High Boots',
      price: 1890,
      style: 'Boots',
      size: '38',
      description: 'Elegant knee high boots',
    },
    {
      id: 10,
      name: 'Strappy Sandals',
      price: 920,
      style: 'Sandals',
      size: '36',
      description: 'Delicate strappy sandals',
    },
    {
      id: 11,
      name: 'Stiletto Heels',
      price: 1580,
      style: 'Heels',
      size: '41',
      description: 'Sophisticated stiletto heels',
    },
    {
      id: 12,
      name: 'Ballet Flats',
      price: 650,
      style: 'Flats',
      size: '38',
      description: 'Chic ballet flats',
    },
    {
      id: 13,
      name: 'Wedge Heels',
      price: 1350,
      style: 'Heels',
      size: '39',
      description: 'Comfortable wedge heels',
    },
    {
      id: 14,
      name: 'Oxford Flats',
      price: 850,
      style: 'Flats',
      size: '40',
      description: 'Classic oxford style flats',
    },
    {
      id: 15,
      name: 'Ankle Strap Heels',
      price: 1420,
      style: 'Heels',
      size: '38',
      description: 'Elegant ankle strap design',
    },
    {
      id: 16,
      name: 'Mule Heels',
      price: 1180,
      style: 'Heels',
      size: '37',
      description: 'Trendy mule style heels',
    },
    {
      id: 17,
      name: 'Espadrille Flats',
      price: 720,
      style: 'Flats',
      size: '39',
      description: 'Casual espadrille flats',
    },
    {
      id: 18,
      name: 'Mary Jane Heels',
      price: 1280,
      style: 'Heels',
      size: '38',
      description: 'Vintage-inspired Mary Jane heels',
    },
    {
      id: 19,
      name: 'Block Heel Sandals',
      price: 1080,
      style: 'Sandals',
      size: '37',
      description: 'Comfortable block heel sandals',
    },
    {
      id: 20,
      name: 'Pointed Toe Flats',
      price: 780,
      style: 'Flats',
      size: '39',
      description: 'Elegant pointed toe design',
    },
    {
      id: 21,
      name: 'Peep Toe Heels',
      price: 1320,
      style: 'Heels',
      size: '38',
      description: 'Sophisticated peep toe heels',
    },
    {
      id: 22,
      name: 'Slip-On Sneakers',
      price: 690,
      style: 'Flats',
      size: '40',
      description: 'Casual slip-on style',
    },
    {
      id: 23,
      name: 'Crystal Heels',
      price: 1850,
      style: 'Heels',
      size: '37',
      description: 'Luxurious crystal embellishments',
    },
    {
      id: 24,
      name: 'Velvet Flats',
      price: 920,
      style: 'Flats',
      size: '38',
      description: 'Luxurious velvet material',
    },
  ];

  const [shoes, setShoes] = useState([]);
  const [filteredShoes, setFilteredShoes] = useState([]);
  const [loading, setLoading] = useState(true);

  // Filter states
  const [selectedStyle, setSelectedStyle] = useState('all');
  const [selectedSize, setSelectedSize] = useState('all');
  const [priceRange, setPriceRange] = useState({ min: 0, max: 5000 });
  const [sortBy, setSortBy] = useState('default');

  // Fetch shoe images from Pexels API
  useEffect(() => {
    const fetchShoeImages = async () => {
      try {
        setLoading(true);

        // Replace with your Pexels API key
        const PEXELS_API_KEY =
          import.meta.env.VITE_PEXELS_API_KEY ||
          'CgJL2ymwXvu3S1zP73NZ8LDCnjqoccThT6ALsQEmJUAxSN2D2Xib0qsY';

        // Fetch images for different shoe types
        const shoeQueries = [
          'women high heels luxury',
          'women pumps elegant',
          'women flats designer',
          'women boots ankle',
          'women sandals summer',
          'women platform heels',
          'women classic pumps',
          'women comfort flats',
          'women knee high boots',
          'women strappy sandals',
          'women stiletto heels',
          'women ballet flats',
          'women wedge heels',
          'women oxford flats',
          'women ankle strap heels',
          'women mule heels',
          'women espadrille flats',
          'women mary jane heels',
          'women block heel sandals',
          'women pointed toe flats',
          'women peep toe heels',
          'women slip-on sneakers',
          'women crystal heels',
          'women velvet flats',
        ];

        // Fetch images from Pexels API
        const imagePromises = shoeQueries.map(async (query, index) => {
          try {
            const response = await fetch(
              `https://api.pexels.com/v1/search?query=${encodeURIComponent(
                query
              )}&per_page=1`,
              {
                headers: {
                  Authorization: PEXELS_API_KEY,
                },
              }
            );

            if (!response.ok) {
              throw new Error(`Failed to fetch image for ${query}`);
            }

            const data = await response.json();
            // Extract image URL from Pexels API response
            const imageUrl =
              data.photos?.[0]?.src?.large ||
              data.photos?.[0]?.src?.original ||
              elegantNavyImage;

            return {
              ...shoeProducts[index],
              image: imageUrl,
            };
          } catch (error) {
            console.warn(
              `Failed to fetch image for ${query}, using fallback:`,
              error
            );
            // Fallback to elegant navy image if API fails
            return {
              ...shoeProducts[index],
              image: elegantNavyImage,
            };
          }
        });

        const shoesWithImages = await Promise.all(imagePromises);
        setShoes(shoesWithImages);
        setFilteredShoes(shoesWithImages);
      } catch (error) {
        console.error('Error fetching shoes from Pexels API:', error);
        // Fallback to mock data with default images
        const fallbackShoes = shoeProducts.map((product) => ({
          ...product,
          image: elegantNavyImage,
        }));
        setShoes(fallbackShoes);
        setFilteredShoes(fallbackShoes);
      } finally {
        setLoading(false);
      }
    };

    fetchShoeImages();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Apply filters
  useEffect(() => {
    let filtered = [...shoes];

    // Filter by style
    if (selectedStyle !== 'all') {
      filtered = filtered.filter((shoe) => shoe.style === selectedStyle);
    }

    // Filter by size
    if (selectedSize !== 'all') {
      filtered = filtered.filter((shoe) => shoe.size === selectedSize);
    }

    // Filter by price range
    filtered = filtered.filter(
      (shoe) => shoe.price >= priceRange.min && shoe.price <= priceRange.max
    );

    // Sort
    if (sortBy === 'price-low') {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      filtered.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'name') {
      filtered.sort((a, b) => a.name.localeCompare(b.name));
    }

    setFilteredShoes(filtered);
  }, [shoes, selectedStyle, selectedSize, priceRange, sortBy]);

  const styles = ['all', 'Heels', 'Flats', 'Boots', 'Sandals'];
  const sizes = ['all', '36', '37', '38', '39', '40', '41'];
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
            src={elegantNavyImage}
            alt="Elegant Navy Shoes"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/20"></div>
        </div>

        {/* Content */}
        <div className="relative h-full flex items-center justify-center">
          <div className="text-center px-6 z-10">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-light tracking-widest uppercase text-white mb-4">
              Women's Shoes
            </h1>
            <p className="text-sm md:text-base text-white/90 tracking-wide max-w-2xl mx-auto">
              Discover our exclusive collection of luxury footwear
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
          ) : filteredShoes.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-gray-600">
                No shoes found matching your filters.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredShoes.map((shoe) => (
                <div key={shoe.id} className="group cursor-pointer">
                  <div className="aspect-square overflow-hidden bg-gray-100 mb-4">
                    <img
                      src={shoe.image}
                      alt={shoe.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 luxury-ease"
                    />
                  </div>
                  <div className="text-center">
                    <h3 className="text-sm font-medium tracking-wider uppercase text-black mb-2">
                      {shoe.name}
                    </h3>
                    <p className="text-xs text-gray-600 mb-2">
                      {shoe.style} • Size {shoe.size}
                    </p>
                    <p className="text-base font-medium text-black">
                      ${shoe.price.toLocaleString()}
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

export default WomenShoePage;