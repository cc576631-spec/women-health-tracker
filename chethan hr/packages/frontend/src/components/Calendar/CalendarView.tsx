import React, { useState } from 'react';
import DayCell from './DayCell';
import type { Prediction } from '../../hooks/usePredictions';

interface Cycle {
  _id: string;
  startDate: string;
  cycleLength: number;
}

interface SymptomLog {
  date: string;
  painLevel: number;
  mood: string;
  energyLevel: number;
  flowIntensity: string;
}

interface CalendarViewProps {
  cycles: Cycle[];
  prediction: Prediction | null;
  symptomLogs: SymptomLog[];
  onDayClick: (date: string) => void;
}

const DAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

function toDateKey(date: Date): string {
  return date.toISOString().slice(0, 10);
}

function addDays(date: Date, days: number): Date {
  const d = new Date(date);
  d.setDate(d.getDate() + days);
  return d;
}

function buildPeriodDaySet(cycles: Cycle[]): Set<string> {
  const set = new Set<string>();
  for (const cycle of cycles) {
    const start = new Date(cycle.startDate);
    for (let i = 0; i < cycle.cycleLength; i++) {
      set.add(toDateKey(addDays(start, i)));
    }
  }
  return set;
}

function buildFertileSet(prediction: Prediction | null): Set<string> {
  const set = new Set<string>();
  if (!prediction) return set;
  const { fertileWindowStart, fertileWindowEnd } = prediction;
  let cur = new Date(fertileWindowStart);
  while (cur <= fertileWindowEnd) {
    set.add(toDateKey(cur));
    cur = addDays(cur, 1);
  }
  return set;
}

export default function CalendarView({
  cycles,
  prediction,
  symptomLogs,
  onDayClick,
}: CalendarViewProps) {
  const [currentMonth, setCurrentMonth] = useState<Date>(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), 1);
  });

  const periodDays = buildPeriodDaySet(cycles);
  const fertileDays = buildFertileSet(prediction);
  const ovulationKey = prediction ? toDateKey(prediction.ovulationDay) : null;
  const symptomLogMap = new Map(symptomLogs.map((s) => [s.date.slice(0, 10), s]));

  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();

  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const startOffset = firstDay.getDay(); // 0=Sun

  // Build grid: leading empty cells + all days of month
  const totalCells = startOffset + lastDay.getDate();
  const rows = Math.ceil(totalCells / 7);

  const cells: (Date | null)[] = [];
  for (let i = 0; i < startOffset; i++) cells.push(null);
  for (let d = 1; d <= lastDay.getDate(); d++) cells.push(new Date(year, month, d));
  while (cells.length < rows * 7) cells.push(null);

  const prevMonth = () =>
    setCurrentMonth((m) => new Date(m.getFullYear(), m.getMonth() - 1, 1));
  const nextMonth = () =>
    setCurrentMonth((m) => new Date(m.getFullYear(), m.getMonth() + 1, 1));

  const monthLabel = currentMonth.toLocaleDateString(undefined, {
    month: 'long',
    year: 'numeric',
  });

  return (
    <div style={{ width: '100%', maxWidth: 420 }}>
      {/* Navigation */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: 12,
        }}
      >
        <button
          type="button"
          onClick={prevMonth}
          aria-label="Previous month"
          style={{
            background: 'none',
            border: '1px solid var(--border)',
            borderRadius: 4,
            padding: '4px 10px',
            cursor: 'pointer',
            color: 'var(--text)',
          }}
        >
          ‹
        </button>
        <span style={{ fontWeight: 600, fontSize: '1rem' }}>{monthLabel}</span>
        <button
          type="button"
          onClick={nextMonth}
          aria-label="Next month"
          style={{
            background: 'none',
            border: '1px solid var(--border)',
            borderRadius: 4,
            padding: '4px 10px',
            cursor: 'pointer',
            color: 'var(--text)',
          }}
        >
          ›
        </button>
      </div>

      {/* Day name header */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(7, 1fr)',
          gap: 4,
          marginBottom: 4,
        }}
      >
        {DAY_NAMES.map((name) => (
          <div
            key={name}
            style={{
              textAlign: 'center',
              fontSize: '0.75rem',
              color: 'var(--text-muted)',
              fontWeight: 600,
              padding: '4px 0',
            }}
          >
            {name}
          </div>
        ))}
      </div>

      {/* Day grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(7, 1fr)',
          gap: 4,
        }}
      >
        {cells.map((date, idx) => {
          if (!date) {
            return <div key={`empty-${idx}`} style={{ minHeight: 44 }} />;
          }
          const key = toDateKey(date);
          return (
            <DayCell
              key={key}
              date={date}
              isPeriodDay={periodDays.has(key)}
              isOvulationDay={ovulationKey === key}
              isFertileWindow={fertileDays.has(key) && ovulationKey !== key}
              hasSymptomLog={symptomLogMap.has(key)}
              onClick={() => onDayClick(key)}
            />
          );
        })}
      </div>

      {/* Legend */}
      <div
        style={{
          display: 'flex',
          gap: 16,
          marginTop: 12,
          fontSize: '0.75rem',
          color: 'var(--text-muted)',
          flexWrap: 'wrap',
        }}
      >
        <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          <span
            style={{ width: 12, height: 12, borderRadius: 2, backgroundColor: 'var(--period-color)', display: 'inline-block' }}
          />
          Period
        </span>
        <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          <span
            style={{ width: 12, height: 12, borderRadius: 2, backgroundColor: 'var(--ovulation-color)', display: 'inline-block' }}
          />
          Ovulation
        </span>
        <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          <span
            style={{ width: 12, height: 12, borderRadius: 2, backgroundColor: 'var(--fertile-color)', display: 'inline-block' }}
          />
          Fertile window
        </span>
      </div>
    </div>
  );
}
