import { useState, useEffect } from 'react';
import { login as apiLogin, register as apiRegister } from '../api/auth';

const TOKEN_KEY = 'wht_token';

interface AuthUser {
  email: string;
}

interface AuthState {
  user: AuthUser | null;
  token: string | null;
  isLoading: boolean;
}

function decodeJwtPayload(token: string): AuthUser | null {
  try {
    const payload = token.split('.')[1];
    const decoded = JSON.parse(atob(payload));
    return decoded.email ? { email: decoded.email } : null;
  } catch {
    return null;
  }
}

export default function useAuth() {
  const [state, setState] = useState<AuthState>({
    user: null,
    token: null,
    isLoading: true,
  });

  useEffect(() => {
    const token = localStorage.getItem(TOKEN_KEY);
    if (token) {
      const user = decodeJwtPayload(token);
      setState({ user, token, isLoading: false });
    } else {
      setState({ user: null, token: null, isLoading: false });
    }
  }, []);

  const loginFn = async (email: string, password: string) => {
    const { token } = await apiLogin(email, password);
    localStorage.setItem(TOKEN_KEY, token);
    const user = decodeJwtPayload(token);
    setState({ user, token, isLoading: false });
  };

  const registerFn = async (email: string, password: string) => {
    const { token } = await apiRegister(email, password);
    localStorage.setItem(TOKEN_KEY, token);
    const user = decodeJwtPayload(token);
    setState({ user, token, isLoading: false });
  };

  const logout = () => {
    localStorage.removeItem(TOKEN_KEY);
    setState({ user: null, token: null, isLoading: false });
    window.location.href = '/login';
  };

  return { ...state, loginFn, registerFn, logout };
}
