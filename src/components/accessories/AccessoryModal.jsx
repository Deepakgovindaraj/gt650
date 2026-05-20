import React from 'react';
import { motion } from 'framer-motion';
import { X, ShoppingCart, Star } from 'lucide-react';
import { useWishlist } from '../../context/WishlistContext';

const Overlay = motion.div;
const Panel = motion.div;

export default function AccessoryModal({ product, related, onClose, onAddCart }) {
  const { toggleWishlist, isWishlisted } = useWishlist();

  return (
    <Overlay
      className="fixed inset-0 z-[90] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      onClick={onClose}
    >
      <Panel
        className="relative w-full max-w-lg rounded-3xl border border-zinc-800 bg-zinc-950 overflow-hidden shadow-2xl"
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/50 border border-zinc-700 hover:border-red-600"
          aria-label="Close"
        >
          <X size={18} />
        </button>
        <div className="h-56 overflow-hidden">
          <img src={product.img} alt={product.name} className="w-full h-full object-cover" />
        </div>
        <div className="p-6">
          <span className="text-[10px] uppercase tracking-widest text-red-500 font-semibold">{product.category}</span>
          <h3 className="text-2xl font-black mt-1 mb-2">{product.name}</h3>
          <div className="flex items-center gap-2 mb-3">
            <Star size={14} className="text-amber-400" fill="currentColor" />
            <span className="text-sm text-gray-400">{product.rating} · {product.tag}</span>
          </div>
          <p className="text-gray-400 text-sm leading-relaxed mb-4">{product.description}</p>
          <p className="text-2xl font-black text-red-500 mb-6">₹{product.price.toLocaleString('en-IN')}</p>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={onAddCart}
              className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-red-700 hover:bg-red-600 font-bold text-sm uppercase tracking-wider"
            >
              <ShoppingCart size={16} />
              Add to Cart
            </button>
            <button
              type="button"
              onClick={() => toggleWishlist(product)}
              className="px-4 py-3 rounded-xl border border-zinc-700 hover:border-red-600 text-sm"
            >
              {isWishlisted(product.id) ? 'Saved' : 'Wishlist'}
            </button>
          </div>
          {related?.length > 0 && (
            <div className="mt-6 pt-6 border-t border-zinc-800">
              <p className="text-xs uppercase tracking-widest text-gray-500 mb-3">Related for GT 650</p>
              <ul className="space-y-2">
                {related.map((r) => (
                  <li key={r.id} className="text-sm text-gray-400">
                    → {r.name}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </Panel>
    </Overlay>
  );
}
