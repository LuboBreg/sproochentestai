import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const getPictures = async () => {
  const response = await api.get('/api/pictures/');
  return response.data;
};

export const getPicture = async (id) => {
  const response = await api.get(`/api/pictures/${id}`);
  return response.data;
};

export const getConversations = async () => {
  const response = await api.get('/api/conversations/');
  return response.data;
};

export const getConversation = async (topicId) => {
  const response = await api.get(`/api/conversations/${topicId}`);
  return response.data;
};

export const getPhrases = async () => {
  const response = await api.get('/api/conversations/phrases/all');
  return response.data;
};

export default api;
