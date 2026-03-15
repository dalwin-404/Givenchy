import React, { useState, useEffect } from 'react';
import logoImage from '../asset/Givenchy SA_id1NNdwJGB_0.svg';
import Footer from './Footer';
import api from '../lib/api';

const OrderTracking = ({
    orderId: propOrderId,
    onBack,
    onLogoClick,
    onCartClick,
    onProfileClick,
    onSearchClick,
    onMenuClick,
}) => {
    const [order, setOrder] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    // Use prop orderId or fall back to URL param
    const orderId = propOrderId || new URLSearchParams(window.location.search).get('orderId');

    useEffect(() => {
        if (orderId) fetchOrder();
        else {
            setError('No order ID provided.');
            setLoading(false);
        }
    }, [orderId]);

    const fetchOrder = async () => {
        try {
            const res = await api.get(`/orders/${orderId}`);
            setOrder(res.data.order);
        } catch (err) {
            setError('Order not found or you do not have access.');
        } finally {
            setLoading(false);
        }
    };

    // Steps in order journey
    const steps = [
        {
            key: 'pending',
            label: 'Order Placed',
            description: 'Your order has been received',
            icon: (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
            )
        },
        {
            key: 'paid',
            label: 'Payment Confirmed',
            description: 'Payment has been successfully processed',
            icon: (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                </svg>
            )
        },
        {
            key: 'shipped',
            label: 'Shipped',
            description: 'Your order is on its way',
            icon: (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
                </svg>
            )
        },
        {
            key: 'delivered',
            label: 'Delivered',
            description: 'Your order has been delivered',
            icon: (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
            )
        },
    ];

    // Get index of current status
    const statusOrder = ['pending', 'paid', 'shipped', 'delivered'];
    const currentIndex = order ? statusOrder.indexOf(order.status) : -1;
    const isCancelled = order?.status === 'cancelled';

    const getStepState = (stepIndex) => {
        if (isCancelled) return 'cancelled';
        if (stepIndex < currentIndex) return 'completed';
        if (stepIndex === currentIndex) return 'current';
        return 'upcoming';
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
                <div className="max-w-2xl mx-auto px-6 py-16">
                    <h1 className="text-4xl font-light tracking-widest uppercase text-center mb-4">
                        ORDER TRACKING
                    </h1>

                    {loading ? (
                        <p className="text-center text-gray-500 text-sm tracking-wider py-20">Loading order...</p>
                    ) : error ? (
                        <div className="text-center py-20">
                            <p className="text-sm text-red-500 mb-6">{error}</p>
                            <button onClick={onBack}
                                className="px-10 py-3 bg-black text-white hover:bg-gray-800 transition-colors text-sm font-medium tracking-wider uppercase">
                                Go Back
                            </button>
                        </div>
                    ) : order && (
                        <>
                            {/* Order Info */}
                            <div className="flex justify-between items-center border-b border-gray-200 pb-6 mb-12">
                                <div>
                                    <p className="text-xs tracking-wider uppercase text-gray-400 mb-1">Order Number</p>
                                    <p className="text-xl font-medium">#{order.id}</p>
                                </div>
                                <div className="text-right">
                                    <p className="text-xs tracking-wider uppercase text-gray-400 mb-1">Date</p>
                                    <p className="text-sm">
                                        {new Date(order.created_at).toLocaleDateString('en-US', {
                                            year: 'numeric', month: 'long', day: 'numeric'
                                        })}
                                    </p>
                                </div>
                                <div className="text-right">
                                    <p className="text-xs tracking-wider uppercase text-gray-400 mb-1">Total</p>
                                    <p className="text-xl font-medium">${Number(order.total).toLocaleString()}</p>
                                </div>
                            </div>

                            {/* Cancelled State */}
                            {isCancelled ? (
                                <div className="text-center py-10 border border-red-200 bg-red-50">
                                    <svg className="w-12 h-12 text-red-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                    <p className="text-sm font-medium tracking-wider uppercase text-red-600">Order Cancelled</p>
                                    <p className="text-xs text-red-400 mt-2">This order has been cancelled</p>
                                </div>
                            ) : (
                                /* Status Timeline */
                                <div className="relative">
                                    {/* Vertical line */}
                                    <div className="absolute left-6 top-6 bottom-6 w-px bg-gray-200" />

                                    <div className="space-y-0">
                                        {steps.map((step, index) => {
                                            const state = getStepState(index);
                                            const isCompleted = state === 'completed';
                                            const isCurrent = state === 'current';
                                            const isUpcoming = state === 'upcoming';
                                            const isLast = index === steps.length - 1;

                                            return (
                                                <div key={step.key} className="relative flex items-start gap-6 pb-10">
                                                    {/* Step circle */}
                                                    <div className={`relative z-10 w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 transition-all ${isCompleted ? 'bg-black text-white' :
                                                        isCurrent ? 'bg-black text-white ring-4 ring-gray-200' :
                                                            'bg-white border-2 border-gray-200 text-gray-300'
                                                        }`}>
                                                        {isCompleted ? (
                                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                                            </svg>
                                                        ) : (
                                                            step.icon
                                                        )}
                                                    </div>

                                                    {/* Step content */}
                                                    <div className="flex-1 pt-2">
                                                        <div className="flex items-center gap-3">
                                                            <p className={`text-sm font-medium tracking-wider uppercase ${isUpcoming ? 'text-gray-300' : 'text-black'
                                                                }`}>
                                                                {step.label}
                                                            </p>
                                                            {isCurrent && (
                                                                <span className="px-2 py-0.5 bg-black text-white text-xs tracking-wider uppercase">
                                                                    Current
                                                                </span>
                                                            )}
                                                        </div>
                                                        <p className={`text-xs mt-1 ${isUpcoming ? 'text-gray-300' : 'text-gray-500'}`}>
                                                            {step.description}
                                                        </p>
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>
                            )}

                            {/* Order Items */}
                            {order.order_items && order.order_items.length > 0 && (
                                <div className="mt-8 border-t border-gray-200 pt-8">
                                    <h2 className="text-sm font-medium tracking-widest uppercase mb-6">Order Items</h2>
                                    <div className="space-y-4">
                                        {order.order_items.map(item => (
                                            <div key={item.id} className="flex items-center gap-4">
                                                {/* Product image or placeholder */}
                                                <div className="w-16 h-16 bg-gray-50 flex-shrink-0 overflow-hidden">
                                                    {item.products?.image_url ? (
                                                        <img src={item.products.image_url} alt={item.products?.name}
                                                            className="w-full h-full object-cover" />
                                                    ) : (
                                                        <div className="w-full h-full flex items-center justify-center">
                                                            <svg className="w-6 h-6 text-gray-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                                            </svg>
                                                        </div>
                                                    )}
                                                </div>
                                                <div className="flex-1">
                                                    <p className="text-sm font-medium">{item.products?.name}</p>
                                                    <p className="text-xs text-gray-400 mt-0.5">Qty: {item.quantity}</p>
                                                </div>
                                                <p className="text-sm font-medium">${(item.price * item.quantity).toLocaleString()}</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Delivered message */}
                            {order.status === 'delivered' && (
                                <div className="mt-10 p-6 bg-gray-50 border border-gray-200 text-center">
                                    <p className="text-sm font-medium tracking-wider uppercase mb-1">Order Delivered</p>
                                    <p className="text-xs text-gray-500">Thank you for shopping with Givenchy. We hope you enjoy your purchase.</p>
                                </div>
                            )}
                        </>
                    )}
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default OrderTracking;