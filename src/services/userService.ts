import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

export interface User {
  _id: string;
  name: string;
  email: string;
  role: string;
}

export interface UserCreateData {
  name: string;
  email: string;
  password: string;
  role: string;
}

export interface UserUpdateData {
  name?: string;
  email?: string;
  role?: string;
}

const userService = {
  getUsers: async () => {
    const response = await axios.get(`${API_URL}/users`);
    return response.data;
  },

  getUserById: async (id: string) => {
    const response = await axios.get(`${API_URL}/users/${id}`);
    return response.data;
  },

  createUser: async (userData: UserCreateData) => {
    const response = await axios.post(`${API_URL}/users`, userData);
    return response.data;
  },

  updateUser: async (id: string, userData: UserUpdateData) => {
    const response = await axios.put(`${API_URL}/users/${id}`, userData);
    return response.data;
  },

  deleteUser: async (id: string) => {
    const response = await axios.delete(`${API_URL}/users/${id}`);
    return response.data;
  },
};

export default userService;
