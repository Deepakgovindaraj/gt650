import React, { createContext, useContext, useMemo, useState, useEffect } from 'react';
import { loadJSON, saveJSON } from '../utils/storage';

const AuthContext = createContext(null);
const STORAGE_KEY = 'gt650_auth';

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => loadJSON(STORAGE_KEY, null));

  useEffect(() => {
    saveJSON(STORAGE_KEY, user);
  }, [user]);

  const login = async (email, password) => {
    const profile = {
      id: crypto.randomUUID(),
      email,
      name: email.split('@')[0],
      token: `gt650_${btoa(email)}_${Date.now()}`,
      preferences: { theme: 'dark', units: 'metric' },
      bookmarks: [],
    };
    setUser(profile);
    return profile;
  };

  const register = async (email, password, name) => {
    return login(email, password);
  };

  const logout = () => setUser(null);

  const updatePreferences = (prefs) => {
    setUser((u) => (u ? { ...u, preferences: { ...u.preferences, ...prefs } } : u));
  };

  const toggleBookmark = (href, label) => {
    setUser((u) => {
      if (!u) return u;
      const exists = u.bookmarks?.some((b) => b.href === href);
      const bookmarks = exists
        ? u.bookmarks.filter((b) => b.href !== href)
        : [...(u.bookmarks || []), { href, label, savedAt: Date.now() }];
      return { ...u, bookmarks };
    });
  };

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user?.token),
      login,
      register,
      logout,
      updatePreferences,
      toggleBookmark,
    }),
    [user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
