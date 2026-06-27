import React, { createContext, useContext, useState } from 'react';
import type { User } from '../types';

interface AuthContextType {
  user: User | null;
  login: () => void;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  login: () => {},
  logout: () => {},
  isAuthenticated: false,
});

const MOCK_USER: User = {
  id: 'u1',
  googleId: 'g-mock-001',
  name: 'Hasinda Perera',
  email: 'hasinda@example.com',
  avatarUrl: 'https://ui-avatars.com/api/?name=Hasinda+Perera&background=1565C0&color=fff&size=128',
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    const stored = sessionStorage.getItem('lcms_user');
    return stored ? JSON.parse(stored) : null;
  });

  const login = () => {
    setUser(MOCK_USER);
    sessionStorage.setItem('lcms_user', JSON.stringify(MOCK_USER));
  };

  const logout = () => {
    setUser(null);
    sessionStorage.removeItem('lcms_user');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
