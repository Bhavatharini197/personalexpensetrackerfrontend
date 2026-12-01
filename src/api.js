import axios from 'axios';

// Backend URL. Change this if your backend runs on a different port.
const api = axios.create({
  baseURL:
    (import.meta.env.VITE_API_BASE_URL || 'https://personalexpensebackend.onrender.com').replace(/\/$/, '') +
    '/api/expenses',
});

export const getExpenses = () => api.get('/').then((r) => r.data);
export const getExpense = (id) => api.get(`/${id}`).then((r) => r.data);
export const getSummary = () => api.get('/summary').then((r) => r.data);
export const addExpense = (data) => api.post('/', data).then((r) => r.data);
export const updateExpense = (id, data) => api.put(`/${id}`, data).then((r) => r.data);
export const deleteExpense = (id) => api.delete(`/${id}`).then((r) => r.data);

export const CATEGORIES = [
  'Food', 'Travel', 'Shopping', 'Bills', 'Health', 'Entertainment', 'Education', 'Other',
];

export const money = (n) => '₹' + Number(n || 0).toLocaleString('en-IN');
export const niceDate = (d) =>
  new Date(d).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
export const errorText = (err) =>
  err?.response?.data?.error || err?.response?.data?.message ||
  'Cannot reach the server. Is the backend running on port 5000?';
