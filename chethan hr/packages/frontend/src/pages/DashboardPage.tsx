import { useState } from 'react';
import useCycles from '../hooks/useCycles';
import usePredictions from '../hooks/usePredictions';
import CycleForm from '../components/Cycles/CycleForm';

function formatDate(date: Date): string {
  return date.toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' });
}

export default function DashboardPage() {
  const { cycles, isLoading, error, deleteCycleFn } = useCycles();
  const { prediction } = usePredictions(cycles);
  const [editingId, setEditingId] = useState<string | null>(null);

  if (isLoading) {
    return <p>Loading…</p>;
  }

  if (error) {
    return <p role="alert">{error}</p>;
  }

  return (
    <main>
      <h1>Dashboard</h1>

      {cycles.length === 0 ? (
        <section>
          <p>Log your first cycle to see predictions</p>
          <CycleForm />
        </section>
      ) : (
        <>
          {prediction && (
            <section aria-label="Predictions">
              <h2>Predictions</h2>
              <div>
                <div>
                  <strong>Next Period</strong>
                  <span>{formatDate(prediction.nextPeriodStart)}</span>
                </div>
                <div>
                  <strong>Ovulation Day</strong>
                  <span>{formatDate(prediction.ovulationDay)}</span>
                </div>
                <div>
                  <strong>Fertile Window</strong>
                  <span>
                    {formatDate(prediction.fertileWindowStart)} –{' '}
                    {formatDate(prediction.fertileWindowEnd)}
                  </span>
                </div>
                <div>
                  <strong>Predicted Cycle Length</strong>
                  <span>{prediction.predictedCycleLength} days</span>
                </div>
              </div>
            </section>
          )}

          <section aria-label="Cycle history">
            <h2>Your Cycles</h2>
            <CycleForm />
            <ul>
              {cycles.map((cycle) => (
                <li key={cycle._id}>
                  {editingId === cycle._id ? (
                    <CycleForm
                      existingCycle={cycle}
                      onSuccess={() => setEditingId(null)}
                    />
                  ) : (
                    <div>
                      <span>
                        {formatDate(new Date(cycle.startDate))} — {cycle.cycleLength} days
                      </span>
                      <button onClick={() => setEditingId(cycle._id)}>Edit</button>
                      <button onClick={() => deleteCycleFn(cycle._id)}>Delete</button>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </section>
        </>
      )}
    </main>
  );
}
