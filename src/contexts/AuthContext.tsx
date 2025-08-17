import React, { createContext, useContext, useState, ReactNode } from 'react';

interface AuthState {
  role: 'admin' | 'member' | null;
  emailOrMobile: string;
  userId: string | null;
}

interface AuthContextType {
  auth: AuthState;
  route: 'login' | 'otp' | 'dashboard';
  login: (contact: string, role: 'admin' | 'member') => void;
  verifyOtp: () => void;
  switchRole: (role: 'admin' | 'member') => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [auth, setAuth] = useState<AuthState>({
    role: null,
    emailOrMobile: '',
    userId: null
  });
  const [route, setRoute] = useState<'login' | 'otp' | 'dashboard'>('login');

  const login = (contact: string, role: 'admin' | 'member') => {
    setAuth({
      role,
      emailOrMobile: contact,
      userId: role === 'admin' ? 'u1' : 'u2'
    });
    setRoute('otp');
  };

  const verifyOtp = () => {
    setRoute('dashboard');
  };

  const switchRole = (role: 'admin' | 'member') => {
    setAuth(prev => ({
      ...prev,
      role,
      userId: role === 'admin' ? 'u1' : 'u2'
    }));
  };

  const logout = () => {
    setAuth({ role: null, emailOrMobile: '', userId: null });
    setRoute('login');
  };

  return (
    <AuthContext.Provider value={{
      auth,
      route,
      login,
      verifyOtp,
      switchRole,
      logout
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}