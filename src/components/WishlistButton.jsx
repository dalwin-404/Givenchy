import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../lib/api';

// Drop this button onto any product card to add wishlist functionality
// Usage: <WishlistButton productId={product.id} onSignInRequired={...} />

const WishlistButton = ({ productId, onSignInRequired, className = '' }) => {
    const { user } = useAuth();
    const [inWishlist, setInWishlist] = useState(false);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (user && productId) checkWishlist();
    }, [user, productId]);

    const checkWishlist = async () => {
        try {
            const res = await api.get(`/wishlist/check/${productId}`);
            setInWishlist(res.data.inWishlist);
        } catch (err) {
            // silently fail
        }
    };

    const handleToggle = async (e) => {
        e.stopPropagation();
        e.preventDefault();

        if (!user) {
            if (onSignInRequired) onSignInRequired();
            return;
        }

        setLoading(true);
        try {
            if (inWishlist) {
                await api.delete(`/wishlist/${productId}`);
                setInWishlist(false);
            } else {
                await api.post('/wishlist', { productId });
                setInWishlist(true);
            }
        } catch (err) {
            console.error('Wishlist toggle failed:', err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <button
            onClick={handleToggle}
            disabled={loading}
            className={`w-9 h-9 bg-white rounded-full flex items-center justify-center shadow-sm hover:scale-110 transition-transform disabled:opacity-50 ${className}`}
            title={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
        >
            <svg
                className={`w-5 h-5 transition-colors ${inWishlist ? 'text-red-500' : 'text-gray-400 hover:text-red-400'}`}
                fill={inWishlist ? 'currentColor' : 'none'}
                stroke="currentColor"
                strokeWidth={1.5}
                viewBox="0 0 24 24"
            >
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                />
            </svg>
        </button>
    );
};

export default WishlistButton;