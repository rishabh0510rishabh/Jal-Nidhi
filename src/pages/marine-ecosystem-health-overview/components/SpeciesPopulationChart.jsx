import React, { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import Icon from '../../../components/AppIcon';

const SpeciesPopulationChart = ({ timeRange }) => {
  const [selectedSpecies, setSelectedSpecies] = useState(['coral', 'fish', 'mammals']);
  const [chartView, setChartView] = useState('population');

  const speciesData = [
    { month: 'Jan', coral: 85, fish: 92, mammals: 78, plankton: 88, seabirds: 82 },
    { month: 'Feb', coral: 87, fish: 89, mammals: 80, plankton: 85, seabirds: 84 },
    { month: 'Mar', coral: 82, fish: 94, mammals: 85, plankton: 90, seabirds: 79 },
    { month: 'Apr', coral: 79, fish: 91, mammals: 88, plankton: 92, seabirds: 81 },
    { month: 'May', coral: 83, fish: 96, mammals: 92, plankton: 89, seabirds: 86 },
    { month: 'Jun', coral: 88, fish: 98, mammals: 95, plankton: 94, seabirds: 89 },
    { month: 'Jul', coral: 91, fish: 95, mammals: 97, plankton: 91, seabirds: 92 },
    { month: 'Aug', coral: 89, fish: 93, mammals: 94, plankton: 88, seabirds: 90 },
    { month: 'Sep', coral: 86, fish: 90, mammals: 91, plankton: 85, seabirds: 87 },
    { month: 'Oct', coral: 84, fish: 87, mammals: 89, plankton: 83, seabirds: 85 },
    { month: 'Nov', coral: 87, fish: 89, mammals: 86, plankton: 86, seabirds: 88 },
    { month: 'Dec', coral: 90, fish: 92, mammals: 88, plankton: 89, seabirds: 91 }
  ];

  const speciesConfig = {
    coral: { color: '#FF6B6B', name: 'Coral Coverage' },
    fish: { color: '#4ECDC4', name: 'Fish Population' },
    mammals: { color: '#45B7D1', name: 'Marine Mammals' },
    plankton: { color: '#96CEB4', name: 'Plankton Density' },
    seabirds: { color: '#FFEAA7', name: 'Seabird Population' }
  };

  const toggleSpecies = (species) => {
    setSelectedSpecies(prev => 
      prev?.includes(species) 
        ? prev?.filter(s => s !== species)
        : [...prev, species]
    );
  };

  const exportData = () => {
    const csvContent = [
      ['Month', ...Object.keys(speciesConfig)?.map(key => speciesConfig?.[key]?.name)],
      ...speciesData?.map(row => [
        row?.month,
        ...Object.keys(speciesConfig)?.map(key => row?.[key])
      ])
    ]?.map(row => row?.join(','))?.join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL?.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'species-population-data.csv';
    a?.click();
    window.URL?.revokeObjectURL(url);
  };

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      return (
        <div className="bg-white p-4 border border-gray-200 rounded-lg shadow-lg">
          <p className="font-medium text-gray-900 mb-2">{`Month: ${label}`}</p>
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
          <h2 className="text-lg font-semibold text-gray-900">Species Population Trends</h2>
          <div className="flex items-center space-x-2">
            <select 
              value={chartView}
              onChange={(e) => setChartView(e?.target?.value)}
              className="text-sm border border-gray-300 rounded-md px-3 py-1 focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="population">Population Index</option>
              <option value="biodiversity">Biodiversity Score</option>
              <option value="health">Health Metrics</option>
            </select>
            <button 
              onClick={exportData}
              className="p-2 text-gray-500 hover:text-gray-700 rounded-md hover:bg-gray-100"
            >
              <Icon name="Download" size={16} />
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {Object.entries(speciesConfig)?.map(([key, config]) => (
            <button
              key={key}
              onClick={() => toggleSpecies(key)}
              className={`flex items-center px-3 py-2 rounded-md text-sm font-medium ocean-transition ${
                selectedSpecies?.includes(key)
                  ? 'text-white' :'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
              style={{
                backgroundColor: selectedSpecies?.includes(key) ? config?.color : undefined
              }}
            >
              <div 
                className="w-3 h-3 rounded-full mr-2"
                style={{ backgroundColor: config?.color }}
              />
              {config?.name}
            </button>
          ))}
        </div>
      </div>
      <div className="p-6">
        <div style={{ width: '100%', height: '400px' }}>
          <ResponsiveContainer>
            <LineChart data={speciesData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis 
                dataKey="month" 
                stroke="#6b7280"
                fontSize={12}
              />
              <YAxis 
                stroke="#6b7280"
                fontSize={12}
                domain={['dataMin - 5', 'dataMax + 5']}
              />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              {selectedSpecies?.map(species => (
                <Line
                  key={species}
                  type="monotone"
                  dataKey={species}
                  stroke={speciesConfig?.[species]?.color}
                  strokeWidth={2}
                  dot={{ fill: speciesConfig?.[species]?.color, strokeWidth: 2, r: 4 }}
                  activeDot={{ r: 6, stroke: speciesConfig?.[species]?.color, strokeWidth: 2 }}
                  name={speciesConfig?.[species]?.name}
                />
              ))}
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-gray-600">Seasonal Peak</span>
              <Icon name="TrendingUp" size={16} className="text-green-600" />
            </div>
            <p className="text-lg font-bold text-gray-900 mt-1">July</p>
            <p className="text-xs text-gray-500">Highest biodiversity month</p>
          </div>

          <div className="bg-gray-50 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-gray-600">Recovery Rate</span>
              <Icon name="Activity" size={16} className="text-blue-600" />
            </div>
            <p className="text-lg font-bold text-gray-900 mt-1">+12.5%</p>
            <p className="text-xs text-gray-500">Year-over-year improvement</p>
          </div>

          <div className="bg-gray-50 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-gray-600">Critical Species</span>
              <Icon name="AlertTriangle" size={16} className="text-yellow-600" />
            </div>
            <p className="text-lg font-bold text-gray-900 mt-1">3</p>
            <p className="text-xs text-gray-500">Requiring immediate attention</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SpeciesPopulationChart;