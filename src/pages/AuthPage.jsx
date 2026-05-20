import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Footer from '../components/Footer';

export default function AuthPage() {
  const { login, register, user } = useAuth();
  const navigate = useNavigate();
  const [mode, setMode] = useState('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');

  if (user) {
    navigate('/dashboard');
    return null;
  }

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      if (mode === 'login') await login(email, password);
      else await register(email, password, name);
      navigate('/dashboard');
    } catch {
      setError('Authentication failed. Try again.');
    }
  };

  return (
    <div className="min-h-screen bg-black flex flex-col">
      <div className="flex-1 flex items-center justify-center px-4 py-16">
        <form onSubmit={submit} className="w-full max-w-md glass-card p-8 rounded-3xl border border-zinc-800">
          <h1 className="text-3xl font-black mb-6 text-center">
            {mode === 'login' ? 'Sign In' : 'Create Account'}
          </h1>
          {mode === 'register' && (
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Name"
              className="w-full mb-3 px-4 py-3 rounded-xl bg-zinc-900 border border-zinc-800"
            />
          )}
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            className="w-full mb-3 px-4 py-3 rounded-xl bg-zinc-900 border border-zinc-800"
          />
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            className="w-full mb-4 px-4 py-3 rounded-xl bg-zinc-900 border border-zinc-800"
          />
          {error && <p className="text-red-500 text-sm mb-3">{error}</p>}
          <button type="submit" className="w-full py-3 rounded-xl bg-red-700 font-bold uppercase tracking-wider text-sm">
            {mode === 'login' ? 'Sign In' : 'Register'}
          </button>
          <button
            type="button"
            onClick={() => setMode(mode === 'login' ? 'register' : 'login')}
            className="w-full mt-4 text-xs text-gray-500 hover:text-white"
          >
            {mode === 'login' ? 'Need an account? Register' : 'Have an account? Sign in'}
          </button>
        </form>
      </div>
      <Footer />
    </div>
  );
}
