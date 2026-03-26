import client from './client';

export const login = async (email: string, password: string): Promise<{ token: string }> => {
  const { data } = await client.post<{ token: string }>('/api/auth/login', { email, password });
  return data;
};

export const register = async (email: string, password: string): Promise<{ token: string }> => {
  const { data } = await client.post<{ token: string }>('/api/auth/register', { email, password });
  return data;
};
