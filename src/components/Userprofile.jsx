import React, { useState, useEffect } from 'react';
import logoImage from '../asset/Givenchy SA_id1NNdwJGB_0.svg';
import Footer from './Footer';
import { useAuth } from '../context/AuthContext';
import api from '../lib/api';

const UserProfile = ({
    onBack,
    onCartClick,
    onProfileClick,
    onSearchClick,
    onMenuClick,
    onLogoClick,
    onTrackOrder,
}) => {
    const { user, logout } = useAuth();
    const [orders, setOrders] = useState([]);
    const [loadingOrders, setLoadingOrders] = useState(true);
    const [activeTab, setActiveTab] = useState('profile'); // 'profile' or 'orders'
    const [editing, setEditing] = useState(false);
    const [fullName, setFullName] = useState(user?.fullName || '');
    const [saveSuccess, setSaveSuccess] = useState('');
    const [saveError, setSaveError] = useState('');

    // Fetch user's orders on load
    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const res = await api.get('/orders');
                // Hide cancelled orders from user view — still kept in DB for admin/analytics
                setOrders(res.data.orders.filter(o => o.status !== 'cancelled'));
            } catch (err) {
                console.error('Failed to fetch orders:', err);
            } finally {
                setLoadingOrders(false);
            }
        };
        fetchOrders();
    }, []);

    const handleSaveProfile = async (e) => {
        e.preventDefault();
        setSaveError('');
        setSaveSuccess('');
        try {
            // Update name in localStorage for now
            const updatedUser = { ...user, fullName };
            localStorage.setItem('givenchy_user', JSON.stringify(updatedUser));
            setSaveSuccess('✅ Profile updated successfully!');
            setEditing(false);
            setTimeout(() => setSaveSuccess(''), 3000);
        } catch (err) {
            setSaveError('Failed to update profile. Please try again.');
        }
    };

    const getStatusColor = (status) => {
        const colors = {
            pending: 'bg-yellow-100 text-yellow-800',
            paid: 'bg-green-100 text-green-800',
            shipped: 'bg-blue-100 text-blue-800',
            delivered: 'bg-purple-100 text-purple-800',
            cancelled: 'bg-red-100 text-red-800',
        };
        return colors[status] || 'bg-gray-100 text-gray-800';
    };

    return (
        <div className="min-h-screen bg-white flex flex-col">
            {/* Navbar */}
            <header className="w-full fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100">
                <nav className="max-w-7xl mx-auto px-6 lg:px-8">
                    <div className="flex items-center justify-between h-20">
                        <div className="flex-1 flex items-center">
                            <button onClick={onBack} className="text-sm font-medium tracking-wider uppercase hover:opacity-70 transition-opacity luxury-ease">
                                ← Back
                            </button>
                        </div>
                        <div className="flex-1 flex justify-center">
                            <button onClick={onLogoClick} className="cursor-pointer hover:opacity-70 transition-opacity luxury-ease" aria-label="Home">
                                <img src={logoImage} alt="Givenchy" className="w-auto h-8 md:h-10 object-contain" />
                            </button>
                        </div>
                        <div className="flex-1 flex items-center justify-end gap-6">
                            <button onClick={onCartClick} className="hover:opacity-70 transition-opacity luxury-ease">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                                </svg>
                            </button>
                            <button onClick={onSearchClick} className="hover:opacity-70 transition-opacity luxury-ease">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                </svg>
                            </button>
                            <button onClick={onMenuClick} className="flex items-center gap-2 hover:opacity-70 transition-opacity luxury-ease">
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
                <div className="max-w-4xl mx-auto px-6 py-16">
                    <h1 className="text-4xl font-light tracking-widest uppercase text-center mb-12">
                        MY ACCOUNT
                    </h1>

                    {/* Avatar */}
                    <div className="flex flex-col items-center mb-12">
                        <div className="w-24 h-24 rounded-full bg-black flex items-center justify-center mb-4">
                            <span className="text-white text-3xl font-light uppercase">
                                {user?.fullName?.charAt(0) || user?.email?.charAt(0) || 'U'}
                            </span>
                        </div>
                        <h2 className="text-xl font-light tracking-wider">{user?.fullName || 'User'}</h2>
                        <p className="text-sm text-gray-500">{user?.email}</p>
                    </div>

                    {/* Tabs */}
                    <div className="flex border-b border-gray-200 mb-12">
                        <button
                            onClick={() => setActiveTab('profile')}
                            className={`px-8 py-4 text-sm font-medium tracking-wider uppercase transition-colors ${activeTab === 'profile'
                                ? 'border-b-2 border-black text-black'
                                : 'text-gray-500 hover:text-black'
                                }`}
                        >
                            Profile
                        </button>
                        <button
                            onClick={() => setActiveTab('orders')}
                            className={`px-8 py-4 text-sm font-medium tracking-wider uppercase transition-colors ${activeTab === 'orders'
                                ? 'border-b-2 border-black text-black'
                                : 'text-gray-500 hover:text-black'
                                }`}
                        >
                            Orders {orders.length > 0 && `(${orders.length})`}
                        </button>
                    </div>

                    {/* Profile Tab */}
                    {activeTab === 'profile' && (
                        <div className="max-w-md">
                            {saveSuccess && (
                                <div className="mb-6 p-4 bg-green-50 border border-green-200 text-green-700 text-sm">
                                    {saveSuccess}
                                </div>
                            )}
                            {saveError && (
                                <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 text-sm">
                                    {saveError}
                                </div>
                            )}

                            {editing ? (
                                <form onSubmit={handleSaveProfile} className="space-y-6">
                                    <div>
                                        <label className="block text-xs font-medium tracking-wider uppercase text-gray-600 mb-2">
                                            Full Name
                                        </label>
                                        <input
                                            type="text"
                                            value={fullName}
                                            onChange={(e) => setFullName(e.target.value)}
                                            className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-black transition-colors text-sm"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-medium tracking-wider uppercase text-gray-600 mb-2">
                                            Email
                                        </label>
                                        <input
                                            type="email"
                                            value={user?.email}
                                            disabled
                                            className="w-full px-4 py-3 border border-gray-200 bg-gray-50 text-gray-500 text-sm cursor-not-allowed"
                                        />
                                        <p className="text-xs text-gray-400 mt-1">Email cannot be changed</p>
                                    </div>
                                    <div className="flex gap-4">
                                        <button type="submit"
                                            className="px-8 py-3 bg-black text-white hover:bg-gray-800 transition-colors text-sm font-medium tracking-wider uppercase">
                                            Save Changes
                                        </button>
                                        <button type="button" onClick={() => setEditing(false)}
                                            className="px-8 py-3 border border-black text-black hover:bg-black hover:text-white transition-colors text-sm font-medium tracking-wider uppercase">
                                            Cancel
                                        </button>
                                    </div>
                                </form>
                            ) : (
                                <div className="space-y-6">
                                    <div className="border-b border-gray-100 pb-4">
                                        <p className="text-xs font-medium tracking-wider uppercase text-gray-500 mb-1">Full Name</p>
                                        <p className="text-sm text-black">{user?.fullName || '—'}</p>
                                    </div>
                                    <div className="border-b border-gray-100 pb-4">
                                        <p className="text-xs font-medium tracking-wider uppercase text-gray-500 mb-1">Email</p>
                                        <p className="text-sm text-black">{user?.email}</p>
                                    </div>
                                    <div className="flex gap-4 pt-4">
                                        <button onClick={() => setEditing(true)}
                                            className="px-8 py-3 border-2 border-black text-black hover:bg-black hover:text-white transition-colors text-sm font-medium tracking-wider uppercase">
                                            Edit Profile
                                        </button>
                                        <button onClick={() => { logout(); onBack(); }}
                                            className="px-8 py-3 bg-black text-white hover:bg-gray-800 transition-colors text-sm font-medium tracking-wider uppercase">
                                            Logout
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    )}

                    {/* Orders Tab */}
                    {activeTab === 'orders' && (
                        <div>
                            {loadingOrders ? (
                                <div className="text-center py-20">
                                    <p className="text-gray-500 text-sm tracking-wider">Loading orders...</p>
                                </div>
                            ) : orders.length === 0 ? (
                                <div className="text-center py-20">
                                    <svg className="w-16 h-16 text-gray-200 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                                    </svg>
                                    <p className="text-sm font-medium tracking-wider uppercase text-gray-500">No orders yet</p>
                                    <p className="text-xs text-gray-400 mt-2">Your orders will appear here</p>
                                </div>
                            ) : (
                                <div className="space-y-6">
                                    {orders.map((order) => (
                                        <div key={order.id} className="border border-gray-200 p-6">
                                            {/* Order Header */}
                                            <div className="flex items-center justify-between mb-4">
                                                <div>
                                                    <p className="text-xs font-medium tracking-wider uppercase text-gray-500">Order #{order.id}</p>
                                                    <p className="text-xs text-gray-400 mt-1">
                                                        {new Date(order.created_at).toLocaleDateString('en-US', {
                                                            year: 'numeric', month: 'long', day: 'numeric'
                                                        })}
                                                    </p>
                                                </div>
                                                <div className="flex items-center gap-4">
                                                    <span className={`px-3 py-1 text-xs font-medium tracking-wider uppercase rounded-full ${getStatusColor(order.status)}`}>
                                                        {order.status}
                                                    </span>
                                                    <p className="text-sm font-medium">${order.total.toLocaleString()}</p>
                                                    {onTrackOrder && (
                                                        <button
                                                            onClick={() => onTrackOrder(order.id)}
                                                            className="text-xs font-medium tracking-wider uppercase underline hover:no-underline"
                                                        >
                                                            Track
                                                        </button>
                                                    )}
                                                </div>
                                            </div>

                                            {/* Order Items */}
                                            {order.order_items && order.order_items.length > 0 && (
                                                <div className="space-y-3 pt-4 border-t border-gray-100">
                                                    {order.order_items.map((item) => (
                                                        <div key={item.id} className="flex justify-between text-sm">
                                                            <span className="text-gray-700">
                                                                {item.products?.name || 'Product'} × {item.quantity}
                                                            </span>
                                                            <span className="font-medium">
                                                                ${(item.price * item.quantity).toLocaleString()}
                                                            </span>
                                                        </div>
                                                    ))}
                                                </div>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default UserProfile;