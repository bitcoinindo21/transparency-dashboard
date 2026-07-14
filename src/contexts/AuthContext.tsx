/**
 * Simple, optional gate for the private "Monthly Report" area.
 *
 * There are no user accounts and nothing sensitive in the codebase. If you set
 * VITE_REPORTS_PASSWORD, the reports area asks for that single password; if you
 * don't, the whole dashboard is public (which is the point of a transparency
 * dashboard). See src/config.ts.
 */
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { reportsGateEnabled, reportsPassword } from '@/config';

interface AuthContextType {
  /** Whether a password gate is configured at all. */
  gateEnabled: boolean;
  /** True when the gate is open (either unlocked, or no gate configured). */
  isAuthenticated: boolean;
  /** Try a password. Returns true on success. */
  login: (password: string) => boolean;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);
const STORAGE_KEY = 'dashboard-reports-unlocked';

export function AuthProvider({ children }: { children: ReactNode }) {
  const [unlocked, setUnlocked] = useState(false);

  useEffect(() => {
    if (localStorage.getItem(STORAGE_KEY) === '1') {
      setUnlocked(true);
    }
  }, []);

  const login = (password: string): boolean => {
    if (!reportsGateEnabled) return true;
    if (password === reportsPassword) {
      setUnlocked(true);
      localStorage.setItem(STORAGE_KEY, '1');
      return true;
    }
    return false;
  };

  const logout = () => {
    setUnlocked(false);
    localStorage.removeItem(STORAGE_KEY);
  };

  return (
    <AuthContext.Provider
      value={{
        gateEnabled: reportsGateEnabled,
        // When no gate is configured, everything is always "authenticated".
        isAuthenticated: !reportsGateEnabled || unlocked,
        login,
        logout,
      }}
    >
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
