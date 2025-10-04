const API_BASE_URL = 'http://localhost:5000/api';
import { getAuthToken } from './auth';

const apiCall = async (endpoint, options = {}) => {
  const token = getAuthToken();
  const config = {
    headers: {
      'Content-Type': 'application/json',
      ...(token && { 'Authorization': `Bearer ${token}` }),
      ...options.headers,
    },
    ...options,
  };

  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, config);
    const data = await response.json();
    
    if (!response.ok) {
      throw new Error(data.error || 'API request failed');
    }
    
    return data;
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
};

// Domain API calls
export const getDomains = () => apiCall('/domains');

export const addDomain = (domain) => 
  apiCall('/domains', {
    method: 'POST',
    body: JSON.stringify({ domain }),
  });

export const deleteDomain = (domainId) => 
  apiCall(`/domains/${domainId}`, { method: 'DELETE' });

export const getVerificationDetails = (domainId) => 
  apiCall(`/domains/${domainId}/verification`);

export const verifyDomain = (domainId, method) => 
  apiCall(`/domains/${domainId}/verify`, {
    method: 'POST',
    body: JSON.stringify({ method }),
  });

// Service API calls
export const getServices = () => apiCall('/services');

export const getDomainServices = (domainId) => 
  apiCall(`/services/domain/${domainId}`);

export const updateDomainServices = (domainId, serviceIds, configuration = null) => 
  apiCall(`/services/domain/${domainId}`, {
    method: 'PUT',
    body: JSON.stringify({ serviceIds, configuration }),
  });

// Subscription API calls
export const getPlans = () => apiCall('/subscriptions/plans');

export const updateSubscription = (planName) => 
  apiCall('/subscriptions/update', {
    method: 'PUT',
    body: JSON.stringify({ planName }),
  });

// Dashboard API calls
export const getDashboardStats = () => apiCall('/dashboard/stats');

export const getRecentActivity = () => apiCall('/dashboard/activity');

// Reports API calls
export const getReports = () => apiCall('/reports');

export const getDomainReport = (domainId, page = 1, limit = 4) => 
  apiCall(`/reports/${domainId}?page=${page}&limit=${limit}`);

export const deleteReport = (domainId) => apiCall(`/reports/${domainId}`, { method: 'DELETE' });

// Scan API calls
export const initiateScan = (domainId, serviceIds) => 
  apiCall('/scan/initiate', {
    method: 'POST',
    body: JSON.stringify({ domainId, serviceIds }),
  });

export const getScanStatus = (scanId) => apiCall(`/scan/status/${scanId}`);

export const getServiceStatus = () => apiCall('/scan/service-status');