import React from 'react';
import { ACCESSORIES } from '../data/accessories';
import Footer from '../components/Footer';

export default function AdminPage() {
  return (
    <div className="min-h-screen bg-black py-12 px-4 md:px-12">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-black mb-2">Admin <span className="text-red-600">Panel</span></h1>
        <p className="text-gray-500 text-sm mb-10">Accessory management · User overview · Content moderation (API-ready)</p>

        <section className="glass-card p-6 rounded-2xl border border-zinc-800 mb-8">
          <h2 className="font-bold mb-4">Accessories ({ACCESSORIES.length})</h2>
          <table className="w-full text-sm text-left">
            <thead className="text-gray-500 uppercase text-[10px] tracking-widest">
              <tr>
                <th className="pb-3">Name</th>
                <th className="pb-3">Category</th>
                <th className="pb-3">Price</th>
                <th className="pb-3">Rating</th>
              </tr>
            </thead>
            <tbody>
              {ACCESSORIES.map((a) => (
                <tr key={a.id} className="border-t border-zinc-800">
                  <td className="py-3">{a.name}</td>
                  <td className="py-3 text-gray-400">{a.category}</td>
                  <td className="py-3">₹{a.price.toLocaleString('en-IN')}</td>
                  <td className="py-3">{a.rating}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <div className="grid md:grid-cols-3 gap-4">
          {['Users', 'Moderation', 'Analytics'].map((m) => (
            <div key={m} className="glass-card p-6 rounded-2xl border border-zinc-800">
              <h3 className="font-bold mb-2">{m}</h3>
              <p className="text-xs text-gray-500">Connect MySQL backend via /api/admin/{m.toLowerCase()}</p>
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );
}
