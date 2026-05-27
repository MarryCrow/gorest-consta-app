import { createContext, useCallback, useContext, useMemo, useState } from 'react';

interface AuthContextValue {
  token: string;
  tokenError: string;
  setToken: (token: string) => void;
  validateToken: () => boolean;
}

const STORAGE_KEY = 'gorest_access_token';

const AuthContext = createContext<AuthContextValue | null>(null);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [token, setTokenState] = useState(() => localStorage.getItem(STORAGE_KEY) ?? '');
  const [tokenError, setTokenError] = useState('');

  const setToken = useCallback((nextToken: string) => {
    setTokenState(nextToken);
    localStorage.setItem(STORAGE_KEY, nextToken);

    if (nextToken.trim()) {
      setTokenError('');
    }
  }, []);

  const validateToken = useCallback(() => {
    const isValid = Boolean(token.trim());
    setTokenError(isValid ? '' : 'Access token не должен быть пустым');
    return isValid;
  }, [token]);

  const value = useMemo(
    () => ({ token, tokenError, setToken, validateToken }),
    [token, tokenError, setToken, validateToken],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth должен использоваться внутри AuthProvider');
  }

  return context;
};
