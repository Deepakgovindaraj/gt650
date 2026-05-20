import React from 'react';
import { Link } from 'react-router-dom';
import EnhancedAccessories from '../components/accessories/EnhancedAccessories';
import Footer from '../components/Footer';

export default function AccessoriesPage() {
  return (
    <div className="min-h-screen bg-black pt-8 pb-0">
      <div className="max-w-7xl mx-auto px-4 md:px-12 py-12">
        <Link to="/explore" className="text-xs text-gray-500 hover:text-red-500 uppercase tracking-widest mb-6 inline-block">
          ← Back to Explore
        </Link>
        <span className="text-red-500 text-xs tracking-[0.25em] uppercase font-semibold mb-3 block">GT 650 Gear</span>
        <h1 className="text-4xl md:text-6xl font-black mb-4">Accessories <span className="text-red-600">Hub</span></h1>
        <p className="text-gray-500 max-w-2xl mb-12">Search, filter, and build your perfect GT 650 setup.</p>
        <EnhancedAccessories variant="page" />
      </div>
      <Footer />
    </div>
  );
}
