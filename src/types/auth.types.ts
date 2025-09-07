export interface User {
  _id: string;
  nom: string;
  prenom: string;
  email: string;
  role: 'user' | 'admin' | 'super_admin';
  typeCompte: 'admin' | 'entreprise';
  entrepriseId?: string;
  entrepriseIncomplete?: boolean;
  telephone?: string;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;
}

export interface LoginCredentials {
  email: string;
  password: string;
  typeCompte?: 'admin' | 'entreprise';
}

export interface RegisterCredentials extends LoginCredentials {
  nom: string;
  prenom: string;
  telephone?: string;
  typeCompte: 'admin' | 'entreprise';
}
