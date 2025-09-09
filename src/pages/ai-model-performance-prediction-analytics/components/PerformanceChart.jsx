import React, { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import Icon from '../../../components/AppIcon';

const PerformanceChart = () => {
  const [selectedMetrics, setSelectedMetrics] = useState({
    accuracy: true,
    precision: true,
    recall: false,
    f1Score: false
  });

  const [timeRange, setTimeRange] = useState('7d');

  const performanceData = [
    {
      date: '2025-01-02',
      accuracy: 89.2,
      precision: 87.5,
      recall: 91.3,
      f1Score: 89.4
    },
    {
      date: '2025-01-03',
      accuracy: 90.1,
      precision: 88.7,
      recall: 92.1,
      f1Score: 90.4
    },
    {
      date: '2025-01-04',
      accuracy: 91.5,
      precision: 89.8,
      recall: 93.2,
      f1Score: 91.5
    },
    {
      date: '2025-01-05',
      accuracy: 92.3,
      precision: 90.5,
      recall: 94.1,
      f1Score: 92.3
    },
    {
      date: '2025-01-06',
      accuracy: 93.1,
      precision: 91.2,
      recall: 95.0,
      f1Score: 93.1
    },
    {
      date: '2025-01-07',
      accuracy: 94.2,
      precision: 92.1,
      recall: 96.3,
      f1Score: 94.2
    },
    {
      date: '2025-01-08',
      accuracy: 94.7,
      precision: 92.3,
      recall: 96.1,
      f1Score: 94.2
    }
  ];

  const timeRanges = [
    { value: '7d', label: '7 Days' },
    { value: '30d', label: '30 Days' },
    { value: '90d', label: '90 Days' },
    { value: '1y', label: '1 Year' }
  ];

  const metricColors = {
    accuracy: '#0D7377',
    precision: '#14FFEC',
    recall: '#059669',
    f1Score: '#D97706'
  };

  const toggleMetric = (metric) => {
    setSelectedMetrics(prev => ({
      ...prev,
      [metric]: !prev?.[metric]
    }));
  };

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      return (
        <div className="bg-white p-4 border border-gray-200 rounded-lg shadow-lg">
          <p className="text-sm font-medium text-gray-900 mb-2">{`Date: ${label}`}</p>
          {payload?.map((entry, index) => (
            <p key={index} className="text-sm" style={{ color: entry?.color }}>
              {`${entry?.name}: ${entry?.value}%`}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-white rounded-lg ocean-shadow">
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900 flex items-center">
            <Icon name="TrendingUp" size={20} className="mr-2" />
            Model Performance Trends
          </h3>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              {timeRanges?.map((range) => (
                <button
                  key={range?.value}
                  onClick={() => setTimeRange(range?.value)}
                  className={`px-3 py-1 rounded-md text-sm font-medium ocean-transition ${
                    timeRange === range?.value
                      ? 'bg-primary text-white' :'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {range?.label}
                </button>
              ))}
            </div>
            <button className="p-2 text-gray-400 hover:text-gray-600 ocean-transition">
              <Icon name="Download" size={16} />
            </button>
          </div>
        </div>
        
        <div className="flex items-center space-x-6">
          {Object.entries(selectedMetrics)?.map(([metric, isSelected]) => (
            <button
              key={metric}
              onClick={() => toggleMetric(metric)}
              className={`flex items-center space-x-2 px-3 py-2 rounded-lg ocean-transition ${
                isSelected 
                  ? 'bg-gray-100 text-gray-900' :'text-gray-500 hover:text-gray-700'
              }`}
            >
              <div 
                className={`w-3 h-3 rounded-full ${isSelected ? 'opacity-100' : 'opacity-30'}`}
                style={{ backgroundColor: metricColors?.[metric] }}
              />
              <span className="text-sm font-medium capitalize">
                {metric === 'f1Score' ? 'F1-Score' : metric}
              </span>
            </button>
          ))}
        </div>
      </div>
      <div className="p-6">
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={performanceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis 
                dataKey="date" 
                stroke="#6b7280"
                fontSize={12}
                tickFormatter={(value) => new Date(value)?.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
              />
              <YAxis 
                stroke="#6b7280"
                fontSize={12}
                domain={['dataMin - 5', 'dataMax + 2']}
                tickFormatter={(value) => `${value}%`}
              />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              
              {selectedMetrics?.accuracy && (
                <Line
                  type="monotone"
                  dataKey="accuracy"
                  stroke={metricColors?.accuracy}
                  strokeWidth={2}
                  dot={{ fill: metricColors?.accuracy, strokeWidth: 2, r: 4 }}
                  activeDot={{ r: 6 }}
                  name="Accuracy"
                />
              )}
              
              {selectedMetrics?.precision && (
                <Line
                  type="monotone"
                  dataKey="precision"
                  stroke={metricColors?.precision}
                  strokeWidth={2}
                  dot={{ fill: metricColors?.precision, strokeWidth: 2, r: 4 }}
                  activeDot={{ r: 6 }}
                  name="Precision"
                />
              )}
              
              {selectedMetrics?.recall && (
                <Line
                  type="monotone"
                  dataKey="recall"
                  stroke={metricColors?.recall}
                  strokeWidth={2}
                  dot={{ fill: metricColors?.recall, strokeWidth: 2, r: 4 }}
                  activeDot={{ r: 6 }}
                  name="Recall"
                />
              )}
              
              {selectedMetrics?.f1Score && (
                <Line
                  type="monotone"
                  dataKey="f1Score"
                  stroke={metricColors?.f1Score}
                  strokeWidth={2}
                  dot={{ fill: metricColors?.f1Score, strokeWidth: 2, r: 4 }}
                  activeDot={{ r: 6 }}
                  name="F1-Score"
                />
              )}
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default PerformanceChart;