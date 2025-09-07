import api from './api';

const adminService = {
  getDashboard: (params?: any) => api.get('/admin/dashboard', { params }),
  getGlobalStatistics: () => api.get('/admin/statistiques-globales'),
  getEntreprisesStatistics: () => api.get('/admin/entreprises/statistics'),
  getAlerts: () => api.get('/admin/alertes'),
  getReports: (params?: any) => api.get('/admin/rapports', { params })
};

export default adminService;

