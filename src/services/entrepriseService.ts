import api from './api';

export interface Entreprise {
  _id?: string;
  nom: string;
  adresse: string;
  telephone: string;
  email: string;
  secteur: string;
  createdAt?: Date;
  updatedAt?: Date;
}

const entrepriseService = {
  getAll: () => api.get('/entreprises'),
  getById: (id: string) => api.get(`/entreprises/${id}`),
  create: (data: Omit<Entreprise, '_id'>) => api.post('/entreprises', data),
  update: (id: string, data: Partial<Entreprise>) => api.put(`/entreprises/${id}`, data),
  delete: (id: string) => api.delete(`/entreprises/${id}`),
};

export default entrepriseService;
