export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  nom: string;
  email: string;
  password: string;
}

export interface User {
  _id: string;
  nom: string;
  email: string;
  role: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}
