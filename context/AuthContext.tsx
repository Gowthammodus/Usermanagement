
import React, { createContext, useState, ReactNode, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AdminRole, AuthUser } from '../types';

interface AuthContextType {
  user: AuthUser | null;
  isAuthenticated: boolean;
  login: (username: string, password: string) => Promise<void>;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<AuthUser | null>(null);
  const navigate = useNavigate();

  const login = async (username: string, password: string) => {
    // This is a mock login. In a real app, you would make an API call.
    // Using a simple password for all roles for demonstration.
    if (password !== 'password123') {
      throw new Error('Invalid credentials');
    }

    let role: AdminRole | null = null;
    switch (username.toLowerCase()) {
      case 'modusadmin':
        role = AdminRole.MODUS_ADMIN;
        break;
      case 'consultancyadmin':
        role = AdminRole.CONSULTANCY_ADMIN;
        break;
      case 'sipartneradmin':
        role = AdminRole.SI_PARTNER_ADMIN;
        break;
      case 'endclientadmin':
        role = AdminRole.END_CLIENT_ADMIN;
        break;
      default:
        throw new Error('Invalid credentials');
    }

    if (role) {
      setUser({ role });
      navigate('/');
    }
  };

  const logout = () => {
    setUser(null);
    navigate('/login');
  };

  const value = {
    user,
    isAuthenticated: !!user,
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
