import axios from 'axios';
import demoApi from './demoApi';

const api = axios.create({ baseURL: import.meta.env.VITE_API_BASE_URL || '/api', timeout: 15000 });
const data = (p) => p.then((r) => r.data);
const q = encodeURIComponent;

const realApi = {
  checkHealth: () => data(api.get('/health')),
  getContacts: () => data(api.get('/contacts')),
  getContactById: (id) => data(api.get(`/contacts/${id}`)),
  addContact: (c) => data(api.post('/contacts', c)),
  updateContact: (id, c) => data(api.put(`/contacts/${id}`, c)),
  deleteContact: (id) => data(api.delete(`/contacts/${id}`)),
  searchByName: (v) => data(api.get(`/contacts/search/name?name=${q(v)}`)),
  searchByPhone: (v) => data(api.get(`/contacts/search/phone?phone=${q(v)}`)),
  sortByName: () => data(api.get('/contacts/sort/name')),
};

// Browser-only sample data is used only when explicitly enabled (e.g. a hosted demo).
export default import.meta.env.VITE_DEMO_MODE === 'true' ? demoApi : realApi;
