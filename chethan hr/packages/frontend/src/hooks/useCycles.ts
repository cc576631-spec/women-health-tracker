import { useState, useEffect, useCallback } from 'react';
import { getCycles, createCycle, updateCycle, deleteCycle } from '../api/cycles';

interface Cycle {
  _id: string;
  startDate: string;
  cycleLength: number;
}

export default function useCycles() {
  const [cycles, setCycles] = useState<Cycle[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchCycles = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await getCycles();
      setCycles(data);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to load cycles.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCycles();
  }, [fetchCycles]);

  const createCycleFn = async (startDate: string, cycleLength: number) => {
    await createCycle(startDate, cycleLength);
    await fetchCycles();
  };

  const updateCycleFn = async (id: string, startDate: string, cycleLength: number) => {
    await updateCycle(id, startDate, cycleLength);
    await fetchCycles();
  };

  const deleteCycleFn = async (id: string) => {
    await deleteCycle(id);
    await fetchCycles();
  };

  return { cycles, isLoading, error, createCycleFn, updateCycleFn, deleteCycleFn };
}
