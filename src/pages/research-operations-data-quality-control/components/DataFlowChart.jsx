import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const DataFlowChart = () => {
  const dataFlowData = [
    {
      time: '00:00',
      sensorNetworks: 1200,
      genomicSequencing: 800,
      surveyUploads: 400,
      qualityScore: 95,
      anomalies: 2
    },
    {
      time: '04:00',
      sensorNetworks: 1400,
      genomicSequencing: 950,
      surveyUploads: 600,
      qualityScore: 92,
      anomalies: 5
    },
    {
      time: '08:00',
      sensorNetworks: 1800,
      genomicSequencing: 1200,
      surveyUploads: 800,
      qualityScore: 88,
      anomalies: 8
    },
    {
      time: '12:00',
      sensorNetworks: 2200,
      genomicSequencing: 1500,
      surveyUploads: 1000,
      qualityScore: 90,
      anomalies: 6
    },
    {
      time: '16:00',
      sensorNetworks: 1900,
      genomicSequencing: 1300,
      surveyUploads: 750,
      qualityScore: 93,
      anomalies: 4
    },
    {
      time: '20:00',
      sensorNetworks: 1600,
      genomicSequencing: 1100,
      surveyUploads: 550,
      qualityScore: 96,
      anomalies: 1
    }
  ];

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      return (
        <div className="bg-white p-4 border border-gray-200 rounded-lg shadow-lg">
          <p className="font-medium text-gray-900 mb-2">{`Time: ${label}`}</p>
          {payload?.map((entry, index) => (
            <p key={index} className="text-sm" style={{ color: entry?.color }}>
              {`${entry?.name}: ${entry?.value?.toLocaleString()}`}
              {entry?.dataKey === 'qualityScore' && '%'}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6 ocean-shadow">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900">Data Flow Volumes</h3>
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-teal-500 rounded-full"></div>
            <span className="text-sm text-gray-600">Sensor Networks</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
            <span className="text-sm text-gray-600">Genomic Sequencing</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
            <span className="text-sm text-gray-600">Survey Uploads</span>
          </div>
        </div>
      </div>
      
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={dataFlowData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="sensorGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#0D7377" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#0D7377" stopOpacity={0.1}/>
              </linearGradient>
              <linearGradient id="genomicGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#3B82F6" stopOpacity={0.1}/>
              </linearGradient>
              <linearGradient id="surveyGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0.1}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
            <XAxis 
              dataKey="time" 
              stroke="#6B7280"
              fontSize={12}
            />
            <YAxis 
              stroke="#6B7280"
              fontSize={12}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend />
            <Area
              type="monotone"
              dataKey="sensorNetworks"
              stackId="1"
              stroke="#0D7377"
              fill="url(#sensorGradient)"
              name="Sensor Networks"
            />
            <Area
              type="monotone"
              dataKey="genomicSequencing"
              stackId="1"
              stroke="#3B82F6"
              fill="url(#genomicGradient)"
              name="Genomic Sequencing"
            />
            <Area
              type="monotone"
              dataKey="surveyUploads"
              stackId="1"
              stroke="#8B5CF6"
              fill="url(#surveyGradient)"
              name="Survey Uploads"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default DataFlowChart;