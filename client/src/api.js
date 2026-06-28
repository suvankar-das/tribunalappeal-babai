const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

async function handleResponse(res) {
  if (!res.ok) {
    const errBody = await res.json().catch(() => ({}));
    throw new Error(errBody.error || `Request failed with status ${res.status}`);
  }
  return res.json();
}

export const appealsApi = {
  getAll: () => fetch(`${API_BASE}/appeals`).then(handleResponse),

  create: (record) =>
    fetch(`${API_BASE}/appeals`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(record)
    }).then(handleResponse),

  update: (id, record) =>
    fetch(`${API_BASE}/appeals/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(record)
    }).then(handleResponse),

  remove: (id) =>
    fetch(`${API_BASE}/appeals/${id}`, {
      method: 'DELETE'
    }).then(handleResponse)
};
