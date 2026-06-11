import {
  createContext,
  useContext,
  useState,
  useEffect,
  useMemo,
  type ReactNode,
} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

type User = { name: string; role: string } | null;

type AuthContextType = {
  user: User;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | null>(null);
const STORAGE_KEY = 'cardioia_token';

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User>(null);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY).then((token) => {
      if (token) {
        setUser({ name: 'Dra. Cardia', role: 'cardio' });
      }
    });
  }, []);

  async function login(email: string, password: string): Promise<boolean> {
    if (!email || !password) throw new Error('Informe email e senha.');
    const token = `fake.token.cardioia`;
    await AsyncStorage.setItem(STORAGE_KEY, token);
    setUser({ name: 'Dra. Cardia', role: 'cardio' });
    return true;
  }

  async function logout() {
    await AsyncStorage.removeItem(STORAGE_KEY);
    setUser(null);
  }

  const value = useMemo<AuthContextType>(
    () => ({ user, isAuthenticated: !!user, login, logout }),
    [user]
  );

  return (
    <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth fora do AuthProvider');
  return ctx;
}