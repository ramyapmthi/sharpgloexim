import productsData from '../data/products.js';

const CMS_STORAGE_KEY = 'sharp_cms_data_v2';
const RFQ_STORAGE_KEY = 'sharp_rfq_inquiries_v2';

// Helper to initialize CMS data
function initCMSData() {
  const existing = localStorage.getItem(CMS_STORAGE_KEY);
  if (!existing) {
    localStorage.setItem(CMS_STORAGE_KEY, JSON.stringify(productsData));
    return productsData;
  }
  try {
    return JSON.parse(existing);
  } catch (e) {
    console.error('Failed to parse CMS storage, resetting to default', e);
    localStorage.setItem(CMS_STORAGE_KEY, JSON.stringify(productsData));
    return productsData;
  }
}

// 1. DATA GETTERS
export function getCMSData() {
  return initCMSData();
}

export function getCategories() {
  const data = getCMSData();
  return data.categories || [];
}

export function getCategoryBySlug(slug) {
  const categories = getCategories();
  return categories.find(c => c.slug === slug || c.id === slug);
}

export function getProducts() {
  const data = getCMSData();
  return data.products || [];
}

export function getProductById(id) {
  const products = getProducts();
  return products.find(p => p.id === id || p.slug === id);
}

export function getProductsByCategory(categoryId) {
  const products = getProducts();
  return products.filter(p => p.categoryId === categoryId);
}

// 2. CATEGORY CRUD
export function saveCategory(categoryObj) {
  const data = getCMSData();
  const index = data.categories.findIndex(c => c.id === categoryObj.id);
  if (index >= 0) {
    data.categories[index] = { ...data.categories[index], ...categoryObj };
  } else {
    data.categories.push(categoryObj);
  }
  localStorage.setItem(CMS_STORAGE_KEY, JSON.stringify(data));
  return true;
}

export function deleteCategory(categoryId) {
  const data = getCMSData();
  data.categories = data.categories.filter(c => c.id !== categoryId);
  // Optional: remove related products
  data.products = data.products.filter(p => p.categoryId !== categoryId);
  localStorage.setItem(CMS_STORAGE_KEY, JSON.stringify(data));
  return true;
}

// 3. PRODUCT CRUD
export function saveProduct(productObj) {
  const data = getCMSData();
  const index = data.products.findIndex(p => p.id === productObj.id);
  if (index >= 0) {
    data.products[index] = { ...data.products[index], ...productObj };
  } else {
    data.products.push(productObj);
  }
  // Update product count in categories
  data.categories.forEach(cat => {
    cat.productCount = data.products.filter(p => p.categoryId === cat.id).length;
  });
  localStorage.setItem(CMS_STORAGE_KEY, JSON.stringify(data));
  return true;
}

export function deleteProduct(productId) {
  const data = getCMSData();
  data.products = data.products.filter(p => p.id !== productId);
  data.categories.forEach(cat => {
    cat.productCount = data.products.filter(p => p.categoryId === cat.id).length;
  });
  localStorage.setItem(CMS_STORAGE_KEY, JSON.stringify(data));
  return true;
}

// 4. VARIETY CRUD
export function saveVariety(productId, varietyObj) {
  const data = getCMSData();
  const product = data.products.find(p => p.id === productId);
  if (!product) return false;

  if (!product.varieties) product.varieties = [];
  const index = product.varieties.findIndex(v => v.name.toLowerCase() === varietyObj.name.toLowerCase());
  if (index >= 0) {
    product.varieties[index] = { ...product.varieties[index], ...varietyObj };
  } else {
    product.varieties.push(varietyObj);
  }
  localStorage.setItem(CMS_STORAGE_KEY, JSON.stringify(data));
  return true;
}

export function deleteVariety(productId, varietyName) {
  const data = getCMSData();
  const product = data.products.find(p => p.id === productId);
  if (!product || !product.varieties) return false;

  product.varieties = product.varieties.filter(v => v.name.toLowerCase() !== varietyName.toLowerCase());
  localStorage.setItem(CMS_STORAGE_KEY, JSON.stringify(data));
  return true;
}

// 5. INQUIRIES / RFQ LEADS CRUD
export function getInquiries() {
  const existing = localStorage.getItem(RFQ_STORAGE_KEY);
  if (!existing) return [];
  try {
    return JSON.parse(existing);
  } catch (e) {
    return [];
  }
}

export function saveInquiry(inquiry) {
  const inquiries = getInquiries();
  const newLead = {
    id: 'RFQ-' + Date.now().toString(36).toUpperCase(),
    timestamp: new Date().toISOString(),
    status: 'New',
    ...inquiry
  };
  inquiries.unshift(newLead);
  localStorage.setItem(RFQ_STORAGE_KEY, JSON.stringify(inquiries));
  return newLead;
}

export function updateInquiryStatus(inquiryId, status) {
  const inquiries = getInquiries();
  const lead = inquiries.find(i => i.id === inquiryId);
  if (lead) {
    lead.status = status;
    localStorage.setItem(RFQ_STORAGE_KEY, JSON.stringify(inquiries));
    return true;
  }
  return false;
}

// 6. RESET TO FACTORY DEFAULTS
export function resetCMSToDefaults() {
  localStorage.setItem(CMS_STORAGE_KEY, JSON.stringify(productsData));
  return productsData;
}
