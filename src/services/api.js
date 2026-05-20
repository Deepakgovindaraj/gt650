const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

export async function apiFetch(path, options = {}) {
  const token = JSON.parse(localStorage.getItem('gt650_auth') || 'null')?.token;
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  };
  const res = await fetch(`${API_BASE}${path}`, { ...options, headers });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export const accessoriesApi = {
  list: () => apiFetch('/accessories').catch(() => null),
};

export const communityApi = {
  listPosts: () => apiFetch('/community/posts').catch(() => null),
  createPost: (body) => apiFetch('/community/posts', { method: 'POST', body: JSON.stringify(body) }),
};
