import React, { useState, useMemo } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts';
import {
  Wrench,
  AlertTriangle,
  TrendingUp,
  Plus,
  Trash2,
  Gauge,
  Fuel,
  Sparkles,
  Award
} from 'lucide-react';
import { loadJSON, saveJSON } from '../utils/storage';
import Footer from '../components/Footer';

const MOCK_MONTHLY_TREND = [
  { month: 'Jan', kmpl: 24, cost: 3200 },
  { month: 'Feb', kmpl: 26, cost: 2800 },
  { month: 'Mar', kmpl: 25, cost: 4100 },
  { month: 'Apr', kmpl: 27, cost: 3500 },
  { month: 'May', kmpl: 28, cost: 5800 },
  { month: 'Jun', kmpl: 26, cost: 4200 },
];

const COLORS = ['#be0f0f', '#3b82f6', '#10b981', '#f59e0b'];

export default function AnalyticsPage() {
  // Simulated vehicle stats
  const [odometer, setOdometer] = useState(() => Number(loadJSON('gt650_odometer', 12450)));
  const [expenses, setExpenses] = useState(() => loadJSON('gt650_expenses', [
    { id: '1', label: 'Engine Oil Replacement', category: 'Service', amount: 3500, km: 9200, date: '2026-02-15' },
    { id: '2', label: 'Highway Petrol Refuel', category: 'Fuel', amount: 1200, km: 12100, date: '2026-05-10' },
    { id: '3', label: 'Premium Bar-End Mirrors', category: 'Accessories', amount: 2500, km: 10500, date: '2026-03-22' },
    { id: '4', label: 'Chain Lube & Wash', category: 'Service', amount: 350, km: 12350, date: '2026-05-18' },
  ]));

  // Log Form states
  const [label, setLabel] = useState('');
  const [category, setCategory] = useState('Fuel');
  const [amount, setAmount] = useState('');
  const [logKm, setLogKm] = useState('');

  // Handle Odometer Update
  const handleOdometerChange = (newVal) => {
    const val = Math.max(0, Number(newVal));
    setOdometer(val);
    saveJSON('gt650_odometer', val);
  };

  // Add Log Entry
  const addExpense = (e) => {
    e.preventDefault();
    if (!label.trim() || !amount || (category === 'Fuel' && !logKm)) {
      alert(category === 'Fuel' ? "Please fill out description, amount, and odometer KMs." : "Please fill out description and amount.");
      return;
    }

    const entryKm = logKm ? Number(logKm) : null;
    if (entryKm !== null && entryKm > odometer) {
      handleOdometerChange(entryKm);
    }

    const next = [
      {
        id: crypto.randomUUID(),
        label: label.trim(),
        category,
        amount: Number(amount),
        km: entryKm,
        date: new Date().toISOString().split('T')[0],
      },
      ...expenses
    ];

    setExpenses(next);
    saveJSON('gt650_expenses', next);

    // Reset fields
    setLabel('');
    setAmount('');
    setLogKm('');
  };

  // Delete Log Entry
  const deleteExpense = (id) => {
    const next = expenses.filter((e) => e.id !== id);
    setExpenses(next);
    saveJSON('gt650_expenses', next);
  };

  // Find Last Action Odoms
  const lastOilChangeKm = useMemo(() => {
    const found = expenses.find((e) => e.category === 'Service' && e.label.toLowerCase().includes('oil') && e.km);
    return found ? found.km : 8000; // default initial change at 8000
  }, [expenses]);

  const lastChainLubeKm = useMemo(() => {
    const found = expenses.find((e) => e.category === 'Service' && (e.label.toLowerCase().includes('lube') || e.label.toLowerCase().includes('chain')) && e.km);
    return found ? found.km : 12200; // default initial chain lube
  }, [expenses]);

  // Alert check logic
  const oilInterval = odometer - lastOilChangeKm;
  const chainInterval = odometer - lastChainLubeKm;

  const isOilAlert = oilInterval >= 5000;
  const isChainAlert = chainInterval >= 500;

  // Perform quick maintenance actions (shortcuts)
  const quickChainLube = () => {
    const next = [
      {
        id: crypto.randomUUID(),
        label: 'Chain Cleaner & Lubing (Quick Service)',
        category: 'Service',
        amount: 250,
        km: odometer,
        date: new Date().toISOString().split('T')[0],
      },
      ...expenses
    ];
    setExpenses(next);
    saveJSON('gt650_expenses', next);
  };

  const quickOilChange = () => {
    const next = [
      {
        id: crypto.randomUUID(),
        label: 'Engine Oil & Filter Service (15W50)',
        category: 'Service',
        amount: 3200,
        km: odometer,
        date: new Date().toISOString().split('T')[0],
      },
      ...expenses
    ];
    setExpenses(next);
    saveJSON('gt650_expenses', next);
  };

  // Aggregate Data for Charts
  const pieData = useMemo(() => {
    const map = expenses.reduce((acc, curr) => {
      acc[curr.category] = (acc[curr.category] || 0) + curr.amount;
      return acc;
    }, {});
    return Object.keys(map).map((k) => ({ name: k, value: map[k] }));
  }, [expenses]);

  const totalCost = useMemo(() => expenses.reduce((sum, e) => sum + e.amount, 0), [expenses]);
  
  // Cost Per Kilometer calculation
  const cpk = useMemo(() => {
    if (odometer <= 0) return 0;
    return (totalCost / odometer).toFixed(2);
  }, [totalCost, odometer]);

  return (
    <div className="min-h-screen bg-black py-12 px-4 md:px-12 text-white">
      <div className="max-w-7xl mx-auto">
        
        {/* Title */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div>
            <span className="text-red-500 text-xs tracking-[0.25em] uppercase font-semibold mb-2 block">
              GT 650 Telemetry
            </span>
            <h1 className="text-4xl font-black uppercase tracking-wider">
              Service &amp; Expenses <span className="text-red-600">Console</span>
            </h1>
          </div>

          {/* Odometer Editor Widget */}
          <div className="glass-card p-4 rounded-2xl border border-zinc-800 flex items-center gap-4 bg-zinc-950/60 shrink-0">
            <div className="w-10 h-10 rounded-xl bg-red-600/10 border border-red-500/20 flex items-center justify-center text-red-500">
              <Gauge size={20} />
            </div>
            <div>
              <label className="block text-[8px] uppercase tracking-widest text-zinc-500 font-bold">
                Odometer ODO (km)
              </label>
              <input
                type="number"
                value={odometer}
                onChange={(e) => handleOdometerChange(e.target.value)}
                className="w-28 bg-transparent text-lg font-black text-white focus:outline-none focus:border-red-700/60 font-mono mt-0.5"
              />
            </div>
          </div>
        </div>

        {/* GLOWING ALERTS BAR */}
        {(isOilAlert || isChainAlert) && (
          <div className="grid md:grid-cols-2 gap-4 mb-8">
            {isOilAlert && (
              <div className="flex items-center justify-between gap-4 p-5 rounded-2xl border border-red-500/30 bg-gradient-to-r from-red-950/30 via-red-950/15 to-transparent shadow-[0_0_30px_rgba(190,15,15,0.15)] animate-pulse">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-red-600/20 flex items-center justify-center text-red-400 shrink-0">
                    <AlertTriangle size={20} />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold uppercase tracking-wider text-white">Engine Oil Service Overdue</h4>
                    <p className="text-xs text-zinc-400 mt-1 leading-normal">
                      Last oil change logged at <span className="font-mono text-white font-semibold">{lastOilChangeKm} km</span>. 
                      You have ridden <span className="font-mono text-red-400 font-black">{oilInterval} km</span> (Limit 5000 km).
                    </p>
                  </div>
                </div>
                <button
                  onClick={quickOilChange}
                  className="px-4 py-2 bg-red-700 hover:bg-red-600 text-[10px] uppercase font-bold tracking-widest rounded-xl transition-all whitespace-nowrap"
                >
                  Log Oil Service
                </button>
              </div>
            )}

            {isChainAlert && (
              <div className="flex items-center justify-between gap-4 p-5 rounded-2xl border border-yellow-500/30 bg-gradient-to-r from-yellow-950/30 via-yellow-950/15 to-transparent shadow-[0_0_30px_rgba(245,158,11,0.15)]">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-yellow-600/20 flex items-center justify-center text-yellow-400 shrink-0">
                    <Wrench size={20} />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold uppercase tracking-wider text-white">Chain Cleaner &amp; Lube Due</h4>
                    <p className="text-xs text-zinc-400 mt-1 leading-normal">
                      Clean &amp; lubricate chain immediately. Ridden <span className="font-mono text-yellow-400 font-bold">{chainInterval} km</span> since last maintenance (Limit 500 km).
                    </p>
                  </div>
                </div>
                <button
                  onClick={quickChainLube}
                  className="px-4 py-2 bg-yellow-600 hover:bg-yellow-500 text-[10px] text-black uppercase font-bold tracking-widest rounded-xl transition-all whitespace-nowrap"
                >
                  Log Lube
                </button>
              </div>
            )}
          </div>
        )}

        {/* 3 CORE STAT CARDS */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
          <div className="glass-card p-6 rounded-2xl border border-zinc-800/80 bg-zinc-900/10 flex items-center justify-between">
            <div>
              <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-semibold mb-1">
                Cumulative Expenses
              </p>
              <h3 className="text-3xl font-black font-mono">₹{totalCost.toLocaleString('en-IN')}</h3>
              <p className="text-[10px] text-emerald-500 font-medium mt-1 flex items-center gap-1">
                <Award size={12} /> Persisted via LocalStorage
              </p>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-zinc-900 flex items-center justify-center text-zinc-500 border border-zinc-800">
              ₹
            </div>
          </div>

          <div className="glass-card p-6 rounded-2xl border border-zinc-800/80 bg-zinc-900/10 flex items-center justify-between">
            <div>
              <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-semibold mb-1">
                Running Expense CPK
              </p>
              <h3 className="text-3xl font-black font-mono text-red-500">₹{cpk} <span className="text-sm font-normal text-zinc-400">/ km</span></h3>
              <p className="text-[10px] text-zinc-500 mt-1">
                Computed against logged odometer
              </p>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-zinc-900 flex items-center justify-center text-zinc-500 border border-zinc-800">
              <TrendingUp size={20} />
            </div>
          </div>

          <div className="glass-card p-6 rounded-2xl border border-zinc-800/80 bg-zinc-900/10 flex items-center justify-between">
            <div>
              <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-semibold mb-1">
                Last Maintenance
              </p>
              <h3 className="text-2xl font-black font-mono text-zinc-200">
                {odometer - lastChainLubeKm} km <span className="text-xs font-normal text-zinc-500">ago</span>
              </h3>
              <p className="text-[10px] text-zinc-400 mt-1">
                Chain Lube: {lastChainLubeKm} km
              </p>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-zinc-900 flex items-center justify-center text-zinc-500 border border-zinc-800">
              <Wrench size={20} />
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start mb-12">
          
          {/* LEFT: LOG FORM & LOGS LIST */}
          <div className="lg:col-span-7 space-y-8">
            {/* Input Log Form */}
            <div className="glass-card p-6 rounded-2xl border border-zinc-800 bg-zinc-950/60">
              <h2 className="text-lg font-bold uppercase tracking-wider mb-4 flex items-center gap-2">
                <Plus size={18} className="text-red-500" /> Log Maintenance &amp; Running Costs
              </h2>
              <form onSubmit={addExpense} className="grid grid-cols-1 sm:grid-cols-12 gap-4">
                <div className="sm:col-span-5">
                  <input
                    required
                    value={label}
                    onChange={(e) => setLabel(e.target.value)}
                    placeholder="Description (e.g. Shell Petrol Refuel)"
                    className="w-full px-3 py-2.5 bg-zinc-900 border border-zinc-800 rounded-xl text-sm focus:outline-none focus:border-red-700/60 placeholder:text-zinc-600"
                  />
                </div>

                <div className="sm:col-span-3">
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-3 py-2.5 bg-zinc-900 border border-zinc-800 rounded-xl text-sm text-gray-300 focus:outline-none focus:border-red-700/60"
                  >
                    <option value="Fuel">⛽ Fuel</option>
                    <option value="Service">🔧 Service</option>
                    <option value="Accessories">🏍️ Accessory</option>
                    <option value="Insurance">📄 Insurance</option>
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <input
                    required
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="Amount (₹)"
                    className="w-full px-3 py-2.5 bg-zinc-900 border border-zinc-800 rounded-xl text-sm focus:outline-none focus:border-red-700/60 placeholder:text-zinc-600"
                  />
                </div>

                <div className="sm:col-span-2">
                  <input
                    required={category === 'Fuel'}
                    type="number"
                    value={logKm}
                    onChange={(e) => setLogKm(e.target.value)}
                    placeholder={category === 'Fuel' ? "Km" : "Km (Opt)"}
                    className="w-full px-3 py-2.5 bg-zinc-900 border border-zinc-800 rounded-xl text-sm focus:outline-none focus:border-red-700/60 placeholder:text-zinc-600"
                  />
                </div>

                <button
                  type="submit"
                  className="sm:col-span-12 py-3 bg-red-700 hover:bg-red-600 text-xs font-bold uppercase tracking-widest text-white rounded-xl transition-all shadow-[0_0_20px_rgba(190,15,15,0.2)]"
                >
                  Log Expense &amp; Telemetry
                </button>
              </form>
            </div>

            {/* List of Logged Items */}
            <div className="glass-card p-6 rounded-2xl border border-zinc-800/80 bg-zinc-950/40">
              <h2 className="text-xs uppercase tracking-widest text-zinc-500 mb-4 font-bold">
                Logs Ledger
              </h2>
              {expenses.length === 0 ? (
                <p className="text-sm text-zinc-600 italic py-4">No expense logs found.</p>
              ) : (
                <div className="overflow-x-auto max-h-[350px] overflow-y-auto pr-2">
                  <table className="w-full text-sm text-left">
                    <thead>
                      <tr className="border-b border-zinc-800 text-[10px] uppercase text-zinc-500 font-bold">
                        <th className="py-2">Date</th>
                        <th className="py-2">Description</th>
                        <th className="py-2">Category</th>
                        <th className="py-2 text-right">Odo (km)</th>
                        <th className="py-2 text-right">Cost</th>
                        <th className="py-2 text-center">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-900">
                      {expenses.map((e) => (
                        <tr key={e.id} className="text-zinc-300 hover:text-white hover:bg-zinc-900/30 transition-all">
                          <td className="py-3 font-mono text-[11px] text-zinc-500">{e.date}</td>
                          <td className="py-3 font-semibold text-xs">{e.label}</td>
                          <td className="py-3">
                            <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold uppercase ${
                              e.category === 'Fuel' ? 'bg-blue-900/30 text-blue-400 border border-blue-800/40' :
                              e.category === 'Service' ? 'bg-red-900/30 text-red-400 border border-red-800/40' :
                              'bg-amber-900/30 text-amber-400 border border-amber-800/40'
                            }`}>
                              {e.category}
                            </span>
                          </td>
                          <td className="py-3 text-right font-mono text-xs">{e.km ? `${e.km.toLocaleString()} km` : '—'}</td>
                          <td className="py-3 text-right font-mono font-bold text-white">₹{e.amount}</td>
                          <td className="py-3 text-center">
                            <button
                              onClick={() => deleteExpense(e.id)}
                              className="text-zinc-600 hover:text-red-500 p-1 rounded-lg transition-colors"
                              aria-label="Delete entry"
                            >
                              <Trash2 size={14} />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>

          {/* RIGHT: CHART VISUALIZATIONS */}
          <div className="lg:col-span-5 space-y-8">
            {/* Pie Chart: Expense Distribution */}
            <div className="glass-card p-6 rounded-2xl border border-zinc-800 bg-zinc-950/60">
              <h2 className="text-xs uppercase tracking-widest text-zinc-500 mb-4 font-bold">
                Cost Allocation distribution
              </h2>
              {pieData.length === 0 ? (
                <div className="h-[200px] flex items-center justify-center text-zinc-600 italic">
                  No data logged yet
                </div>
              ) : (
                <div className="flex flex-col items-center">
                  <ResponsiveContainer width="100%" height={200}>
                    <PieChart>
                      <Pie
                        data={pieData}
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={4}
                        dataKey="value"
                      >
                        {pieData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(v) => `₹${v}`} contentStyle={{ background: '#111', border: '1px solid #333' }} />
                    </PieChart>
                  </ResponsiveContainer>

                  {/* Custom Legend */}
                  <div className="flex flex-wrap gap-4 justify-center mt-2">
                    {pieData.map((d, i) => (
                      <div key={d.name} className="flex items-center gap-1.5 text-xs text-zinc-400">
                        <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: COLORS[i % COLORS.length] }} />
                        <span className="uppercase">{d.name}</span>
                        <span className="font-mono text-zinc-500 font-bold">(₹{d.value})</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Line Chart: Monthly Running Trend */}
            <div className="glass-card p-6 rounded-2xl border border-zinc-800 bg-zinc-950/60">
              <h2 className="text-xs uppercase tracking-widest text-zinc-500 mb-4 font-bold">
                Fuel Efficiency Trend (km/l)
              </h2>
              <ResponsiveContainer width="100%" height={180}>
                <LineChart data={MOCK_MONTHLY_TREND}>
                  <CartesianGrid stroke="#222" strokeDasharray="3 3" />
                  <XAxis dataKey="month" stroke="#555" style={{ fontSize: '10px' }} />
                  <YAxis stroke="#555" domain={[20, 30]} style={{ fontSize: '10px' }} />
                  <Tooltip contentStyle={{ background: '#111', border: '1px solid #333' }} />
                  <Line
                    type="monotone"
                    dataKey="kmpl"
                    stroke="#be0f0f"
                    strokeWidth={2.5}
                    dot={{ fill: '#be0f0f', strokeWidth: 2 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
          
        </div>
      </div>
      <Footer />
    </div>
  );
}
