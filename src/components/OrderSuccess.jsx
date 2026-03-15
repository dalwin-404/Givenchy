import React, { useState, useEffect } from 'react';
import logoImage from '../asset/Givenchy SA_id1NNdwJGB_0.svg';
import Footer from './Footer';
import api from '../lib/api';

const OrderSuccess = ({
    onLogoClick,
    onTrackOrder,
    onContinueShopping,
    orderId: propOrderId,
}) => {
    const [order, setOrder] = useState(null);
    const [loading, setLoading] = useState(true);

    // Use prop orderId first, fallback to URL param
    const orderId = propOrderId || new URLSearchParams(window.location.search).get('orderId');

    useEffect(() => {
        if (orderId) fetchOrder();
        else setLoading(false);
    }, [orderId]);

    const fetchOrder = async () => {
        try {
            const res = await api.get(`/orders/${orderId}`);
            setOrder(res.data.order);
        } catch (err) {
            console.error('Failed to fetch order:', err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-white flex flex-col">
            {/* Navbar */}
            <header className="w-full fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100">
                <nav className="max-w-7xl mx-auto px-6 lg:px-8">
                    <div className="flex items-center justify-between h-20">
                        <div className="flex-1" />
                        <div className="flex-1 flex justify-center">
                            <button onClick={onLogoClick} className="cursor-pointer hover:opacity-70 transition-opacity">
                                <img src={logoImage} alt="Givenchy" className="w-auto h-8 md:h-10 object-contain" />
                            </button>
                        </div>
                        <div className="flex-1" />
                    </div>
                </nav>
            </header>

            <main className="flex-1 pt-20 flex items-center justify-center">
                <div className="max-w-lg mx-auto px-6 py-20 text-center">

                    {/* Success Icon */}
                    <div className="w-20 h-20 rounded-full bg-black flex items-center justify-center mx-auto mb-8">
                        <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 13l4 4L19 7" />
                        </svg>
                    </div>

                    <p className="text-xs font-medium tracking-widest uppercase text-gray-400 mb-3">
                        Order Confirmed
                    </p>
                    <h1 className="text-4xl font-light tracking-widest uppercase mb-4">
                        Thank You
                    </h1>
                    <p className="text-gray-500 text-sm leading-relaxed mb-2">
                        Your order has been placed and is being prepared with the greatest care.
                    </p>
                    <p className="text-gray-400 text-xs mb-10">
                        A confirmation email has been sent to you.
                    </p>

                    {/* Order Summary */}
                    {!loading && order && (
                        <div className="border border-gray-200 p-6 mb-10 text-left">
                            <div className="flex justify-between items-center mb-4">
                                <div>
                                    <p className="text-xs tracking-wider uppercase text-gray-400">Order Number</p>
                                    <p className="text-lg font-medium mt-1">#{order.id}</p>
                                </div>
                                <div className="text-right">
                                    <p className="text-xs tracking-wider uppercase text-gray-400">Total</p>
                                    <p className="text-lg font-medium mt-1">${Number(order.total).toLocaleString()}</p>
                                </div>
                            </div>

                            {/* Items */}
                            {order.order_items && order.order_items.length > 0 && (
                                <div className="border-t border-gray-100 pt-4 space-y-2">
                                    {order.order_items.map(item => (
                                        <div key={item.id} className="flex justify-between text-sm">
                                            <span className="text-gray-600">{item.products?.name} × {item.quantity}</span>
                                            <span>${(item.price * item.quantity).toLocaleString()}</span>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    )}

                    {/* Buttons */}
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <button
                            onClick={() => onTrackOrder && onTrackOrder(orderId)}
                            className="px-10 py-3 bg-black text-white hover:bg-gray-800 transition-colors text-sm font-medium tracking-wider uppercase"
                        >
                            Track Order
                        </button>
                        <button
                            onClick={onContinueShopping}
                            className="px-10 py-3 border border-black text-black hover:bg-black hover:text-white transition-colors text-sm font-medium tracking-wider uppercase"
                        >
                            Continue Shopping
                        </button>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default OrderSuccess;