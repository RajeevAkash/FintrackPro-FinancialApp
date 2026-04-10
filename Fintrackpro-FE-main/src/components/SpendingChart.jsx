import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';

const COLORS = ['#34d399', '#fb7185', '#60a5fa', '#f472b6', '#a78bfa', '#fbbf24'];

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white p-3 rounded-xl shadow-xl border border-slate-100">
        <p className="font-bold text-slate-800 capitalize">{payload[0].name}</p>
        <p className="text-mint-600 font-semibold">
          Rs. {payload[0].value.toLocaleString('en-LK')}
        </p>
      </div>);

  }
  return null;
};

export function SpendingChart({ data }) {
  // Group data by category
  const categoryData = data.
  filter((t) => t.type === 'expense').
  reduce((acc, curr) => {
    const existing = acc.find((item) => item.name === curr.category);
    if (existing) {
      existing.value += Math.abs(curr.amount);
    } else {
      acc.push({ name: curr.category, value: Math.abs(curr.amount) });
    }
    return acc;
  }, []);

  // Calculate total for percentages
  const total = categoryData.reduce((sum, item) => sum + item.value, 0);

  if (categoryData.length === 0) {
    return (
      <div className="bg-white p-6 rounded-2xl shadow-soft border border-slate-100 h-[300px] flex items-center justify-center">
        <p className="text-slate-400 font-medium">No spending data yet</p>
      </div>);

  }

  return (
    <div className="bg-white p-6 rounded-2xl shadow-soft border border-slate-100">
      <h3 className="text-lg font-bold text-slate-800 mb-4">Spending by Category</h3>
      <div className="h-[220px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={categoryData}
              cx="50%"
              cy="50%"
              innerRadius={50}
              outerRadius={70}
              paddingAngle={5}
              dataKey="value">

              {categoryData.map((entry, index) =>
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} stroke="none" />
              )}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
          </PieChart>
        </ResponsiveContainer>
      </div>
      {/* Legend with percentages */}
      <div className="grid grid-cols-2 gap-2 mt-4">
        {categoryData.map((item, index) =>
        <div key={item.name} className="flex items-center gap-2">
            <div
            className="w-3 h-3 rounded-full"
            style={{ backgroundColor: COLORS[index % COLORS.length] }} />

            <span className="text-xs text-slate-600 capitalize">{item.name}</span>
            <span className="text-xs font-bold text-slate-800 ml-auto">
              {Math.round(item.value / total * 100)}%
            </span>
          </div>
        )}
      </div>
    </div>);

}