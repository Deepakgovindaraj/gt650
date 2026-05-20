import React from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { motion as Motion, AnimatePresence } from 'framer-motion';
import GT650Assistant from '../ai/GT650Assistant';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';

const NAV = [
  { to: '/', label: 'Home' },
  { to: '/explore', label: 'Explore' },
  { to: '/accessories', label: 'Accessories' },
  { to: '/customizer', label: 'Studio' },
  { to: '/touring', label: 'Touring' },
  { to: '/community', label: 'Community' },
  { to: '/analytics', label: 'Analytics' },
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/admin', label: 'Admin' },
];

export default function PlatformLayout({ children }) {
  const { pathname } = useLocation();
  const { user, logout } = useAuth();
  const [isCartOpen, setIsCartOpen] = React.useState(false);
  const { count, items, removeFromCart, clearCart, total, toast, setToast } = useCart();
  const isHome = pathname === '/';

  // Stripe Checkout states
  const [isCheckoutOpen, setIsCheckoutOpen] = React.useState(false);
  const [cardNo, setCardNo] = React.useState('');
  const [cardName, setCardName] = React.useState('');
  const [cardExpiry, setCardExpiry] = React.useState('');
  const [cardCvv, setCardCvv] = React.useState('');
  const [isFlipped, setIsFlipped] = React.useState(false);
  const [payStep, setPayStep] = React.useState('input'); // input -> processing -> success
  const [payMessage, setPayMessage] = React.useState('');
  const [invoiceId, setInvoiceId] = React.useState('');
  const [purchasedItems, setPurchasedItems] = React.useState([]);
  const [purchasedTotal, setPurchasedTotal] = React.useState(0);

  const handleCardNumberChange = (e) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length > 16) value = value.slice(0, 16);
    let formatted = value.match(/.{1,4}/g)?.join(' ') || value;
    setCardNo(formatted);
  };

  const handleExpiryChange = (e) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length > 4) value = value.slice(0, 4);
    if (value.length > 2) {
      setCardExpiry(value.slice(0, 2) + '/' + value.slice(2));
    } else {
      setCardExpiry(value);
    }
  };

  const handleCvvChange = (e) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length > 3) value = value.slice(0, 3);
    setCardCvv(value);
  };

  const handlePayment = (e) => {
    e.preventDefault();
    if (!cardNo || !cardName || !cardExpiry || !cardCvv) {
      alert("Please fill in all credit card details.");
      return;
    }
    setPurchasedItems([...items]);
    setPurchasedTotal(total);
    setPayStep('processing');
    setPayMessage('Securing Stripe Sandbox connection...');

    setTimeout(() => {
      setPayMessage('Authorizing credit transaction...');
      setTimeout(() => {
        setPayMessage('Confirming funds with Stripe bank...');
        setTimeout(() => {
          setInvoiceId('RE-GT-' + Math.floor(100000 + Math.random() * 900000));
          setPayStep('success');
          clearCart();
        }, 1200);
      }, 1000);
    }, 1000);
  };

  const closeCheckout = () => {
    setIsCheckoutOpen(false);
    setPayStep('input');
    setCardNo('');
    setCardName('');
    setCardExpiry('');
    setCardCvv('');
    setIsFlipped(false);
  };

  return (
    <div className="min-h-screen bg-gt-black text-white">
      {!isHome && (
        <header className="sticky top-0 z-50 border-b border-white/5 bg-black/75 backdrop-blur-xl print:hidden">
          <nav className="max-w-7xl mx-auto px-4 h-14 flex items-center justify-between gap-4">
            <Link to="/" className="flex items-center gap-2 shrink-0">
              <span className="w-1 h-6 bg-gt-red" />
              <span className="font-bebas text-xl tracking-wide">GT 650</span>
            </Link>
            <ul className="hidden lg:flex items-center gap-5 overflow-x-auto">
              {NAV.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className={`text-[10px] uppercase tracking-[0.15em] whitespace-nowrap transition-colors ${
                      pathname === item.to ? 'text-gt-red' : 'text-gray-500 hover:text-white'
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="flex items-center gap-4 shrink-0">
              <button
                type="button"
                onClick={() => setIsCartOpen(true)}
                className="relative p-2 text-gray-400 hover:text-white transition-colors"
                aria-label="Open cart"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                {count > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 text-[8px] font-black bg-gt-red text-white w-4 h-4 rounded-full flex items-center justify-center border border-black animate-pulse">
                    {count}
                  </span>
                )}
              </button>
              {user ? (
                <button
                  type="button"
                  onClick={logout}
                  className="text-[10px] uppercase tracking-widest text-gray-400 hover:text-white"
                >
                  Logout
                </button>
              ) : (
                <Link
                  to="/auth"
                  className="text-[10px] uppercase tracking-widest px-3 py-1.5 rounded-full border border-zinc-700 hover:border-red-600"
                >
                  Sign In
                </Link>
              )}
            </div>
          </nav>
        </header>
      )}

      {/* Cart Drawer */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            {/* Backdrop overlay */}
            <Motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="fixed inset-0 z-[10000] bg-black/60 backdrop-blur-sm"
            />

            {/* Sidebar drawer */}
            <Motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 z-[10001] w-full max-w-md h-full bg-zinc-950/95 backdrop-blur-xl border-l border-zinc-800 shadow-[0_0_50px_rgba(0,0,0,0.8)] flex flex-col"
            >
              {/* Header */}
              <div className="p-6 border-b border-zinc-800 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-1 h-5 bg-gt-red" />
                  <h2 className="text-lg font-bebas tracking-wider uppercase text-white">Shopping Cart</h2>
                </div>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="text-gray-400 hover:text-white p-1 hover:bg-zinc-900 rounded-lg transition-all"
                  aria-label="Close cart"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* Cart items list */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {items.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center">
                    <svg className="w-12 h-12 text-zinc-700 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                    </svg>
                    <p className="text-sm text-gray-400 font-medium">Your cart is empty</p>
                    <p className="text-xs text-gray-500 mt-1 max-w-[200px]">Add genuine GT 650 parts and accessories to get started.</p>
                  </div>
                ) : (
                  items.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-4 bg-zinc-900/60 p-4 rounded-2xl border border-zinc-800/80 hover:border-red-500/20 transition-all shadow-[0_4px_20px_rgba(0,0,0,0.2)]"
                    >
                      <div className="flex items-center gap-4 min-w-0">
                        <img
                          src={item.img}
                          alt={item.name}
                          className="w-12 h-12 object-cover rounded-xl border border-zinc-800"
                        />
                        <div className="min-w-0">
                          <p className="text-sm font-bold text-white truncate">{item.name}</p>
                          <p className="text-xs text-red-500 font-semibold mt-0.5">₹{item.price.toLocaleString('en-IN')}</p>
                          <p className="text-[10px] text-gray-500 mt-0.5 font-medium">Qty: {item.qty}</p>
                        </div>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-gray-500 hover:text-red-500 transition-colors p-2 hover:bg-zinc-900 rounded-lg shrink-0"
                        aria-label="Remove item from cart"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                  ))
                )}
              </div>

              {/* Subtotal and checkout section */}
              {items.length > 0 && (
                <div className="p-6 border-t border-zinc-900 bg-zinc-950">
                  <div className="flex justify-between items-baseline mb-4">
                    <span className="text-xs uppercase tracking-wider text-gray-400 font-semibold">Subtotal</span>
                    <span className="text-2xl font-black text-white">₹{total.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      onClick={() => clearCart()}
                      className="py-3 rounded-xl border border-zinc-800 text-xs font-bold text-gray-400 uppercase tracking-widest hover:bg-zinc-900 transition-all hover:text-white"
                    >
                      Clear
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setIsCartOpen(false);
                        setIsCheckoutOpen(true);
                      }}
                      className="py-3 rounded-xl bg-red-700 hover:bg-red-600 text-xs font-bold text-center text-white uppercase tracking-widest transition-all"
                    >
                      Checkout
                    </button>
                  </div>
                </div>
              )}
            </Motion.div>
          </>
        )}
      </AnimatePresence>

      <main>{children ?? <Outlet />}</main>
      <GT650Assistant />

      {/* STRIPE SANDBOX CHECKOUT MODAL OVERLAY */}
      <AnimatePresence>
        {isCheckoutOpen && (
          <div className="fixed inset-0 z-[99999] flex items-center justify-center bg-black/85 backdrop-blur-md p-4 overflow-y-auto">
            {/* Modal Box */}
            <Motion.div
              initial={{ scale: 0.9, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 30 }}
              className="relative w-full max-w-2xl bg-zinc-950 border border-zinc-800 rounded-3xl p-6 md:p-8 shadow-[0_0_80px_rgba(239,68,68,0.15)] max-h-[92vh] overflow-y-auto print:absolute print:inset-0 print:bg-white print:text-black print:p-0 print:border-none print:shadow-none"
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={closeCheckout}
                className="absolute top-6 right-6 p-2 rounded-xl text-gray-400 hover:text-white hover:bg-zinc-900 transition-all print:hidden"
              >
                <X size={20} />
              </button>

              {/* INPUT STEP */}
              {payStep === 'input' && (
                <div>
                  <div className="flex items-center gap-3 mb-6">
                    <span className="w-1.5 h-6 bg-red-600" />
                    <h2 className="text-2xl font-bebas tracking-wide uppercase">Stripe Sandbox Payment</h2>
                  </div>

                  <div className="grid md:grid-cols-12 gap-8 items-start">
                    {/* Visual Card Section */}
                    <div className="md:col-span-5 flex flex-col justify-center gap-4">
                      {/* Interactive Card */}
                      <div className="w-full flex justify-center py-4">
                        <div
                          className="relative w-72 h-44 cursor-pointer transition-transform duration-700"
                          style={{
                            transformStyle: 'preserve-3d',
                            transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
                          }}
                          onClick={() => setIsFlipped(!isFlipped)}
                        >
                          {/* Front */}
                          <div
                            className="absolute inset-0 rounded-2xl p-5 bg-gradient-to-br from-zinc-800 via-zinc-900 to-zinc-950 border border-zinc-700 text-white flex flex-col justify-between shadow-2xl"
                            style={{ backfaceVisibility: 'hidden' }}
                          >
                            <div className="flex justify-between items-start">
                              <div>
                                <p className="text-[7px] uppercase tracking-widest text-zinc-400 font-bold">Secure Sandbox Card</p>
                                <p className="text-[10px] font-black tracking-widest mt-1 text-red-500">GT650 BLACK CARD</p>
                              </div>
                              <span className="text-[10px] font-black italic text-zinc-400 tracking-wider">STRIPE TEST</span>
                            </div>
                            <div className="text-md font-mono tracking-[0.18em] my-3">
                              {cardNo || '•••• •••• •••• ••••'}
                            </div>
                            <div className="flex justify-between items-end">
                              <div className="min-w-0 flex-1 pr-2">
                                <p className="text-[6px] uppercase tracking-widest text-zinc-500 font-semibold">Cardholder</p>
                                <p className="text-[10px] uppercase font-bold tracking-wider truncate text-zinc-200">
                                  {cardName || 'RIDER'}
                                </p>
                              </div>
                              <div className="text-right shrink-0">
                                <p className="text-[6px] uppercase tracking-widest text-zinc-500 font-semibold">Expires</p>
                                <p className="text-[10px] font-mono text-zinc-200">{cardExpiry || 'MM/YY'}</p>
                              </div>
                            </div>
                          </div>

                          {/* Back */}
                          <div
                            className="absolute inset-0 rounded-2xl bg-gradient-to-br from-zinc-900 to-zinc-950 border border-zinc-700 text-white flex flex-col justify-between shadow-2xl"
                            style={{
                              backfaceVisibility: 'hidden',
                              transform: 'rotateY(180deg)',
                            }}
                          >
                            <div className="w-full h-8 bg-black mt-4" />
                            <div className="px-5 py-3 flex flex-col items-end">
                              <p className="text-[7px] uppercase tracking-widest text-zinc-500 mr-2 font-bold">CVV</p>
                              <div className="w-16 bg-zinc-800 border border-zinc-700 px-3 py-1 text-right text-[10px] font-mono text-zinc-200 rounded-md mt-0.5 italic">
                                {cardCvv || '•••'}
                              </div>
                            </div>
                            <div className="px-5 pb-3 text-[6px] text-zinc-500 font-mono text-center leading-normal">
                              STRIPE SANDBOX · DO NOT PUT REAL CREDENTIALS
                            </div>
                          </div>
                        </div>
                      </div>

                      <p className="text-center text-[10px] text-zinc-500 italic">
                        Tip: Click the card to flip it manually, or click the CVV input!
                      </p>

                      <div className="bg-zinc-900/50 rounded-2xl p-4 border border-zinc-800">
                        <p className="text-xs font-bold text-gray-300 uppercase tracking-widest mb-2 flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
                          Order Total
                        </p>
                        <div className="flex justify-between items-baseline text-sm">
                          <span className="text-zinc-500">Subtotal:</span>
                          <span className="font-mono text-zinc-300">₹{total.toLocaleString('en-IN')}</span>
                        </div>
                        <div className="flex justify-between items-baseline text-sm mt-1">
                          <span className="text-zinc-500">GST (18% Mock):</span>
                          <span className="font-mono text-zinc-300">₹{Math.round(total * 0.18).toLocaleString('en-IN')}</span>
                        </div>
                        <hr className="border-zinc-800 my-2" />
                        <div className="flex justify-between items-baseline">
                          <span className="text-xs uppercase font-bold tracking-wider text-white">Grand Total:</span>
                          <span className="text-lg font-black text-red-500 font-mono">₹{Math.round(total * 1.18).toLocaleString('en-IN')}</span>
                        </div>
                      </div>
                    </div>

                    {/* Inputs Form */}
                    <form onSubmit={handlePayment} className="md:col-span-7 space-y-4">
                      <div>
                        <label className="block text-xs uppercase tracking-wider text-gray-500 font-semibold mb-1">
                          Cardholder Name
                        </label>
                        <input
                          type="text"
                          required
                          value={cardName}
                          onChange={(e) => setCardName(e.target.value)}
                          placeholder="e.g. DEEPAK"
                          className="w-full px-4 py-3 bg-zinc-900 border border-zinc-800 rounded-xl text-sm text-white placeholder:text-gray-600 focus:outline-none focus:border-red-700/60"
                        />
                      </div>

                      <div>
                        <label className="block text-xs uppercase tracking-wider text-gray-500 font-semibold mb-1">
                          Card Number (Sandbox: 4242...)
                        </label>
                        <input
                          type="text"
                          required
                          value={cardNo}
                          onChange={handleCardNumberChange}
                          placeholder="4242 4242 4242 4242"
                          className="w-full px-4 py-3 bg-zinc-900 border border-zinc-800 rounded-xl text-sm text-white font-mono placeholder:text-gray-600 focus:outline-none focus:border-red-700/60"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs uppercase tracking-wider text-gray-500 font-semibold mb-1">
                            Expiry (MM/YY)
                          </label>
                          <input
                            type="text"
                            required
                            value={cardExpiry}
                            onChange={handleExpiryChange}
                            placeholder="12/28"
                            className="w-full px-4 py-3 bg-zinc-900 border border-zinc-800 rounded-xl text-sm text-white font-mono placeholder:text-gray-600 focus:outline-none focus:border-red-700/60"
                          />
                        </div>

                        <div>
                          <label className="block text-xs uppercase tracking-wider text-gray-500 font-semibold mb-1">
                            CVV
                          </label>
                          <input
                            type="password"
                            required
                            value={cardCvv}
                            onChange={handleCvvChange}
                            onFocus={() => setIsFlipped(true)}
                            onBlur={() => setIsFlipped(false)}
                            placeholder="123"
                            className="w-full px-4 py-3 bg-zinc-900 border border-zinc-800 rounded-xl text-sm text-white font-mono placeholder:text-gray-600 focus:outline-none focus:border-red-700/60"
                          />
                        </div>
                      </div>

                      <button
                        type="submit"
                        className="w-full py-4 bg-red-700 hover:bg-red-600 text-sm font-bold uppercase tracking-widest text-white rounded-xl transition-all shadow-[0_0_30px_rgba(190,15,15,0.4)] mt-4"
                      >
                        Authorize &amp; Pay ₹{Math.round(total * 1.18).toLocaleString('en-IN')}
                      </button>
                    </form>
                  </div>
                </div>
              )}

              {/* PROCESSING STEP */}
              {payStep === 'processing' && (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <div className="relative w-16 h-16 mb-8">
                    {/* Ring Spinner */}
                    <div className="absolute inset-0 rounded-full border-4 border-zinc-800" />
                    <div className="absolute inset-0 rounded-full border-4 border-t-red-600 animate-spin" />
                  </div>
                  <h3 className="text-xl font-bold uppercase tracking-wider text-white">
                    Processing Sandbox Order
                  </h3>
                  <p className="text-sm text-zinc-500 mt-2 animate-pulse">{payMessage}</p>
                </div>
              )}

              {/* SUCCESS STEP / PRINTABLE INVOICE */}
              {payStep === 'success' && (
                <div className="space-y-6">
                  {/* Digital Success Header */}
                  <div className="flex flex-col items-center text-center pb-6 border-b border-zinc-900 print:hidden">
                    <div className="w-12 h-12 bg-emerald-500/20 border border-emerald-500/30 rounded-full flex items-center justify-center text-emerald-400 mb-4 animate-bounce">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <h3 className="text-2xl font-bebas tracking-wide uppercase text-emerald-400">
                      Payment Authorized Successfully!
                    </h3>
                    <p className="text-xs text-zinc-500 mt-1 uppercase tracking-widest">
                      Stripe Sandbox Secure Transaction complete
                    </p>
                  </div>

                  {/* Printable Invoice Container */}
                  <div className="bg-zinc-900/40 rounded-3xl p-6 border border-zinc-800/80 max-w-xl mx-auto print:border-none print:bg-white print:text-black print:p-0 print:max-w-none">
                    {/* Invoice Brand Header */}
                    <div className="flex justify-between items-start border-b border-zinc-800 pb-4 mb-4 print:border-black">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="w-1 h-5 bg-red-600 print:bg-black" />
                          <h4 className="text-lg font-bebas tracking-wider uppercase text-white print:text-black">
                            Royal Enfield GT 650 Studio
                          </h4>
                        </div>
                        <p className="text-[9px] text-zinc-500 font-mono mt-0.5 print:text-black">
                          Official Digital Spec Configurator
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-[9px] text-zinc-500 uppercase tracking-widest print:text-black font-semibold">
                          Invoice ID
                        </p>
                        <p className="text-sm font-mono font-bold text-white print:text-black">
                          {invoiceId}
                        </p>
                      </div>
                    </div>

                    {/* Customer & Shipping Manifest */}
                    <div className="grid grid-cols-2 gap-4 text-xs mb-6 text-zinc-400 print:text-black">
                      <div>
                        <p className="uppercase tracking-widest text-[8px] text-zinc-600 font-bold">Configured By</p>
                        <p className="font-bold text-zinc-200 uppercase print:text-black mt-0.5">
                          {cardName || 'RIDER'}
                        </p>
                        <p className="text-[10px] text-zinc-500 print:text-black mt-0.5">
                          Customer Email: {user?.email || 'guest@rider.com'}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="uppercase tracking-widest text-[8px] text-zinc-600 font-bold">Estimated Dispatch</p>
                        <p className="font-bold text-zinc-200 print:text-black mt-0.5">
                          {new Date(Date.now() + 5 * 86400000).toLocaleDateString('en-IN', {
                            day: 'numeric',
                            month: 'short',
                            year: 'numeric',
                          })}
                        </p>
                        <p className="text-[10px] text-zinc-500 print:text-black mt-0.5">
                          Standard Courier Service
                        </p>
                      </div>
                    </div>

                    {/* Itemized Manifest Table */}
                    <div>
                      <p className="uppercase tracking-widest text-[8px] text-zinc-600 font-bold mb-2">Itemized Configuration</p>
                      <table className="w-full text-xs text-zinc-300 print:text-black">
                        <thead>
                          <tr className="border-b border-zinc-800 text-[10px] text-zinc-500 font-bold print:border-black uppercase">
                            <th className="text-left pb-1 font-semibold">Product Description</th>
                            <th className="text-center pb-1 font-semibold">Qty</th>
                            <th className="text-right pb-1 font-semibold">Unit Price</th>
                            <th className="text-right pb-1 font-semibold">Total</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-zinc-900/60 print:divide-zinc-200">
                          {purchasedItems.map((item) => (
                            <tr key={item.id} className="text-xs">
                              <td className="py-2 text-white print:text-black font-medium">{item.name}</td>
                              <td className="py-2 text-center text-zinc-400 print:text-black">{item.qty}</td>
                              <td className="py-2 text-right font-mono text-zinc-400 print:text-black">₹{item.price.toLocaleString('en-IN')}</td>
                              <td className="py-2 text-right font-mono text-white print:text-black font-semibold">₹{(item.price * item.qty).toLocaleString('en-IN')}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    {/* Financial Summary */}
                    <div className="border-t border-zinc-800 mt-6 pt-4 space-y-1.5 text-xs text-zinc-400 print:border-black print:text-black">
                      <div className="flex justify-between font-mono">
                        <span>Items Subtotal:</span>
                        <span>₹{purchasedTotal.toLocaleString('en-IN')}</span>
                      </div>
                      <div className="flex justify-between font-mono">
                        <span>CGST + SGST (18% Sandbox):</span>
                        <span>₹{Math.round(purchasedTotal * 0.18).toLocaleString('en-IN')}</span>
                      </div>
                      <div className="flex justify-between font-mono font-bold text-white print:text-black text-sm pt-2 border-t border-zinc-900 print:border-zinc-200">
                        <span className="uppercase tracking-wider">Amount Paid (Stripe Secure):</span>
                        <span className="text-red-500 print:text-black font-black">₹{Math.round(purchasedTotal * 1.18).toLocaleString('en-IN')}</span>
                      </div>
                    </div>

                    {/* Footer Seal */}
                    <div className="mt-8 pt-4 border-t border-zinc-800/60 text-center text-[8px] text-zinc-600 font-mono tracking-widest uppercase print:border-black print:text-black">
                      ★ Official Fan Project Spec Configurator receipt · SECURE STRIPE AUTHORIZED ★
                    </div>
                  </div>

                  {/* Action Bar */}
                  <div className="flex gap-4 max-w-xl mx-auto pt-4 print:hidden">
                    <button
                      onClick={() => window.print()}
                      className="flex-1 py-3 bg-zinc-900 border border-zinc-800 text-xs font-bold text-white uppercase tracking-widest rounded-xl hover:bg-zinc-800 transition-all flex items-center justify-center gap-2"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4" />
                      </svg>
                      Print Receipt
                    </button>
                    <button
                      onClick={closeCheckout}
                      className="flex-1 py-3 bg-red-700 hover:bg-red-600 text-xs font-bold text-white uppercase tracking-widest rounded-xl transition-all flex items-center justify-center gap-2"
                    >
                      Close Configurator
                    </button>
                  </div>
                </div>
              )}
            </Motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Toast Notification */}
      <AnimatePresence>
        {toast && (
          <Motion.div
            key={toast.id}
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="fixed top-20 right-6 z-[9999] flex items-center gap-3 px-4 py-3 rounded-xl border border-red-500/20 bg-black/80 backdrop-blur-xl shadow-[0_0_30px_rgba(190,15,15,0.25)] min-w-[280px]"
          >
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-red-600/20 flex items-center justify-center border border-red-500/30">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold text-white tracking-wide">
                {toast.message}
              </p>
              {toast.productName && (
                <p className="text-[10px] text-gray-400 truncate mt-0.5 font-medium">
                  {toast.productName}
                </p>
              )}
            </div>
            <button
              onClick={() => setToast(null)}
              className="text-gray-400 hover:text-white transition-colors p-1"
              aria-label="Close notification"
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </Motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
