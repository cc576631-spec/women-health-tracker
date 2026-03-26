import useCycles from '../hooks/useCycles';
import useSymptoms from '../hooks/useSymptoms';
import CycleLengthChart from '../components/Charts/CycleLengthChart';
import SymptomTrendChart from '../components/Charts/SymptomTrendChart';

export default function ChartsPage() {
  const { cycles, isLoading: cyclesLoading } = useCycles();
  const { symptomLogs, isLoading: symptomsLoading } = useSymptoms();

  if (cyclesLoading || symptomsLoading) {
    return <p>Loading…</p>;
  }

  return (
    <main style={{ padding: 16 }}>
      <h1>Charts</h1>

      <section aria-label="Cycle length chart" style={{ marginBottom: 32 }}>
        <h2>Cycle Lengths Over Time</h2>
        <CycleLengthChart cycles={cycles} />
      </section>

      <section aria-label="Symptom trend chart">
        <h2>Symptom Trends (Last 30 Days)</h2>
        <SymptomTrendChart symptomLogs={symptomLogs} />
      </section>
    </main>
  );
}
