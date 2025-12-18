'use client';

import { useEffect, useState } from 'react';
import { Doughnut } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip as ChartTooltip,
  Legend as ChartLegend,
} from 'chart.js';
import LegendItem from './LegendItem';

ChartJS.register(ArcElement, ChartTooltip, ChartLegend);

interface BreakdownChartProps {
  selectedView: string;
  setSelectedView: (view: string) => void;
}

export default function BreakdownChart({ selectedView, setSelectedView }: BreakdownChartProps) {
  const [donutData, setDonutData] = useState<any>(null);

  useEffect(() => {
    const fetchData = async () => {
      const res = await fetch('/api/dashboard/breakdown');
      const data = await res.json();
      setDonutData(data);
    };
    fetchData();
  }, []);

  if (!donutData) return <div>Loading...</div>;

  const values = donutData.datasets[0].data;

  return (
    <div className="bg-white rounded-xl shadow p-4">
      <div className="flex justify-between items-center mb-4">
        <h2 className="font-medium">Breakdown</h2>
        <div className="space-x-2">
          {['Yearly', 'Monthly', 'Weekly'].map((view) => (
            <button
              key={view}
              onClick={() => setSelectedView(view)}
              className={`px-3 py-1 text-sm rounded-lg border ${
                selectedView === view
                  ? 'bg-gray-800 text-white'
                  : 'bg-gray-100 text-gray-600'
              }`}
            >
              {view}
            </button>
          ))}
        </div>
      </div>

      <div className="flex justify-center">
        <div className="w-[200px] h-[200px]">
          <Doughnut
            data={donutData}
            options={{
              plugins: {
                legend: {
                  display: false,
                },
              },
              maintainAspectRatio: false,
            }}
          />
        </div>
      </div>

      <div className="flex justify-around mt-16 mb-1">
        <LegendItem label="Generated" color="bg-blue-500" value={values[0]} />
        <LegendItem label="Approved" color="bg-green-500" value={values[1]} />
        <LegendItem label="Pending" color="bg-yellow-500" value={values[2]} />
      </div>
    </div>
  );
}
