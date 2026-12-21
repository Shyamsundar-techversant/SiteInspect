import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import storage from '../../handler/Storage';
import { clearToken, getToken } from '../../handler/Token';
import StaticVariables from '../../preference/StaticVariables';
import type { User } from '../../types';

type AuthContextValue = {
  token: string | null;
  user: User | null;
  isLoading: boolean;
  signIn: (token: string, nextUser: User) => void;
  signOut: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [token, setToken] = useState<string | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    Promise.all([
      getToken(),
      Promise.resolve(storage.getString(StaticVariables.KEY_USER)),
    ])
      .then(([savedToken, savedUser]) => {
        if (!isMounted) return;
        if (savedToken) setToken(savedToken);
        if (savedToken && savedUser) {
          const parsedUser = JSON.parse(savedUser) as User;
          setUser({ ...parsedUser, accessToken: savedToken });
        }
        setIsLoading(false);
      })
      .catch(() => {
        if (isMounted) setIsLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const value = useMemo(
    () => ({
      token,
      user,
      isLoading,
      signIn: (nextToken: string, nextUser: User) => {
        setToken(nextToken);
        setUser(nextUser);
      },
      signOut: async () => {
        await clearToken();
        storage.remove(StaticVariables.KEY_USER);
        setToken(null);
        setUser(null);
      },
    }),
    [isLoading, token, user],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
}
