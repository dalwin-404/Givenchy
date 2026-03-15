import CartIcon from './CartIcon';
import React, { useState } from 'react';
import logoImage from '../asset/Givenchy SA_id1NNdwJGB_0.svg';
import api from '../lib/api';

const Checkout = ({
  cartItems,
  onBack,
  onCompleteOrder,
  onCartClick,
  onProfileClick,
  onSearchClick,
  onMenuClick,
  onLogoClick,
  cartItemCount = 0,
}) => {
  const [step, setStep] = useState(1);
  const [shippingInfo, setShippingInfo] = useState({
    firstName: '', lastName: '', email: '', phone: '',
    address: '', city: '', state: '', zipCode: '', country: 'United States',
  });
  const [paymentInfo, setPaymentInfo] = useState({
    cardNumber: '', expiryDate: '', cvv: '', cardName: '',
  });

  // Extra fields
  const [orderNotes, setOrderNotes] = useState('');
  const [subscribeEmails, setSubscribeEmails] = useState(false);
  const [additionalInfo, setAdditionalInfo] = useState('');

  // Discount code state
  const [discountCode, setDiscountCode] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState(null);
  const [discountLoading, setDiscountLoading] = useState(false);
  const [discountError, setDiscountError] = useState('');

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const tax = subtotal * 0.1;
  const shipping = subtotal > 500 ? 0 : 50;
  const discountAmount = appliedDiscount ? appliedDiscount.discountAmount : 0;
  const total = subtotal + tax + shipping - discountAmount;

  const handleApplyDiscount = async () => {
    if (!discountCode.trim()) return;
    setDiscountLoading(true);
    setDiscountError('');
    try {
      const res = await api.post('/discounts/validate', {
        code: discountCode,
        orderTotal: subtotal + tax + shipping,
      });
      setAppliedDiscount(res.data);
    } catch (err) {
      setDiscountError(err.response?.data?.error || 'Invalid discount code.');
      setAppliedDiscount(null);
    } finally {
      setDiscountLoading(false);
    }
  };

  const handleRemoveDiscount = () => {
    setAppliedDiscount(null);
    setDiscountCode('');
    setDiscountError('');
  };

  const handleShippingSubmit = (e) => {
    e.preventDefault();
    setStep(2);
  };

  const handlePaymentSubmit = (e) => {
    e.preventDefault();
    setStep(3);
  };

  const [placing, setPlacing] = useState(false);
  const [orderError, setOrderError] = useState('');

  const handleCompleteOrder = async () => {
    setPlacing(true);
    setOrderError('');
    try {
      // 1. Create order in database
      const orderRes = await api.post('/orders', {
        items: cartItems.map(item => ({
          productId: item.id,
          quantity: item.quantity,
        }))
      });
      const orderId = orderRes.data.order.id;

      // 2. Create Stripe checkout session
      const paymentRes = await api.post('/payments/checkout', {
        orderId,
        discountCode: appliedDiscount?.code || null,
      });

      // 3. Redirect to Stripe
      if (paymentRes.data.checkoutUrl) {
        window.location.href = paymentRes.data.checkoutUrl;
      } else {
        throw new Error('No checkout URL returned from Stripe.');
      }
    } catch (err) {
      console.error('Order error:', err);
      setOrderError(err.response?.data?.error || 'Something went wrong. Please try again.');
      setPlacing(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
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
              <CartIcon onClick={onCartClick} count={cartItemCount} />
              <button onClick={onProfileClick} className="hover:opacity-70 transition-opacity luxury-ease" aria-label="Profile">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </button>
              <button onClick={onSearchClick} className="hover:opacity-70 transition-opacity luxury-ease" aria-label="Search">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>
              <button onClick={onMenuClick} className="flex items-center gap-2 hover:opacity-70 transition-opacity luxury-ease" aria-label="Menu">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
                <span className="text-sm font-medium tracking-wider uppercase hidden sm:inline">MENU</span>
              </button>
            </div>
          </div>
        </nav>
      </header>

      {/* Main Content */}
      <main className="pt-20 pb-20">
        <div className="max-w-6xl mx-auto px-6 py-12">
          <h1 className="text-4xl font-light tracking-wider uppercase text-center mb-12">
            Checkout
          </h1>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2">
              {/* Step 1: Shipping Information */}
              {step === 1 && (
                <form onSubmit={handleShippingSubmit} className="space-y-6">
                  <h2 className="text-2xl font-light tracking-wider uppercase mb-6">
                    Shipping Information
                  </h2>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-medium tracking-wider uppercase text-gray-600 mb-2">
                        First Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={shippingInfo.firstName}
                        onChange={(e) => setShippingInfo({ ...shippingInfo, firstName: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-black transition-colors luxury-ease"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium tracking-wider uppercase text-gray-600 mb-2">
                        Last Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={shippingInfo.lastName}
                        onChange={(e) => setShippingInfo({ ...shippingInfo, lastName: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-black transition-colors luxury-ease"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium tracking-wider uppercase text-gray-600 mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={shippingInfo.email}
                      onChange={(e) => setShippingInfo({ ...shippingInfo, email: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-black transition-colors luxury-ease"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium tracking-wider uppercase text-gray-600 mb-2">
                      Phone *
                    </label>
                    <input
                      type="tel"
                      required
                      value={shippingInfo.phone}
                      onChange={(e) => setShippingInfo({ ...shippingInfo, phone: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-black transition-colors luxury-ease"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium tracking-wider uppercase text-gray-600 mb-2">
                      Address *
                    </label>
                    <input
                      type="text"
                      required
                      value={shippingInfo.address}
                      onChange={(e) => setShippingInfo({ ...shippingInfo, address: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-black transition-colors luxury-ease"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                      <label className="block text-xs font-medium tracking-wider uppercase text-gray-600 mb-2">
                        City *
                      </label>
                      <input
                        type="text"
                        required
                        value={shippingInfo.city}
                        onChange={(e) => setShippingInfo({ ...shippingInfo, city: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-black transition-colors luxury-ease"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium tracking-wider uppercase text-gray-600 mb-2">
                        State *
                      </label>
                      <input
                        type="text"
                        required
                        value={shippingInfo.state}
                        onChange={(e) => setShippingInfo({ ...shippingInfo, state: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-black transition-colors luxury-ease"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium tracking-wider uppercase text-gray-600 mb-2">
                        Zip Code *
                      </label>
                      <input
                        type="text"
                        required
                        value={shippingInfo.zipCode}
                        onChange={(e) => setShippingInfo({ ...shippingInfo, zipCode: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-black transition-colors luxury-ease"
                      />
                    </div>
                  </div>

                  {/* Additional Information */}
                  <div>
                    <label className="block text-xs font-medium tracking-wider uppercase text-gray-600 mb-2">
                      Additional Information (Optional)
                    </label>
                    <input
                      type="text"
                      value={additionalInfo}
                      onChange={(e) => setAdditionalInfo(e.target.value)}
                      placeholder="e.g. Apartment number, delivery instructions..."
                      className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-black transition-colors luxury-ease"
                    />
                  </div>

                  {/* Order Notes */}
                  <div>
                    <label className="block text-xs font-medium tracking-wider uppercase text-gray-600 mb-2">
                      Order Notes (Optional)
                    </label>
                    <textarea
                      rows={3}
                      value={orderNotes}
                      onChange={(e) => setOrderNotes(e.target.value)}
                      placeholder="Any special requests or notes for your order..."
                      className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-black transition-colors luxury-ease resize-none"
                    />
                  </div>

                  {/* Checkboxes */}
                  <div className="space-y-3 pt-2">
                    <label className="flex items-start gap-3 cursor-pointer group">
                      <input
                        type="checkbox"
                        checked={subscribeEmails}
                        onChange={(e) => setSubscribeEmails(e.target.checked)}
                        className="mt-0.5 w-4 h-4 border-gray-300 accent-black"
                      />
                      <span className="text-sm text-gray-600 group-hover:text-black transition-colors">
                        I would like to receive exclusive emails with discounts and product information from Givenchy.
                      </span>
                    </label>
                  </div>

                  {/* Items in Order Summary */}
                  <div className="border-t border-gray-200 pt-6">
                    <h3 className="text-xs font-medium tracking-widest uppercase text-gray-500 mb-4">Your Items</h3>
                    <div className="space-y-4">
                      {cartItems.map((item) => (
                        <div key={item.id} className="flex gap-4 items-center">
                          <div className="w-16 h-16 flex-shrink-0 bg-gray-50 overflow-hidden">
                            {item.image ? (
                              <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center">
                                <svg className="w-6 h-6 text-gray-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                </svg>
                              </div>
                            )}
                          </div>
                          <div className="flex-1">
                            <p className="text-sm font-medium tracking-wider">{item.name}</p>
                            <p className="text-xs text-gray-500">Size: {item.size} • Qty: {item.quantity}</p>
                          </div>
                          <p className="text-sm font-medium">${(item.price * item.quantity).toLocaleString()}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full md:w-auto px-8 py-4 bg-black text-white hover:bg-gray-800 transition-colors luxury-ease text-sm font-medium tracking-wider uppercase"
                  >
                    Continue to Payment
                  </button>
                </form>
              )}

              {/* Step 2: Payment Information */}
              {step === 2 && (
                <form onSubmit={handlePaymentSubmit} className="space-y-6">
                  <h2 className="text-2xl font-light tracking-wider uppercase mb-6">
                    Payment Information
                  </h2>

                  <div>
                    <label className="block text-xs font-medium tracking-wider uppercase text-gray-600 mb-2">
                      Card Number *
                    </label>
                    <input
                      type="text" autoComplete='off'
                      required
                      placeholder="1234 5678 9012 3456"
                      maxLength={19}
                      value={paymentInfo.cardNumber}
                      onChange={(e) => {
                        const value = e.target.value.replace(/\s/g, '').replace(/\D/g, '').match(/.{1,4}/g)?.join(' ') || e.target.value.replace(/\s/g, '').replace(/\D/g, '');
                        setPaymentInfo({ ...paymentInfo, cardNumber: value });
                      }}
                      className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-black transition-colors luxury-ease"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium tracking-wider uppercase text-gray-600 mb-2">
                      Cardholder Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={paymentInfo.cardName}
                      onChange={(e) => setPaymentInfo({ ...paymentInfo, cardName: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-black transition-colors luxury-ease"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-medium tracking-wider uppercase text-gray-600 mb-2">
                        Expiry Date *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="MM/YY"
                        maxLength={5}
                        value={paymentInfo.expiryDate}
                        onChange={(e) => {
                          let value = e.target.value.replace(/\D/g, '');
                          if (value.length >= 2) {
                            value = value.slice(0, 2) + '/' + value.slice(2, 4);
                          }
                          setPaymentInfo({ ...paymentInfo, expiryDate: value });
                        }}
                        className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-black transition-colors luxury-ease"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium tracking-wider uppercase text-gray-600 mb-2">
                        CVV *
                      </label>
                      <input
                        type="text"
                        required
                        maxLength={4}
                        value={paymentInfo.cvv}
                        onChange={(e) => setPaymentInfo({ ...paymentInfo, cvv: e.target.value.replace(/\D/g, '') })}
                        className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-black transition-colors luxury-ease"
                      />
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="px-8 py-4 border-2 border-black text-black hover:bg-black hover:text-white transition-colors luxury-ease text-sm font-medium tracking-wider uppercase"
                    >
                      Back
                    </button>
                    <button
                      type="submit"
                      className="px-8 py-4 bg-black text-white hover:bg-gray-800 transition-colors luxury-ease text-sm font-medium tracking-wider uppercase"
                    >
                      Review Order
                    </button>
                  </div>
                </form>
              )}

              {/* Step 3: Order Review */}
              {step === 3 && (
                <div className="space-y-6">
                  <h2 className="text-2xl font-light tracking-wider uppercase mb-6">
                    Order Summary
                  </h2>

                  {/* Order Items */}
                  <div className="space-y-4 mb-8">
                    {cartItems.map((item) => (
                      <div key={item.id} className="flex gap-4 pb-4 border-b border-gray-200">
                        <div className="w-20 h-20 flex-shrink-0 overflow-hidden bg-gray-100">
                          <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-sm font-medium tracking-wider uppercase text-black mb-1">
                            {item.name}
                          </h3>
                          <p className="text-xs text-gray-600 mb-2">
                            {item.style || item.category} • Size {item.size} • Qty {item.quantity}
                          </p>
                          <p className="text-sm font-medium text-black">
                            ${(item.price * item.quantity).toLocaleString()}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Shipping Address */}
                  <div className="mb-8">
                    <h3 className="text-sm font-medium tracking-wider uppercase text-black mb-3">
                      Shipping Address
                    </h3>
                    <p className="text-sm text-gray-600">
                      {shippingInfo.firstName} {shippingInfo.lastName}<br />
                      {shippingInfo.address}<br />
                      {shippingInfo.city}, {shippingInfo.state} {shippingInfo.zipCode}<br />
                      {shippingInfo.country}
                    </p>
                  </div>

                  <div className="flex gap-4">
                    <button
                      onClick={() => setStep(2)}
                      className="px-8 py-4 border-2 border-black text-black hover:bg-black hover:text-white transition-colors luxury-ease text-sm font-medium tracking-wider uppercase"
                    >
                      Back
                    </button>
                    <button
                      onClick={handleCompleteOrder}
                      disabled={placing}
                      className="px-8 py-4 bg-black text-white hover:bg-gray-800 transition-colors luxury-ease text-sm font-medium tracking-wider uppercase disabled:opacity-50"
                    >
                      {placing ? 'Processing...' : 'Complete Order'}
                    </button>
                  </div>
                  {orderError && (
                    <p className="text-red-500 text-sm mt-3">{orderError}</p>
                  )}
                </div>
              )}
            </div>

            {/* Order Summary Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 bg-gray-50 p-6">
                <h3 className="text-lg font-light tracking-wider uppercase mb-6">
                  Order Summary
                </h3>

                <div className="space-y-4 mb-6">
                  {cartItems.map((item) => (
                    <div key={item.id} className="flex justify-between text-sm">
                      <span className="text-gray-600">
                        {item.name} × {item.quantity}
                      </span>
                      <span className="font-medium">
                        ${(item.price * item.quantity).toLocaleString()}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="border-t border-gray-200 pt-4 space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Subtotal</span>
                    <span className="font-medium">${subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Tax</span>
                    <span className="font-medium">${tax.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Shipping</span>
                    <span className="font-medium">
                      {shipping === 0 ? 'Free' : `$${shipping}`}
                    </span>
                  </div>

                  {/* Discount Code Input */}
                  <div className="pt-3 border-t border-gray-100">
                    {appliedDiscount ? (
                      <div className="flex items-center justify-between bg-green-50 border border-green-200 px-3 py-2">
                        <div>
                          <p className="text-xs font-medium text-green-700">{appliedDiscount.code}</p>
                          <p className="text-xs text-green-600">-${appliedDiscount.discountAmount.toFixed(2)} off</p>
                        </div>
                        <button onClick={handleRemoveDiscount} className="text-xs text-red-500 hover:underline">Remove</button>
                      </div>
                    ) : (
                      <div>
                        <div className="flex gap-2">
                          <input
                            type="text"
                            value={discountCode}
                            onChange={(e) => setDiscountCode(e.target.value.toUpperCase())}
                            onKeyDown={(e) => e.key === 'Enter' && handleApplyDiscount()}
                            placeholder="Discount code"
                            className="flex-1 px-3 py-2 border border-gray-300 focus:outline-none focus:border-black text-xs uppercase"
                          />
                          <button
                            onClick={handleApplyDiscount}
                            disabled={discountLoading}
                            className="px-3 py-2 bg-black text-white text-xs font-medium tracking-wider uppercase hover:bg-gray-800 disabled:opacity-50"
                          >
                            {discountLoading ? '...' : 'Apply'}
                          </button>
                        </div>
                        {discountError && <p className="text-xs text-red-500 mt-1">{discountError}</p>}
                      </div>
                    )}
                  </div>

                  {/* Discount line */}
                  {appliedDiscount && (
                    <div className="flex justify-between text-sm text-green-600">
                      <span>Discount</span>
                      <span>-${discountAmount.toFixed(2)}</span>
                    </div>
                  )}

                  <div className="flex justify-between pt-4 border-t border-gray-200">
                    <span className="text-base font-medium tracking-wider uppercase">Total</span>
                    <span className="text-base font-medium">${total.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Checkout;