import React from 'react';
import {
  ResponsiveContainer,
  ComposedChart,
  Area,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import { useDashboard } from '../../context/DashboardContext';

export const ForecastChart: React.FC = () => {
  const { predictionResult } = useDashboard();
  const data = predictionResult.forecastData;

  const formatCurrency = (val: number) => `₹${(val / 1000).toFixed(0)}k`;

  return (
    <div className="w-full h-80">
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="confidenceBand" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#06B6D4" stopOpacity={0.35} />
              <stop offset="95%" stopColor="#06B6D4" stopOpacity={0.05} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.4} />
          <XAxis dataKey="date" stroke="#94A3B8" fontSize={12} tickLine={false} />
          <YAxis stroke="#94A3B8" fontSize={11} tickFormatter={formatCurrency} tickLine={false} domain={['auto', 'auto']} />
          <Tooltip
            contentStyle={{
              backgroundColor: '#0F172A',
              borderColor: '#334155',
              borderRadius: '12px',
              color: '#F8FAFC',
              fontSize: '12px',
            }}
            formatter={(val: number) => [`₹${val?.toLocaleString('en-IN')}`, '']}
          />
          <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />

          {/* Shaded Upper/Lower Confidence Interval Band */}
          <Area
            type="monotone"
            dataKey="upperBound"
            name="Upper Confidence Band (95%)"
            stroke="none"
            fill="url(#confidenceBand)"
          />
          <Area
            type="monotone"
            dataKey="lowerBound"
            name="Lower Confidence Band (95%)"
            stroke="none"
            fill="#0F172A"
          />

          {/* Actual Revenue Line */}
          <Line
            type="monotone"
            dataKey="actual"
            name="Actual Revenue (₹)"
            stroke="#10B981"
            strokeWidth={3}
            dot={{ r: 5, fill: '#10B981' }}
            connectNulls={true}
          />

          {/* Predicted Forecast Line */}
          <Line
            type="monotone"
            dataKey="predicted"
            name="ML Predicted Revenue (₹)"
            stroke="#2563EB"
            strokeWidth={3}
            strokeDasharray="5 5"
            dot={{ r: 5, fill: '#2563EB' }}
          />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
};
