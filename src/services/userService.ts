import api from './api';

export interface User {
  _id: string;
  id?: string;
  name: string;
  firstName?: string;
  lastName?: string;
  email: string;
  role: string;
  avatar?: string;
  phone?: string;
  location?: string;
  company?: string;
  status?: string;
  lastLogin?: string;
  createdAt?: string;
}

// Interface pour le profil utilisateur
export interface UserProfile {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  location?: string;
  role: string;
  status?: string;
  company?: string;
  position?: string;
  department?: string;
  manager?: string;
  emailNotifications?: boolean;
  smsNotifications?: boolean;
  darkMode?: boolean;
  language?: string;
  lastLogin?: string;
}

export interface UserCreateData {
  name?: string;
  firstName?: string;
  lastName?: string;
  email: string;
  password?: string;
  role?: string;
  // Champs backend explicites
  nom?: string;
  prenom?: string;
  motDePasse?: string;
}

export interface UserUpdateData {
  name?: string;
  firstName?: string;
  lastName?: string;
  email?: string;
  role?: string;
  // Champs backend explicites
  nom?: string;
  prenom?: string;
  telephone?: string;
}

// Helpers de mapping Frontend -> Backend
const mapCreateToBackend = (data: Partial<UserCreateData>) => ({
  nom: data.nom ?? data.lastName ?? data.name?.split(' ').slice(-1).join(' ') ?? data.name ?? '',
  prenom: data.prenom ?? data.firstName ?? data.name?.split(' ').slice(0, -1).join(' ') ?? '',
  email: data.email,
  motDePasse: data.motDePasse ?? data.password,
  role: data.role,
});

const mapUpdateToBackend = (data: Partial<UserUpdateData>) => ({
  nom: data.nom ?? data.lastName,
  prenom: data.prenom ?? data.firstName,
  email: data.email,
  role: data.role,
  telephone: data.telephone,
});

// Fonctions pour les utilisateurs (protégées côté backend)
export const getUsers = async (): Promise<User[]> => {
  const response = await api.get('/users');
  return response.data;
};

export const createUser = async (userData: Partial<UserCreateData>): Promise<User> => {
  const payload = mapCreateToBackend(userData);
  const response = await api.post('/users', payload);
  return response.data;
};

export const updateUser = async (id: string | undefined, userData: Partial<UserUpdateData>): Promise<User> => {
  if (!id) throw new Error('User id requis');
  const payload = mapUpdateToBackend(userData);
  const response = await api.put(`/users/${id}`, payload);
  return response.data;
};

export const deleteUser = async (id: string): Promise<void> => {
  await api.delete(`/users/${id}`);
};

// Fonctions pour le profil utilisateur -> mappées vers /auth/me et /auth/moi
export const getUserProfile = async (): Promise<any> => {
  const response = await api.get('/auth/me');
  return response.data;
};

export const updateUserProfile = async (profileData: any): Promise<any> => {
  const response = await api.put('/auth/moi', profileData);
  return response.data;
};

const userService = {
  getUsers,
  createUser,
  updateUser,
  deleteUser,
  getUserProfile,
  updateUserProfile,
};

export default userService;
