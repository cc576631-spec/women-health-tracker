import client from './client';

export type Mood = 'happy' | 'neutral' | 'sad' | 'anxious' | 'irritable';
export type FlowIntensity = 'none' | 'light' | 'medium' | 'heavy';

export interface SymptomData {
  painLevel: number;
  mood: Mood;
  energyLevel: number;
  flowIntensity: FlowIntensity;
}

export const getSymptomLogs = async () => {
  const { data } = await client.get('/api/symptoms');
  return data;
};

export const upsertSymptomLog = async (date: string, data: SymptomData) => {
  const { data: responseData } = await client.post('/api/symptoms', { date, ...data });
  return responseData;
};
