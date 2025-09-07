import React, { useEffect, useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { getStoredToken, getCurrentUser, setAuthToken } from '../services/authService';

interface AuthInitializerProps {
  children: React.ReactNode;
}

const AuthInitializer: React.FC<AuthInitializerProps> = ({ children }) => {
  const [isInitialized, setIsInitialized] = useState(false);
  const { setUser } = useAuth();

  useEffect(() => {
    const initializeAuth = async () => {
      try {
        const token = getStoredToken();
        if (token) {
          setAuthToken(token);
          const user = await getCurrentUser();
          setUser(user);
        }
      } catch (error) {
        console.error('Auth initialization failed:', error);
      } finally {
        setIsInitialized(true);
      }
    };

    initializeAuth();
  }, [setUser]);

  if (!isInitialized) {
    return null; // or a loading spinner
  }

  return <>{children}</>;
};

export default AuthInitializer;
