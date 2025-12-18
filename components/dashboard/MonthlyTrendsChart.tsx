'use client';

import { useState, useEffect } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

const COLORS: Record<string, string> = {
  Generated: '#3B82F6', // Blue
  Approved: '#22C55E',  // Green
  Pending: '#F59E0B',   // Orange
};

const KEYS = ['Generated', 'Approved', 'Pending'];

export default function MonthlyTrendsChart() {
  const [barData, setBarData] = useState([]);
  const [selectedKeys, setSelectedKeys] = useState(KEYS);
  const [selectedMonth, setSelectedMonth] = useState("June");

  useEffect(() => {
    const fetchData = async () => {
      const res = await fetch('/api/dashboard/monthly-trends');
      const data = await res.json();
      setBarData(data);
    };

    fetchData();
  }, []);

  const toggleKey = (key: string) => {
    setSelectedKeys((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
    );
  };

  return (
    <div className="bg-white rounded-xl shadow p-4 w-full">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold text-gray-900">Monthly Trends</h2>
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-500">Select Month</span>
          <select
            className="border border-gray-300 rounded-md px-3 py-1 text-sm text-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-500"
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value)}
          >
            {['January', 'February', 'March', 'April', 'May', 'June'].map((month) => (
              <option key={month} value={month}>
                {month}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex justify-end mt-2 mb-4 space-x-4">
        {KEYS.map((key) => (
          <label key={key} className="flex items-center space-x-1 text-sm cursor-pointer">
            <input
              type="checkbox"
              checked={selectedKeys.includes(key)}
              onChange={() => toggleKey(key)}
              className="w-4 h-4 rounded-sm"
              style={{ accentColor: COLORS[key] }}
            />
            <span className="font-medium" style={{ color: COLORS[key] }}>
              {key}
            </span>
          </label>
        ))}
      </div>

      <div className="w-full h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={barData}
            barCategoryGap={20}
            barGap={2}
            barSize={40}
          >
            <XAxis dataKey="name" tick={{ fontSize: 12 }} />
            <YAxis domain={[0, 'dataMax + 500']} tick={{ fontSize: 12 }} />
            <Tooltip />
            {selectedKeys.includes('Generated') && (
              <Bar dataKey="Generated" stackId="a" fill={COLORS.Generated} />
            )}
            {selectedKeys.includes('Approved') && (
              <Bar dataKey="Approved" stackId="a" fill={COLORS.Approved} />
            )}
            {selectedKeys.includes('Pending') && (
              <Bar dataKey="Pending" stackId="a" fill={COLORS.Pending} />
            )}
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
