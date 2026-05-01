import { useEffect, useState } from 'react';

export const useDebounce = (value, delay = 300) => {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);
  return debounced;
};

export const formatPrice = (price) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(price);

export const getSessionId = () => {
  let id = localStorage.getItem('spc_session');
  if (!id) {
    id = Math.random().toString(36).slice(2);
    localStorage.setItem('spc_session', id);
  }
  return id;
};

export const platformConfig = {
  amazon: { label: 'Amazon', color: '#FF9900', bg: '#fff8ee', logo: '🛒' },
  flipkart: { label: 'Flipkart', color: '#2874F0', bg: '#eef3ff', logo: '🔵' },
  snapdeal: { label: 'Snapdeal', color: '#E40046', bg: '#fff0f3', logo: '🔴' },
  croma: { label: 'Croma', color: '#3FAD45', bg: '#f0fbf0', logo: '🟢' },
  reliance: { label: 'Reliance', color: '#1E3A8A', bg: '#f0f4ff', logo: '🏪' },
};
