const API_BASE_URL = 'http://localhost:5000/api';

// Utility for making authenticated requests
export const apiClient = async (endpoint, options = {}) => {
  const token = localStorage.getItem('mijma_token');
  const userId = localStorage.getItem('mijma_userId');

  const headers = {
    'Content-Type': 'application/json',
    ...(token && { Authorization: `Bearer ${token}` }),
    ...(userId && { 'x-user-id': userId }), // Mock JWT auth for MVP backend
    ...options.headers,
  };

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || 'API request failed');
  }

  return data;
};

export const api = {
  auth: {
    requestOtp: (phone) => apiClient('/auth/request-otp', {
      method: 'POST',
      body: JSON.stringify({ phone }),
    }),
    verifyOtp: (phone, otp) => apiClient('/auth/verify-otp', {
      method: 'POST',
      body: JSON.stringify({ phone, otp }),
    }),
  },
  profile: {
    save: (profileData) => apiClient('/profiles', {
      method: 'POST',
      body: JSON.stringify(profileData),
    }),
    get: (handle) => apiClient(`/profiles/${handle}`),
  },
  posts: {
    create: (postData) => apiClient('/posts', {
      method: 'POST',
      body: JSON.stringify(postData),
    }),
    getFeed: () => apiClient('/posts/village-feed'),
    getHustleFeed: () => apiClient('/posts/hustle'),
  },
  payments: {
    tribute: (amount, receiverId, postId) => apiClient('/payments/tribute', {
      method: 'POST',
      body: JSON.stringify({ amount, receiverId, postId }),
    }),
  }
};
