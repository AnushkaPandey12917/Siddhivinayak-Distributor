const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

const getAuthHeaders = (): Record<string, string> => {
  const token = typeof window !== 'undefined' ? localStorage.getItem('sv_admin_token') : null;
  return token ? { Authorization: `Bearer ${token}` } : {};
};

export async function apiRequest(endpoint: string, options: RequestInit = {}) {
  const isFormData = options.body instanceof FormData;
  const headers: Record<string, string> = {
    ...getAuthHeaders(),
  };

  if (!isFormData) {
    headers['Content-Type'] = 'application/json';
  }

  if (options.headers) {
    Object.assign(headers, options.headers);
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || `API request failed with status ${response.status}`);
  }

  return data;
}

// Public API Functions
export async function getProducts(params: Record<string, string> = {}) {
  const query = new URLSearchParams(params).toString();
  return apiRequest(`/products${query ? `?${query}` : ''}`);
}

export async function getCategories() {
  return apiRequest('/categories');
}

export async function getClients(params: Record<string, string> = {}) {
  const query = new URLSearchParams(params).toString();
  return apiRequest(`/clients${query ? `?${query}` : ''}`);
}

export async function getTestimonials() {
  return apiRequest('/testimonials');
}

export async function getCompanyProfile() {
  return apiRequest('/settings');
}

export async function submitEnquiry(payload: any) {
  return apiRequest('/enquiries', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function submitContactForm(payload: any) {
  return apiRequest('/contact', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

// Admin API Functions
export async function adminLogin(credentials: any) {
  return apiRequest('/auth/login', {
    method: 'POST',
    body: JSON.stringify(credentials),
  });
}

export async function getAdminMe() {
  return apiRequest('/auth/me');
}

export async function getDashboardStats() {
  return apiRequest('/admin/dashboard-stats');
}

export async function getAdminEnquiries(params: Record<string, string> = {}) {
  const query = new URLSearchParams(params).toString();
  return apiRequest(`/enquiries${query ? `?${query}` : ''}`);
}

export async function updateEnquiryStatus(id: string, status: string, notes?: string) {
  return apiRequest(`/enquiries/${id}/status`, {
    method: 'PATCH',
    body: JSON.stringify({ status, notes }),
  });
}

export async function deleteEnquiry(id: string) {
  return apiRequest(`/enquiries/${id}`, {
    method: 'DELETE',
  });
}

export async function createProduct(formData: FormData) {
  return apiRequest('/products', {
    method: 'POST',
    body: formData,
  });
}

export async function updateProduct(id: string, formData: FormData) {
  return apiRequest(`/products/${id}`, {
    method: 'PUT',
    body: formData,
  });
}

export async function deleteProduct(id: string) {
  return apiRequest(`/products/${id}`, {
    method: 'DELETE',
  });
}

export async function createCategory(data: any) {
  return apiRequest('/categories', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

export async function deleteCategory(id: string) {
  return apiRequest(`/categories/${id}`, {
    method: 'DELETE',
  });
}

export async function createClient(data: any) {
  return apiRequest('/clients', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

export async function deleteClient(id: string) {
  return apiRequest(`/clients/${id}`, {
    method: 'DELETE',
  });
}

export async function createTestimonial(data: any) {
  return apiRequest('/testimonials', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

export async function deleteTestimonial(id: string) {
  return apiRequest(`/testimonials/${id}`, {
    method: 'DELETE',
  });
}

export async function updateCompanyProfile(data: any) {
  return apiRequest('/settings', {
    method: 'PUT',
    body: JSON.stringify(data),
  });
}
