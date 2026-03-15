import React, { useState, useEffect } from 'react';

const ProductDetail = ({ 
  product, 
  isOpen, 
  onClose, 
  onAddToCart 
}) => {
  const [selectedSize, setSelectedSize] = useState(product?.size || '');
  const [quantity, setQuantity] = useState(1);

  // Update selected size when product changes
  useEffect(() => {
    if (product?.size) {
      setSelectedSize(product.size);
    }
    setQuantity(1);
  }, [product]);

  if (!isOpen || !product) return null;

  const handleAddToCart = () => {
    onAddToCart({
      ...product,
      quantity,
      size: selectedSize,
    });
    onClose();
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 z-[130] transition-opacity duration-500 luxury-ease opacity-100"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="fixed inset-0 z-[140] flex items-center justify-center p-4 pointer-events-none">
        <div
          className="bg-white max-w-4xl w-full max-h-[90vh] overflow-y-auto pointer-events-auto"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center hover:opacity-70 transition-opacity luxury-ease z-10"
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

          <div className="flex flex-col md:flex-row">
            {/* Product Image */}
            <div className="w-full md:w-1/2 aspect-square md:aspect-auto">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Product Details */}
            <div className="w-full md:w-1/2 p-8 flex flex-col">
              <h1 className="text-3xl font-light tracking-wider uppercase text-black mb-4">
                {product.name}
              </h1>
              
              <p className="text-2xl font-medium text-black mb-6">
                ${product.price.toLocaleString()}
              </p>

              <p className="text-sm text-gray-600 mb-8 leading-relaxed">
                {product.description}
              </p>

              {/* Size Selection */}
              <div className="mb-6">
                <label className="block text-xs font-medium tracking-wider uppercase text-gray-600 mb-3">
                  Size
                </label>
                <select
                  value={selectedSize}
                  onChange={(e) => setSelectedSize(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 text-sm focus:outline-none focus:border-black transition-colors luxury-ease"
                >
                  {product.availableSizes && product.availableSizes.length > 0 ? (
                    product.availableSizes.map((size) => (
                      <option key={size} value={size}>
                        {size}
                      </option>
                    ))
                  ) : (
                    <option value={selectedSize}>{selectedSize}</option>
                  )}
                </select>
              </div>

              {/* Quantity Selection */}
              <div className="mb-8">
                <label className="block text-xs font-medium tracking-wider uppercase text-gray-600 mb-3">
                  Quantity
                </label>
                <div className="flex items-center border border-gray-300 w-fit">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-4 py-3 hover:bg-gray-100 transition-colors luxury-ease"
                  >
                    −
                  </button>
                  <span className="px-6 py-3 text-sm font-medium min-w-[4rem] text-center">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-4 py-3 hover:bg-gray-100 transition-colors luxury-ease"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Add to Cart Button */}
              <button
                onClick={handleAddToCart}
                className="w-full py-4 px-6 bg-black text-white hover:bg-gray-800 transition-colors luxury-ease text-sm font-medium tracking-wider uppercase mb-4"
              >
                Add to Bag
              </button>

              {/* Additional Info */}
              <div className="mt-auto pt-8 border-t border-gray-200 text-xs text-gray-600 space-y-2">
                <p>• Free shipping on orders over $500</p>
                <p>• Returns accepted within 30 days</p>
                <p>• Secure checkout</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ProductDetail;

