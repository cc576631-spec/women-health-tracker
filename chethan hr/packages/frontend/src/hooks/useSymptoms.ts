import { useState, useEffect, useCallback } from 'react';
import { getSymptomLogs, upsertSymptomLog, type SymptomData } from '../api/symptoms';

export interface SymptomLog {
  _id?: string;
  date: string;
  painLevel: number;
  mood: string;
  energyLevel: number;
  flowIntensity: string;
}

export default function useSymptoms() {
  const [symptomLogs, setSymptomLogs] = useState<SymptomLog[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchLogs = useCallback(async () => {
    setIsLoading(true);
    try {
      const data = await getSymptomLogs();
      setSymptomLogs(data);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchLogs();
  }, [fetchLogs]);

  const upsertFn = async (date: string, data: SymptomData) => {
    await upsertSymptomLog(date, data);
    await fetchLogs();
  };

  return { symptomLogs, isLoading, upsertFn };
}
