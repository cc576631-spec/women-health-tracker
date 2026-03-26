import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

interface CycleDataPoint {
  startDate: string;
  cycleLength: number;
}

interface Props {
  cycles: CycleDataPoint[];
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
}

export default function CycleLengthChart({ cycles }: Props) {
  if (cycles.length < 2) {
    return <p>Log at least 2 cycles to see this chart</p>;
  }

  const data = cycles.map((c) => ({
    date: formatDate(c.startDate),
    cycleLength: c.cycleLength,
  }));

  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={data} margin={{ top: 8, right: 16, left: 0, bottom: 8 }}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="date" label={{ value: 'Cycle Start Date', position: 'insideBottom', offset: -4 }} />
        <YAxis
          label={{ value: 'Cycle Length (days)', angle: -90, position: 'insideLeft', offset: 10 }}
          domain={['auto', 'auto']}
        />
        <Tooltip formatter={(value: number) => [`${value} days`, 'Cycle Length']} />
        <Line type="monotone" dataKey="cycleLength" stroke="#e91e8c" strokeWidth={2} dot={{ r: 4 }} activeDot={{ r: 6 }} />
      </LineChart>
    </ResponsiveContainer>
  );
}
