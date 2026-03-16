import { Platform } from 'react-native';

// Standard fallback for Android emulator is 10.0.2.2. For physical devices on LAN, we'd use the machine's local IP (e.g. 192.168.0.188).
// Since we used REACT_NATIVE_PACKAGER_HOSTNAME earlier, we can hardcode the specific Wi-Fi IP we saw before to ensure physical devices can connect!
const API_BASE_URL = 'http://192.168.0.188:5000/api'; 

export const apiClient = async (endpoint, options = {}) => {
  // Mock auth tokens for now, as we haven't wired AuthScreen to save AsyncStorage tokens yet
  const userId = 'mock-session-id';

  const headers = {
    'Content-Type': 'application/json',
    ...(userId && { 'x-user-id': 'mock-id' }), // Placeholder for MVP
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
  posts: {
    getFeed: () => apiClient('/posts/village-feed'),
    getHustleFeed: () => apiClient('/posts/hustle'),
  }
};
