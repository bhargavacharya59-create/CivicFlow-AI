'use client';

import { LineChart, Line, ResponsiveContainer, Tooltip } from 'recharts';

// Random sparkline seeds per colour
const genData = (up: boolean) =>
  Array.from({ length: 7 }, (_, i) => ({
    v: up
      ? 40 + i * 8 + Math.random() * 12
      : 80 - i * 7 + Math.random() * 12,
  }));

export function SparklineChart({ trendUp }: { trendUp: boolean }) {
  const data = genData(trendUp);
  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={data}>
        <Line
          type="monotone"
          dataKey="v"
          stroke={trendUp ? '#22c55e' : '#ef4444'}
          strokeWidth={2}
          dot={false}
        />
        <Tooltip
          contentStyle={{ display: 'none' }}
          cursor={false}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
