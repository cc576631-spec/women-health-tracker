import { useMemo } from 'react';

interface Cycle {
  _id: string;
  startDate: string;
  cycleLength: number;
}

export interface Prediction {
  nextPeriodStart: Date;
  predictedCycleLength: number;
  ovulationDay: Date;
  fertileWindowStart: Date;
  fertileWindowEnd: Date;
}

function addDays(date: Date, days: number): Date {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
}

export default function usePredictions(cycles: Cycle[]): { prediction: Prediction | null } {
  const prediction = useMemo((): Prediction | null => {
    if (cycles.length === 0) return null;

    const sorted = [...cycles].sort(
      (a, b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime()
    );

    const mostRecent = sorted[sorted.length - 1];

    let predictedCycleLength: number;
    if (sorted.length >= 3) {
      const last3 = sorted.slice(-3).map((c) => c.cycleLength);
      predictedCycleLength = Math.round(last3.reduce((sum, l) => sum + l, 0) / 3);
    } else {
      predictedCycleLength = mostRecent.cycleLength;
    }

    const nextPeriodStart = addDays(new Date(mostRecent.startDate), predictedCycleLength);
    const ovulationDay = addDays(nextPeriodStart, predictedCycleLength - 14);
    const fertileWindowEnd = ovulationDay;
    const fertileWindowStart = addDays(ovulationDay, -5);

    return {
      nextPeriodStart,
      predictedCycleLength,
      ovulationDay,
      fertileWindowStart,
      fertileWindowEnd,
    };
  }, [cycles]);

  return { prediction };
}
