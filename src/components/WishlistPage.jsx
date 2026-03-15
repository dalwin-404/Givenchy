import React, { useState, useEffect } from 'react';
import logoImage from '../asset/Givenchy SA_id1NNdwJGB_0.svg';
import Footer from './Footer';
import { useAuth } from '../context/AuthContext';
import api from '../lib/api';

const WishlistPage = ({
    onBack,
    onLogoClick,
    onCartClick,
    onProfileClick,
    onSearchClick,
    onMenuClick,
    onAddToCart,
    onProductClick,
}) => {
    const { user } = useAuth();
    const [wishlist, setWishlist] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (user) fetchWishlist();
        else setLoading(false);
    }, [user]);

    const fetchWishlist = async () => {
        try {
            const res = await api.get('/wishlist');
            setWishlist(res.data.wishlist);
        } catch (err) {
            console.error('Failed to fetch wishlist:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleRemove = async (productId) => {
        try {
            await api.delete(`/wishlist/${productId}`);
            setWishlist(prev => prev.filter(item => item.product_id !== productId));
        } catch (err) {
            console.error('Failed to remove from wishlist:', err);
        }
    };

    const handleAddToCart = (product) => {
        if (onAddToCart) onAddToCart(product);
    };

    return (
        <div className="min-h-screen bg-white flex flex-col">
            {/* Navbar */}
            <header className="w-full fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100">
                <nav className="max-w-7xl mx-auto px-6 lg:px-8">
                    <div className="flex items-center justify-between h-20">
                        <div className="flex-1 flex items-center">
                            <button onClick={onBack} className="text-sm font-medium tracking-wider uppercase hover:opacity-70 transition-opacity">
                                ← Back
                            </button>
                        </div>
                        <div className="flex-1 flex justify-center">
                            <button onClick={onLogoClick} className="cursor-pointer hover:opacity-70 transition-opacity">
                                <img src={logoImage} alt="Givenchy" className="w-auto h-8 md:h-10 object-contain" />
                            </button>
                        </div>
                        <div className="flex-1 flex items-center justify-end gap-6">
                            <button onClick={onCartClick} className="hover:opacity-70 transition-opacity">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                                </svg>
                            </button>
                            <button onClick={onProfileClick} className="hover:opacity-70 transition-opacity">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                </svg>
                            </button>
                            <button onClick={onSearchClick} className="hover:opacity-70 transition-opacity">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                </svg>
                            </button>
                            <button onClick={onMenuClick} className="flex items-center gap-2 hover:opacity-70 transition-opacity">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
                                </svg>
                                <span className="text-sm font-medium tracking-wider uppercase hidden sm:inline">MENU</span>
                            </button>
                        </div>
                    </div>
                </nav>
            </header>

            <main className="flex-1 pt-20">
                <div className="max-w-5xl mx-auto px-6 py-16">
                    <h1 className="text-4xl font-light tracking-widest uppercase text-center mb-4">
                        MY WISHLIST
                    </h1>
                    <p className="text-center text-gray-500 text-sm mb-16 tracking-wider">
                        {wishlist.length} {wishlist.length === 1 ? 'item' : 'items'} saved
                    </p>

                    {!user ? (
                        <div className="text-center py-20">
                            <svg className="w-16 h-16 text-gray-200 mx-auto mb-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                            </svg>
                            <p className="text-sm font-medium tracking-wider uppercase text-gray-500 mb-6">Sign in to view your wishlist</p>
                            <button onClick={onProfileClick}
                                className="px-10 py-3 bg-black text-white hover:bg-gray-800 transition-colors text-sm font-medium tracking-wider uppercase">
                                Sign In
                            </button>
                        </div>
                    ) : loading ? (
                        <div className="text-center py-20">
                            <p className="text-gray-500 text-sm tracking-wider">Loading wishlist...</p>
                        </div>
                    ) : wishlist.length === 0 ? (
                        <div className="text-center py-20">
                            <svg className="w-16 h-16 text-gray-200 mx-auto mb-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                            </svg>
                            <p className="text-sm font-medium tracking-wider uppercase text-gray-500 mb-2">Your wishlist is empty</p>
                            <p className="text-xs text-gray-400 mb-8">Save items you love by clicking the heart icon on any product</p>
                            <button onClick={onBack}
                                className="px-10 py-3 bg-black text-white hover:bg-gray-800 transition-colors text-sm font-medium tracking-wider uppercase">
                                Continue Shopping
                            </button>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                            {wishlist.map((item) => {
                                const product = item.products;
                                if (!product) return null;
                                return (
                                    <div key={item.id} className="group relative">
                                        {/* Product Image */}
                                        <div
                                            className="aspect-[3/4] bg-gray-50 overflow-hidden mb-4 cursor-pointer relative"
                                            onClick={() => onProductClick && onProductClick(product)}
                                        >
                                            {product.image_url ? (
                                                <img
                                                    src={product.image_url}
                                                    alt={product.name}
                                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                                                />
                                            ) : (
                                                <div className="w-full h-full flex items-center justify-center">
                                                    <svg className="w-16 h-16 text-gray-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                                    </svg>
                                                </div>
                                            )}

                                            {/* Remove heart button */}
                                            <button
                                                onClick={(e) => { e.stopPropagation(); handleRemove(product.id); }}
                                                className="absolute top-3 right-3 w-9 h-9 bg-white rounded-full flex items-center justify-center shadow-sm hover:bg-red-50 transition-colors"
                                                title="Remove from wishlist"
                                            >
                                                <svg className="w-5 h-5 text-red-500" fill="currentColor" viewBox="0 0 24 24">
                                                    <path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                                                </svg>
                                            </button>

                                            {/* Out of stock badge */}
                                            {product.stock === 0 && (
                                                <div className="absolute bottom-3 left-3 bg-black text-white text-xs px-3 py-1 tracking-wider uppercase">
                                                    Out of Stock
                                                </div>
                                            )}
                                        </div>

                                        {/* Product Info */}
                                        <div>
                                            <p className="text-xs text-gray-400 tracking-wider uppercase mb-1">{product.category}</p>
                                            <h3 className="text-sm font-medium tracking-wider mb-2">{product.name}</h3>
                                            <p className="text-sm text-gray-700 mb-4">${Number(product.price).toLocaleString()}</p>

                                            <button
                                                onClick={() => handleAddToCart(product)}
                                                disabled={product.stock === 0}
                                                className="w-full py-3 border border-black text-black hover:bg-black hover:text-white transition-colors text-xs font-medium tracking-wider uppercase disabled:opacity-40 disabled:cursor-not-allowed"
                                            >
                                                {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
                                            </button>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default WishlistPage;