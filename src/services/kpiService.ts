import api from './api';

export interface KPI {
  _id?: string;
  nom: string;
  valeur: number;
  objectif: number;
  unite: string;
  entrepriseId: string;
  periode: string;
  createdAt?: Date;
  updatedAt?: Date;
}

const kpiService = {
  getAll: () => api.get('/kpis'),
  getByEntreprise: (entrepriseId: string) => api.get(`/kpis/entreprise/${entrepriseId}`),
  getById: (id: string) => api.get(`/kpis/${id}`),
  create: (data: Omit<KPI, '_id'>) => api.post('/kpis', data),
  update: (id: string, data: Partial<KPI>) => api.put(`/kpis/${id}`, data),
  delete: (id: string) => api.delete(`/kpis/${id}`),
};

export default kpiService;
