// Phase 2: Real MongoDB Authentication API integration

const handleResponse = async (res) => {
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || 'API request failed');
  }
  return data;
};

// Common fetch options for auth to include cookies
const fetchAuth = (url, options = {}) => {
  return fetch(url, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    credentials: 'include', // Important: sends HTTP-only cookie
  }).then(handleResponse);
};

export const api = {
  auth: {
    register: (userData) => fetchAuth('/api/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    }),
    
    login: (credentials) => fetchAuth('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    }),
    
    logout: () => fetchAuth('/api/auth/logout', {
      method: 'POST',
    }),
    
    getMe: () => fetchAuth('/api/auth/me'),
  },
  vehicles: {
    getAll: () => fetchAuth('/api/vehicles'),
    add: (data) => fetchAuth('/api/vehicles', { method: 'POST', body: JSON.stringify(data) }),
    update: (id, data) => fetchAuth(`/api/vehicles/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
    delete: (id) => fetchAuth(`/api/vehicles/${id}`, { method: 'DELETE' }),
  },
  maintenance: {
    getAll: () => fetchAuth('/api/maintenance'),
    add: (data) => fetchAuth('/api/maintenance', { method: 'POST', body: JSON.stringify(data) }),
    update: (id, data) => fetchAuth(`/api/maintenance/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
    delete: (id) => fetchAuth(`/api/maintenance/${id}`, { method: 'DELETE' }),
  },
  documents: {
    getAll: () => fetchAuth('/api/documents'),
    upload: (formData) => {
      // Need to avoid setting Content-Type to application/json for FormData
      return fetch('/api/documents', {
        method: 'POST',
        body: formData,
        credentials: 'include'
      }).then(handleResponse);
    },
    delete: (id) => fetchAuth(`/api/documents/${id}`, { method: 'DELETE' }),
  },
  admin: {
    getStats: () => fetchAuth('/api/admin/stats'),
  }
};
