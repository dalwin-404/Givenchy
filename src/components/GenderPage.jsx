import CartIcon from './CartIcon';
import React, { useState, useEffect } from 'react';
import logoImage from '../asset/Givenchy SA_id1NNdwJGB_0.svg';
import menBackgroundImage from '../asset/image/Streetwear.png';
import womenBackgroundImage from '../asset/image/Stylish Women.png';

const GenderPage = ({
  onBack,
  gender,
  onCartClick,
  cartItemCount = 0, // total items in cart (default to 0)
  onProfileClick,
  onSearchClick,
  onMenuClick,
  onLogoClick,
  onProductClick,
  onAddToCart,
}) => {
  // Helper function to add available sizes for clothing
  const addAvailableSizes = (products) => {
    const sizeOptions = ['XS', 'S', 'M', 'L', 'XL'];
    return products.map((product) => ({
      ...product,
      availableSizes: sizeOptions,
    }));
  };

  // Generate product data based on gender
  const generateProducts = (genderType) => {
    const baseProducts = {
      men: [
        {
          id: 1,
          name: 'Classic Suit',
          price: 2500,
          category: 'Formal',
          size: 'L',
          description: 'Elegant classic suit',
        },
        {
          id: 2,
          name: 'Leather Jacket',
          price: 1890,
          category: 'Outerwear',
          size: 'M',
          description: 'Premium leather jacket',
        },
        {
          id: 3,
          name: 'Denim Jeans',
          price: 450,
          category: 'Casual',
          size: '32',
          description: 'Slim fit denim jeans',
        },
        {
          id: 4,
          name: 'Oxford Shirt',
          price: 320,
          category: 'Formal',
          size: 'L',
          description: 'Crisp white oxford shirt',
        },
        {
          id: 5,
          name: 'Wool Coat',
          price: 1650,
          category: 'Outerwear',
          size: 'L',
          description: 'Warm wool overcoat',
        },
        {
          id: 6,
          name: 'Polo Shirt',
          price: 180,
          category: 'Casual',
          size: 'M',
          description: 'Classic polo shirt',
        },
        {
          id: 7,
          name: 'Tuxedo',
          price: 3200,
          category: 'Formal',
          size: 'L',
          description: 'Elegant black tuxedo',
        },
        {
          id: 8,
          name: 'Hoodie',
          price: 250,
          category: 'Casual',
          size: 'XL',
          description: 'Comfortable hooded sweatshirt',
        },
        {
          id: 9,
          name: 'Bomber Jacket',
          price: 890,
          category: 'Outerwear',
          size: 'M',
          description: 'Stylish bomber jacket',
        },
        {
          id: 10,
          name: 'Chinos',
          price: 280,
          category: 'Casual',
          size: '32',
          description: 'Classic khaki chinos',
        },
        {
          id: 11,
          name: 'Blazer',
          price: 1200,
          category: 'Formal',
          size: 'L',
          description: 'Tailored navy blazer',
        },
        {
          id: 12,
          name: 'Sweater',
          price: 450,
          category: 'Casual',
          size: 'M',
          description: 'Knit pullover sweater',
        },
      ],
      women: [
        {
          id: 1,
          name: 'Evening Gown',
          price: 3200,
          category: 'Formal',
          size: 'M',
          description: 'Elegant evening dress',
        },
        {
          id: 2,
          name: 'Leather Jacket',
          price: 1650,
          category: 'Outerwear',
          size: 'S',
          description: 'Stylish leather jacket',
        },
        {
          id: 3,
          name: 'Silk Blouse',
          price: 580,
          category: 'Formal',
          size: 'M',
          description: 'Luxurious silk blouse',
        },
        {
          id: 4,
          name: 'Summer Dress',
          price: 720,
          category: 'Casual',
          size: 'S',
          description: 'Floral summer dress',
        },
        {
          id: 5,
          name: 'Wool Coat',
          price: 1450,
          category: 'Outerwear',
          size: 'M',
          description: 'Classic wool coat',
        },
        {
          id: 6,
          name: 'Jeans',
          price: 380,
          category: 'Casual',
          size: '28',
          description: 'Slim fit denim jeans',
        },
        {
          id: 7,
          name: 'Cocktail Dress',
          price: 1890,
          category: 'Formal',
          size: 'S',
          description: 'Elegant cocktail dress',
        },
        {
          id: 8,
          name: 'Cardigan',
          price: 420,
          category: 'Casual',
          size: 'M',
          description: 'Cozy knit cardigan',
        },
        {
          id: 9,
          name: 'Trench Coat',
          price: 1250,
          category: 'Outerwear',
          size: 'M',
          description: 'Timeless trench coat',
        },
        {
          id: 10,
          name: 'Blouse',
          price: 450,
          category: 'Formal',
          size: 'S',
          description: 'Classic white blouse',
        },
        {
          id: 11,
          name: 'Maxi Dress',
          price: 890,
          category: 'Casual',
          size: 'M',
          description: 'Flowing maxi dress',
        },
        {
          id: 12,
          name: 'Blazer',
          price: 1100,
          category: 'Formal',
          size: 'M',
          description: 'Tailored blazer',
        },
      ],
    };
    const products = baseProducts[genderType] || [];
    return addAvailableSizes(products);
  };

  const products = generateProducts(gender);
  const [items, setItems] = useState([]);
  const [filteredItems, setFilteredItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedSize, setSelectedSize] = useState('all');
  const [priceRange, setPriceRange] = useState({ min: 0, max: 5000 });
  const [sortBy, setSortBy] = useState('default');

  // Get unique categories and sizes
  const categories = ['all', ...new Set(products.map((p) => p.category))];
  const sizes = ['all', ...new Set(products.map((p) => p.size))];

  // Fetch images from Pexels API
  useEffect(() => {
    const fetchProductImages = async () => {
      try {
        setLoading(true);
        const PEXELS_API_KEY =
          import.meta.env.VITE_PEXELS_API_KEY ||
          'CgJL2ymwXvu3S1zP73NZ8LDCnjqoccThT6ALsQEmJUAxSN2D2Xib0qsY';

        const queries = products.map((product) => {
          const genderTerm = gender === 'men' ? 'men' : 'women';
          return `${genderTerm} luxury fashion clothing ${product.category
            } ${product.name.toLowerCase()}`;
        });

        const imagePromises = queries.map(async (query, index) => {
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
            const fallbackImage =
              gender === 'men' ? menBackgroundImage : womenBackgroundImage;
            const imageUrl =
              data.photos?.[0]?.src?.large ||
              data.photos?.[0]?.src?.original ||
              fallbackImage;

            return {
              ...products[index],
              image: imageUrl,
            };
          } catch (error) {
            console.warn(
              `Failed to fetch image for ${query}, using fallback:`,
              error
            );
            const fallbackImage =
              gender === 'men' ? menBackgroundImage : womenBackgroundImage;
            return {
              ...products[index],
              image: fallbackImage,
            };
          }
        });

        const itemsWithImages = await Promise.all(imagePromises);
        setItems(itemsWithImages);
        setFilteredItems(itemsWithImages);
      } catch (error) {
        console.error('Error fetching products from Pexels API:', error);
        const fallbackImage =
          gender === 'men' ? menBackgroundImage : womenBackgroundImage;
        const fallbackItems = products.map((product) => ({
          ...product,
          image: fallbackImage,
        }));
        setItems(fallbackItems);
        setFilteredItems(fallbackItems);
      } finally {
        setLoading(false);
      }
    };

    fetchProductImages();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Apply filters
  useEffect(() => {
    let filtered = [...items];

    if (selectedCategory !== 'all') {
      filtered = filtered.filter((item) => item.category === selectedCategory);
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
  }, [items, selectedCategory, selectedSize, priceRange, sortBy]);

  const genderTitle =
    gender === 'men' ? "Men's Collection" : "Women's Collection";
  const genderDescription =
    gender === 'men'
      ? "Discover our sophisticated range of men's luxury fashion, combining timeless elegance with modern style."
      : "Explore our exquisite collection of women's luxury fashion, designed for the modern woman.";

  // Use different background images based on gender
  const heroBackgroundImage =
    gender === 'men' ? menBackgroundImage : womenBackgroundImage;

  return (
    <div className="min-h-screen bg-white">
      {/* Navbar with centered logo - same as ProductPage */}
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

            {/* Center: Logo */}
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

      {/* Hero Section - same style as ProductPage */}
      <section className="relative w-full h-[60vh] md:h-[70vh] overflow-hidden mt-20">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src={heroBackgroundImage}
            alt={genderTitle}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/20"></div>
        </div>

        {/* Content */}
        <div className="relative h-full flex items-center justify-center">
          <div className="text-center px-6 z-10">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-light tracking-widest uppercase text-white mb-4">
              {genderTitle}
            </h1>
            <p className="text-sm md:text-base text-white/90 tracking-wide max-w-2xl mx-auto">
              {genderDescription}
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
              {/* Category Filter */}
              <div>
                <label className="block text-xs font-medium tracking-wider uppercase text-gray-600 mb-2">
                  Category
                </label>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="px-4 py-2 border border-gray-300 text-sm focus:outline-none focus:border-black transition-colors luxury-ease"
                >
                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {category === 'all' ? 'All Categories' : category}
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
                      {item.category} • Size {item.size}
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

export default GenderPage;