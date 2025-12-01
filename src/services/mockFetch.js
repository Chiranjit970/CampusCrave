import demoData from '../data/demoData.json';

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

class MockDataStore {
  constructor() {
    this.loadFromStorage();
  }

  loadFromStorage() {
    const stored = localStorage.getItem('campusMarketplaceData');
    if (stored) {
      const data = JSON.parse(stored);
      this.data = data;
    } else {
      this.data = JSON.parse(JSON.stringify(demoData));
      this.saveToStorage();
    }
  }

  saveToStorage() {
    localStorage.setItem('campusMarketplaceData', JSON.stringify(this.data));
  }

  resetData() {
    this.data = JSON.parse(JSON.stringify(demoData));
    this.saveToStorage();
  }

  getSellers() {
    return this.data.sellers;
  }

  getSeller(id) {
    return this.data.sellers.find(s => s.id === id);
  }

  getProducts() {
    return this.data.products;
  }

  getProduct(id) {
    return this.data.products.find(p => p.id === id);
  }

  getProductsBySeller(sellerId) {
    return this.data.products.filter(p => p.sellerId === sellerId);
  }

  getDeliveryPartners() {
    return this.data.deliveryPartners;
  }

  getBuyers() {
    return this.data.buyers;
  }

  getServices() {
    return this.data.services;
  }

  updateSeller(id, updates) {
    const index = this.data.sellers.findIndex(s => s.id === id);
    if (index !== -1) {
      this.data.sellers[index] = { ...this.data.sellers[index], ...updates };
      this.saveToStorage();
      return this.data.sellers[index];
    }
    return null;
  }

  updateProduct(id, updates) {
    const index = this.data.products.findIndex(p => p.id === id);
    if (index !== -1) {
      this.data.products[index] = { ...this.data.products[index], ...updates };
      this.saveToStorage();
      return this.data.products[index];
    }
    return null;
  }

  addProduct(product) {
    const newProduct = {
      ...product,
      id: `prod-${Date.now()}`,
      rating: 0,
      reviews: 0,
    };
    this.data.products.push(newProduct);
    this.saveToStorage();
    return newProduct;
  }

  deleteProduct(id) {
    this.data.products = this.data.products.filter(p => p.id !== id);
    this.saveToStorage();
    return true;
  }
}

const store = new MockDataStore();

export const mockFetch = async (endpoint, options = {}) => {
  await delay(300);

  const { method = 'GET', body } = options;
  const data = body ? JSON.parse(body) : null;

  if (endpoint === '/mock/sellers' && method === 'GET') {
    return { ok: true, json: async () => store.getSellers() };
  }

  if (endpoint.startsWith('/mock/sellers/') && method === 'GET') {
    const id = endpoint.split('/')[3];
    return { ok: true, json: async () => store.getSeller(id) };
  }

  if (endpoint.startsWith('/mock/sellers/') && method === 'PUT') {
    const id = endpoint.split('/')[3];
    const updated = store.updateSeller(id, data);
    return { ok: true, json: async () => updated };
  }

  if (endpoint === '/mock/products' && method === 'GET') {
    return { ok: true, json: async () => store.getProducts() };
  }

  if (endpoint.startsWith('/mock/products/') && method === 'GET') {
    const id = endpoint.split('/')[3];
    return { ok: true, json: async () => store.getProduct(id) };
  }

  if (endpoint === '/mock/products' && method === 'POST') {
    const newProduct = store.addProduct(data);
    return { ok: true, json: async () => newProduct };
  }

  if (endpoint.startsWith('/mock/products/') && method === 'PUT') {
    const id = endpoint.split('/')[3];
    const updated = store.updateProduct(id, data);
    return { ok: true, json: async () => updated };
  }

  if (endpoint.startsWith('/mock/products/') && method === 'DELETE') {
    const id = endpoint.split('/')[3];
    store.deleteProduct(id);
    return { ok: true, json: async () => ({ success: true }) };
  }

  if (endpoint.startsWith('/mock/sellers/') && endpoint.includes('/products')) {
    const sellerId = endpoint.split('/')[3];
    return { ok: true, json: async () => store.getProductsBySeller(sellerId) };
  }

  if (endpoint === '/mock/delivery-partners' && method === 'GET') {
    return { ok: true, json: async () => store.getDeliveryPartners() };
  }

  if (endpoint === '/mock/buyers' && method === 'GET') {
    return { ok: true, json: async () => store.getBuyers() };
  }

  if (endpoint === '/mock/services' && method === 'GET') {
    return { ok: true, json: async () => store.getServices() };
  }

  if (endpoint === '/mock/reset' && method === 'POST') {
    store.resetData();
    return { ok: true, json: async () => ({ success: true }) };
  }

  return { ok: false, json: async () => ({ error: 'Not found' }) };
};

export const resetMockData = () => {
  store.resetData();
};

export { store };
