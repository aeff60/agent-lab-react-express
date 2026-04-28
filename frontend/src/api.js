const BASE_URL = '/api';

async function request(path, method = 'GET') {
  const res = await fetch(`${BASE_URL}${path}`, {
    method,
    headers: { 'Content-Type': 'application/json' },
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error || `HTTP ${res.status}`);
  }
  return res.json();
}

export const getSession = (id) => request(`/session/${id}`);
export const startGame = (id) => request(`/session/${id}/start`, 'POST');
export const toggleSquare = (id, squareId) => request(`/session/${id}/toggle/${squareId}`, 'POST');
export const resetGame = (id) => request(`/session/${id}/reset`, 'POST');
export const dismissModal = (id) => request(`/session/${id}/dismiss-modal`, 'POST');
