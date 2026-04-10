import React from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from 'recharts';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white p-3 rounded-xl shadow-xl border border-slate-100">
        <p className="font-bold text-slate-800 mb-1">{label}</p>
        {payload.map((p, index) =>
          p.value != null ? (
            <p
              key={index}
              className={`text-sm font-medium ${
                p.name === 'actual' ? 'text-mint-600' : 'text-slate-400'
              }`}
            >
              {p.name === 'actual' ? 'Actual Spending' : 'Predicted'}:{' '}
              LKR {Number(p.value).toLocaleString('en-LK', { minimumFractionDigits: 2 })}
            </p>
          ) : null
        )}
      </div>
    );
  }
  return null;
};

const formatLKR = (value) => {
  if (value >= 1000000) return `LKR ${(value / 1000000).toFixed(1)}M`;
  if (value >= 1000) return `LKR ${(value / 1000).toFixed(0)}K`;
  return `LKR ${value}`;
};

export function ForecastChart({ data }) {
  // Backend returns { labels: string[], actual: (number|null)[], forecast: (number|null)[] }
  const hasBackendData =
    data &&
    !Array.isArray(data) &&
    Array.isArray(data.labels) &&
    data.labels.length > 0;

  let chartData = [];
  let todayIndex = -1;

  if (hasBackendData) {
    // Build cumulative sums so the graph rises smoothly like the reference image
    let cumulativeActual = 0;
    let cumulativePredicted = 0;

    chartData = data.labels.map((label, i) => {
      const dailyActual = data.actual[i];
      const dailyForecast = data.forecast[i];

      // Accumulate actual spending (past days)
      if (dailyActual != null) {
        cumulativeActual += Math.abs(dailyActual);
        todayIndex = i;
      }

      // Accumulate predicted spending (future days, starting from today's cumulative)
      if (dailyForecast != null) {
        cumulativePredicted += Math.abs(dailyForecast);
      }

      return {
        name: label.slice(5), // "2026-04-03" → "04-03"
        actual:    dailyActual    != null ? Math.round(cumulativeActual)    : undefined,
        predicted: dailyForecast  != null ? Math.round(cumulativeActual + cumulativePredicted) : undefined,
      };
    });

    // Bridge the gap: the predicted line should start exactly where actual ends
    if (todayIndex >= 0 && todayIndex + 1 < chartData.length) {
      const bridgeValue = chartData[todayIndex].actual;
      chartData[todayIndex + 1] = {
        ...chartData[todayIndex + 1],
        predicted: bridgeValue,
      };
    }
  } else {
    // Fallback default data
    chartData = [
      { name: 'Week 1', actual: 0,    predicted: undefined },
      { name: 'Week 2', actual: 500,  predicted: undefined },
      { name: 'Week 3', actual: 1200, predicted: undefined },
      { name: 'Week 4', actual: 1800, predicted: 1800 },
      { name: 'Week 5', actual: undefined, predicted: 2400 },
      { name: 'Week 6', actual: undefined, predicted: 3100 },
    ];
    todayIndex = 3;
  }

  const todayLabel = todayIndex >= 0 ? chartData[todayIndex]?.name : null;

  return (
    <div className="bg-white p-6 rounded-2xl shadow-soft border border-slate-100 h-[380px]">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-bold text-slate-800">Budget Forecast</h3>
        <div className="flex gap-4 text-xs font-medium">
          <div className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-mint-500"></div>
            <span className="text-slate-500">Actual</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-slate-300"></div>
            <span className="text-slate-400">Predicted</span>
          </div>
        </div>
      </div>

      <ResponsiveContainer width="100%" height="82%">
        <LineChart data={chartData} margin={{ top: 10, right: 20, bottom: 5, left: 15 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
          <XAxis
            dataKey="name"
            axisLine={false}
            tickLine={false}
            tick={{ fill: '#94a3b8', fontSize: 11 }}
            dy={10}
            interval={2}
          />
          <YAxis
            axisLine={false}
            tickLine={false}
            tick={{ fill: '#94a3b8', fontSize: 11 }}
            tickFormatter={formatLKR}
            width={80}
          />
          <Tooltip content={<CustomTooltip />} />
          {todayLabel && (
            <ReferenceLine
              x={todayLabel}
              stroke="#94a3b8"
              strokeDasharray="4 4"
              label={{ value: 'Today', position: 'top', fontSize: 11, fill: '#94a3b8' }}
            />
          )}
          {/* Predicted — dashed grey, future only */}
          <Line
            type="monotone"
            dataKey="predicted"
            stroke="#cbd5e1"
            strokeWidth={2}
            strokeDasharray="6 4"
            dot={false}
            activeDot={{ r: 4, fill: '#94a3b8' }}
            connectNulls={true}
          />
          {/* Actual — solid green, cumulative, smooth */}
          <Line
            type="monotone"
            dataKey="actual"
            stroke="#34d399"
            strokeWidth={3}
            dot={{ r: 3, fill: '#34d399', strokeWidth: 2, stroke: '#fff' }}
            activeDot={{ r: 6, fill: '#34d399', strokeWidth: 0 }}
            connectNulls={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}