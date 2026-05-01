import axios from 'axios';

const BASE = process.env.REACT_APP_API_URL || '/api';

const api = axios.create({ baseURL: BASE, timeout: 10000 });

export const searchProducts = (query, params = {}) =>
  api.get('/products/search', { params: { q: query, ...params } }).then((r) => r.data);

export const getSuggestions = (q) =>
  api.get('/products/suggestions', { params: { q } }).then((r) => r.data.suggestions);

export const getTrending = () =>
  api.get('/trending').then((r) => r.data.trending);

export const saveSearchHistory = (query, resultCount, sessionId) =>
  api.post('/search/history', { query, resultCount, sessionId }).catch(() => {});

export const getSearchHistory = (sessionId) =>
  api.get('/search/history', { params: { sessionId } }).then((r) => r.data.history);

export default api;
