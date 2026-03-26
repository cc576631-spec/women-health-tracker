import React, { useState } from 'react';
import useCycles from '../hooks/useCycles';
import usePredictions from '../hooks/usePredictions';
import useSymptoms, { type SymptomLog } from '../hooks/useSymptoms';
import CalendarView from '../components/Calendar/CalendarView';
import SymptomSummaryPopover from '../components/Calendar/SymptomSummaryPopover';

export default function CalendarPage() {
  const { cycles, isLoading: cyclesLoading } = useCycles();
  const { prediction } = usePredictions(cycles);
  const { symptomLogs, isLoading: symptomsLoading } = useSymptoms();

  const [selectedDate, setSelectedDate] = useState<string | null>(null);

  const isLoading = cyclesLoading || symptomsLoading;

  const selectedLog = selectedDate
    ? (symptomLogs.find((log: SymptomLog) => log.date.slice(0, 10) === selectedDate) ?? null)
    : null;

  const handleDayClick = (date: string) => {
    const log = symptomLogs.find((l: SymptomLog) => l.date.slice(0, 10) === date);
    if (log) {
      setSelectedDate(date);
    }
  };

  if (isLoading) {
    return <p>Loading…</p>;
  }

  return (
    <main style={{ padding: 16 }}>
      <h1 style={{ marginBottom: 16 }}>Calendar</h1>

      <CalendarView
        cycles={cycles}
        prediction={prediction}
        symptomLogs={symptomLogs}
        onDayClick={handleDayClick}
      />

      <SymptomSummaryPopover
        symptomLog={selectedLog}
        onClose={() => setSelectedDate(null)}
      />
    </main>
  );
}
