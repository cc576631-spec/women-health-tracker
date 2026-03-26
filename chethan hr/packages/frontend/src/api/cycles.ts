import client from './client';

export const getCycles = async () => {
  const { data } = await client.get('/api/cycles');
  return data;
};

export const createCycle = async (startDate: string, cycleLength: number) => {
  const { data } = await client.post('/api/cycles', { startDate, cycleLength });
  return data;
};

export const updateCycle = async (id: string, startDate: string, cycleLength: number) => {
  const { data } = await client.put(`/api/cycles/${id}`, { startDate, cycleLength });
  return data;
};

export const deleteCycle = async (id: string) => {
  const { data } = await client.delete(`/api/cycles/${id}`);
  return data;
};
