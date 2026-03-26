import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

interface SymptomLogPoint {
  date: string;
  painLevel: number;
  energyLevel: number;
}

interface Props {
  symptomLogs: SymptomLogPoint[];
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
}

export default function SymptomTrendChart({ symptomLogs }: Props) {
  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

  const filtered = symptomLogs.filter((log) => new Date(log.date) >= thirtyDaysAgo);

  if (filtered.length < 7) {
    return <p>Log at least 7 symptoms to see this chart</p>;
  }

  const data = filtered
    .slice()
    .sort((a, b) => a.date.localeCompare(b.date))
    .map((log) => ({
      date: formatDate(log.date),
      painLevel: log.painLevel,
      energyLevel: log.energyLevel,
    }));

  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={data} margin={{ top: 8, right: 16, left: 0, bottom: 8 }}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="date" label={{ value: 'Date', position: 'insideBottom', offset: -4 }} />
        <YAxis
          domain={[0, 10]}
          label={{ value: 'Level (1–10)', angle: -90, position: 'insideLeft', offset: 10 }}
        />
        <Tooltip />
        <Legend verticalAlign="top" />
        <Line type="monotone" dataKey="painLevel" name="Pain Level" stroke="#e91e8c" strokeWidth={2} dot={{ r: 3 }} />
        <Line type="monotone" dataKey="energyLevel" name="Energy Level" stroke="#2196f3" strokeWidth={2} dot={{ r: 3 }} />
      </LineChart>
    </ResponsiveContainer>
  );
}
