import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, ShoppingCart, Search, Star, Sparkles } from 'lucide-react';
import { ACCESSORIES, ACCESSORY_CATEGORIES } from '../../data/accessories';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import AccessoryModal from './AccessoryModal';

const handleImgError = (e, fallback) => {
  const img = e.target;
  if (img.dataset.errorFallback === '1') return;
  img.dataset.errorFallback = '1';
  try {
    const resolved = new URL(fallback, window.location.href).href;
    if (img.src !== resolved) img.src = fallback;
  } catch {
    /* ignore */
  }
};

function getRecommendations(selectedId, category) {
  return ACCESSORIES.filter((a) => a.id !== selectedId && a.category === category).slice(0, 2);
}

export default function EnhancedAccessories({ variant = 'embedded', sectionRef }) {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [sort, setSort] = useState('rating');
  const [selected, setSelected] = useState(null);
  const { addToCart } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();

  const filtered = useMemo(() => {
    let list = [...ACCESSORIES];
    if (category !== 'All') list = list.filter((a) => a.category === category);
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (a) =>
          a.name.toLowerCase().includes(q) ||
          a.tag.toLowerCase().includes(q) ||
          a.category.toLowerCase().includes(q)
      );
    }
    if (sort === 'price-asc') list.sort((a, b) => a.price - b.price);
    else if (sort === 'price-desc') list.sort((a, b) => b.price - a.price);
    else list.sort((a, b) => b.rating - a.rating);
    return list;
  }, [search, category, sort]);

  const aiPick = useMemo(() => {
    if (category === 'All') return ACCESSORIES.find((a) => a.rating >= 4.8);
    return filtered[0];
  }, [category, filtered]);

  return (
    <>
      <div className={variant === 'page' ? 'max-w-7xl mx-auto' : ''}>
        <div className="flex flex-col lg:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search accessories..."
              className="w-full pl-11 pr-4 py-3 rounded-xl bg-zinc-900/80 border border-zinc-800 text-white text-sm focus:outline-none focus:border-red-700/50"
            />
          </div>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="px-4 py-3 rounded-xl bg-zinc-900/80 border border-zinc-800 text-sm text-gray-300"
          >
            <option value="rating">Top rated</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>

        <div className="flex flex-wrap gap-2 mb-6">
          {ACCESSORY_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase transition-all ${
                category === cat
                  ? 'bg-red-700 text-white'
                  : 'bg-zinc-900 border border-zinc-800 text-gray-400 hover:border-red-800/50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {aiPick && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8 p-4 rounded-2xl border border-red-900/30 bg-red-950/20 flex items-start gap-3"
          >
            <Sparkles className="text-red-500 shrink-0 mt-0.5" size={20} />
            <div>
              <p className="text-xs text-red-400 uppercase tracking-widest font-semibold mb-1">AI Recommendation</p>
              <p className="text-sm text-gray-300">
                For your GT 650, we suggest <strong className="text-white">{aiPick.name}</strong> — {aiPick.description}
              </p>
            </div>
          </motion.div>
        )}

        <div ref={sectionRef} className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {filtered.map((acc) => (
            <motion.div
              key={acc.id}
              layout
              role="article"
              className="acc-card group relative bg-zinc-900 border border-zinc-800 rounded-3xl overflow-hidden cursor-pointer transition-all duration-500 hover:scale-[1.02] hover:border-red-700/40 hover:shadow-[0_0_32px_rgba(190,15,15,0.15)]"
              onClick={() => setSelected(acc)}
            >
              <div className="h-60 overflow-hidden relative">
                <img
                  src={acc.img}
                  alt={acc.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  onError={(e) => handleImgError(e, acc.fallback)}
                />
                <span className="absolute top-3 left-3 bg-black/60 backdrop-blur-sm text-gray-300 text-[10px] font-semibold tracking-widest uppercase px-3 py-1 rounded-full border border-white/10">
                  {acc.tag}
                </span>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleWishlist(acc);
                  }}
                  className="absolute top-3 right-3 p-2 rounded-full bg-black/50 backdrop-blur-sm border border-white/10 hover:border-red-500/50"
                  aria-label="Wishlist"
                >
                  <Heart
                    size={16}
                    className={isWishlisted(acc.id) ? 'fill-red-500 text-red-500' : 'text-white'}
                  />
                </button>
              </div>

              <div className="p-5 bg-black/70 backdrop-blur-sm">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h3 className="font-bold text-base tracking-wide">{acc.name}</h3>
                  <span className="flex items-center gap-0.5 text-amber-400 text-xs shrink-0">
                    <Star size={12} fill="currentColor" />
                    {acc.rating}
                  </span>
                </div>
                <p className="text-red-400 font-bold text-sm mb-3">₹{acc.price.toLocaleString('en-IN')}</p>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    addToCart(acc);
                  }}
                  className="w-full flex items-center justify-center gap-2 py-2 rounded-xl bg-red-700/80 hover:bg-red-600 text-xs font-bold uppercase tracking-wider transition-colors"
                >
                  <ShoppingCart size={14} />
                  Add to Cart
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {selected && (
        <AccessoryModal
          product={selected}
          related={getRecommendations(selected.id, selected.category)}
          onClose={() => setSelected(null)}
          onAddCart={() => addToCart(selected)}
        />
      )}
    </>
  );
}
