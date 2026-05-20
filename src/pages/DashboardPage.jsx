import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import { useBuilds } from '../context/BuildsContext';
import { loadJSON } from '../utils/storage';
import Footer from '../components/Footer';

export default function DashboardPage() {
  const { user } = useAuth();
  const { items: wishlist } = useWishlist();
  const { items: cart, total, removeFromCart, clearCart } = useCart();
  const { savedBuilds } = useBuilds();
  const rides = loadJSON('gt650_rides', []);
  const expenses = loadJSON('gt650_expenses', []);
  const serviceDue = loadJSON('gt650_service_due', '5,000 km');

  if (!user) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-4 bg-black">
        <p className="text-gray-400 mb-6">Sign in to access your GT 650 dashboard.</p>
        <Link to="/auth" className="px-8 py-3 rounded-full bg-red-700 font-bold text-sm uppercase tracking-wider">
          Sign In
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black py-12 px-4 md:px-12">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-black mb-2">Welcome, {user.name}</h1>
        <p className="text-gray-500 mb-10">Your GT 650 command centre</p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {[
            { label: 'Wishlist', value: wishlist.length },
            { label: 'Cart items', value: cart.length },
            { label: 'Saved builds', value: savedBuilds.length },
            { label: 'Tour rides', value: rides.length },
          ].map((s) => (
            <div key={s.label} className="glass-card p-6 rounded-2xl border border-zinc-800">
              <p className="text-3xl font-black text-red-500">{s.value}</p>
              <p className="text-xs uppercase tracking-widest text-gray-500 mt-1">{s.label}</p>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <section className="glass-card p-6 rounded-2xl border border-zinc-800">
            <h2 className="font-bold mb-4">Service reminder</h2>
            <p className="text-gray-400 text-sm">Next service due at <strong className="text-white">{serviceDue}</strong></p>
          </section>
          <section className="glass-card p-6 rounded-2xl border border-zinc-800 flex flex-col justify-between">
            <div>
              <h2 className="font-bold mb-4 flex items-center justify-between">
                <span>Your Cart</span>
                <span className="text-xs text-gray-500 font-normal">{cart.length} {cart.length === 1 ? 'item' : 'items'}</span>
              </h2>
              {cart.length === 0 ? (
                <p className="text-gray-500 text-sm">Your cart is empty.</p>
              ) : (
                <div className="space-y-3 max-h-[220px] overflow-y-auto mb-4 pr-1">
                  {cart.map((item) => (
                    <div key={item.id} className="flex items-center justify-between gap-3 bg-zinc-950/40 p-3 rounded-xl border border-zinc-800/60">
                      <div className="flex items-center gap-3 min-w-0">
                        <img src={item.img} alt={item.name} className="w-10 h-10 object-cover rounded-lg border border-zinc-800" />
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-white truncate">{item.name}</p>
                          <p className="text-[10px] text-gray-400">Qty: {item.qty} × ₹{item.price.toLocaleString('en-IN')}</p>
                        </div>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-gray-500 hover:text-red-500 transition-colors p-1"
                        aria-label="Remove item"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
            {cart.length > 0 && (
              <div className="border-t border-zinc-800 pt-4 mt-auto">
                <div className="flex justify-between items-baseline mb-3">
                  <span className="text-xs uppercase tracking-wider text-gray-500">Total</span>
                  <span className="text-xl font-black text-red-500">₹{total.toLocaleString('en-IN')}</span>
                </div>
                <button
                  onClick={() => clearCart()}
                  className="w-full text-center py-2 bg-red-700/10 hover:bg-red-700/20 text-red-400 hover:text-red-300 text-[10px] uppercase tracking-wider font-bold rounded-xl border border-red-900/20 transition-all"
                >
                  Clear Cart
                </button>
              </div>
            )}
          </section>
          <section className="glass-card p-6 rounded-2xl border border-zinc-800 lg:col-span-2">
            <h2 className="font-bold mb-4">Recent expenses</h2>
            {expenses.length === 0 ? (
              <p className="text-gray-500 text-sm">No expenses logged. Add entries from Analytics.</p>
            ) : (
              <ul className="space-y-2">
                {expenses.slice(0, 5).map((e, i) => (
                  <li key={i} className="flex justify-between text-sm text-gray-400">
                    <span>{e.label}</span>
                    <span>₹{e.amount}</span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      </div>
      <Footer />
    </div>
  );
}
