import React, { useState, useMemo } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ReferenceLine, Brush } from 'recharts';
import Icon from '../../../components/AppIcon';

const PopulationTimeSeriesChart = ({ selectedSpecies = [] }) => {
  const [selectedMetric, setSelectedMetric] = useState('population');
  const [showEnvironmentalCorrelation, setShowEnvironmentalCorrelation] = useState(true);
  const [zoomDomain, setZoomDomain] = useState(null);

  // Mock time series data with environmental correlations
  const timeSeriesData = useMemo(() => {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const years = [2020, 2021, 2022, 2023, 2024];
    
    return years?.flatMap(year => 
      months?.map((month, idx) => ({
        date: `${month} ${year}`,
        timestamp: new Date(year, idx)?.getTime(),
        rohu: Math.max(0, 1200 + Math.sin((year - 2020) * 2 + idx * 0.5) * 200 + (Math.random() - 0.5) * 100),
        catla: Math.max(0, 800 + Math.cos((year - 2020) * 1.5 + idx * 0.3) * 150 + (Math.random() - 0.5) * 80),
        mahseer: Math.max(0, 45 + Math.sin((year - 2020) * 3 + idx * 0.8) * 15 + (Math.random() - 0.5) * 5),
        waterTemp: 22 + Math.sin(idx * 0.5) * 8 + (year - 2020) * 0.3,
        oxygenLevel: 7.2 + Math.cos(idx * 0.4) * 1.5 + (Math.random() - 0.5) * 0.3,
        phLevel: 8.1 + Math.sin(idx * 0.3) * 0.2 + (Math.random() - 0.5) * 0.1
      }))
    );
  }, []);

  const speciesConfig = {
    rohu: { 
      name: 'Rohu', 
      color: '#DC2626', 
      key: 'rohu',
      unit: 'individuals'
    },
    catla: { 
      name: 'Catla', 
      color: '#EA580C', 
      key: 'catla',
      unit: 'individuals'
    },
    mahseer: { 
      name: 'Mahseer', 
      color: '#2563EB', 
      key: 'mahseer',
      unit: 'individuals'
    }
  };

  const environmentalConfig = {
    waterTemp: { 
      name: 'Water Temperature', 
      color: '#059669', 
      key: 'waterTemp',
      unit: '°C'
    },
    oxygenLevel: { 
      name: 'Oxygen Level', 
      color: '#7C3AED', 
      key: 'oxygenLevel',
      unit: 'mg/L'
    },
    phLevel: { 
      name: 'pH Level', 
      color: '#DB2777', 
      key: 'phLevel',
      unit: 'pH'
    }
  };

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      return (
        <div className="bg-white p-4 border border-gray-200 rounded-lg shadow-lg">
          <p className="font-medium text-gray-900 mb-2">{label}</p>
          {payload?.map((entry, index) => (
            <div key={index} className="flex items-center gap-2 text-sm">
              <div 
                className="w-3 h-3 rounded-full" 
                style={{ backgroundColor: entry?.color }}
              ></div>
              <span className="text-gray-600">{entry?.name}:</span>
              <span className="font-medium text-gray-900">
                {typeof entry?.value === 'number' ? entry?.value?.toFixed(1) : entry?.value}
                {entry?.payload?.unit && ` ${entry?.payload?.unit}`}
              </span>
            </div>
          ))}
        </div>
      );
    }
    return null;
  };

  const handleBrushChange = (brushData) => {
    if (brushData && brushData?.startIndex !== undefined && brushData?.endIndex !== undefined) {
      const startData = timeSeriesData?.[brushData?.startIndex];
      const endData = timeSeriesData?.[brushData?.endIndex];
      setZoomDomain([startData?.timestamp, endData?.timestamp]);
    }
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 shadow-md p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">Population Time Series Analysis</h3>
          <p className="text-sm text-gray-600 mt-1">Interactive population trends with environmental correlations</p>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="environmental-correlation"
              checked={showEnvironmentalCorrelation}
              onChange={(e) => setShowEnvironmentalCorrelation(e?.target?.checked)}
              className="rounded border-gray-300 text-primary focus:ring-primary"
            />
            <label htmlFor="environmental-correlation" className="text-sm text-gray-700">
              Environmental Correlation
            </label>
          </div>
          
          <button
            onClick={() => setZoomDomain(null)}
            className="flex items-center gap-2 px-3 py-1.5 text-sm text-gray-600 hover:text-gray-900 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <Icon name="ZoomOut" size={16} />
            Reset Zoom
          </button>
        </div>
      </div>
      <div className="h-96 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={timeSeriesData} margin={{ top: 5, right: 30, left: 20, bottom: 60 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis 
              dataKey="date" 
              tick={{ fontSize: 12 }}
              angle={-45}
              textAnchor="end"
              height={60}
              domain={zoomDomain || ['dataMin', 'dataMax']}
            />
            <YAxis 
              yAxisId="population"
              tick={{ fontSize: 12 }}
              label={{ value: 'Population Count', angle: -90, position: 'insideLeft' }}
            />
            {showEnvironmentalCorrelation && (
              <YAxis 
                yAxisId="environmental"
                orientation="right"
                tick={{ fontSize: 12 }}
                label={{ value: 'Environmental Metrics', angle: 90, position: 'insideRight' }}
              />
            )}
            <Tooltip content={<CustomTooltip />} />
            <Legend />
            
            {/* Population lines */}
            {Object.entries(speciesConfig)?.map(([key, config]) => (
              <Line
                key={key}
                yAxisId="population"
                type="monotone"
                dataKey={config?.key}
                stroke={config?.color}
                strokeWidth={2}
                name={config?.name}
                dot={{ r: 3 }}
                activeDot={{ r: 5 }}
              />
            ))}
            
            {/* Environmental correlation lines */}
            {showEnvironmentalCorrelation && Object.entries(environmentalConfig)?.map(([key, config]) => (
              <Line
                key={key}
                yAxisId="environmental"
                type="monotone"
                dataKey={config?.key}
                stroke={config?.color}
                strokeWidth={1}
                strokeDasharray="5 5"
                name={config?.name}
                dot={false}
              />
            ))}
            
            {/* Reference lines for critical thresholds */}
            <ReferenceLine 
              yAxisId="population" 
              y={1000} 
              stroke="#DC2626" 
              strokeDasharray="3 3" 
              label="Critical Threshold"
            />
            
            <Brush 
              dataKey="date" 
              height={30} 
              stroke="#0D7377"
              onChange={handleBrushChange}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-gray-50 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <Icon name="TrendingUp" size={16} className="text-green-600" />
            <span className="text-sm font-medium text-gray-900">Positive Trends</span>
          </div>
          <p className="text-xs text-gray-600">
            Mahseer populations showing 12% recovery over 2 years
          </p>
        </div>
        
        <div className="bg-gray-50 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <Icon name="AlertTriangle" size={16} className="text-orange-600" />
            <span className="text-sm font-medium text-gray-900">Concerning Patterns</span>
          </div>
          <p className="text-xs text-gray-600">
            Rohu decline correlates with temperature increases
          </p>
        </div>
        
        <div className="bg-gray-50 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <Icon name="Activity" size={16} className="text-blue-600" />
            <span className="text-sm font-medium text-gray-900">Seasonal Patterns</span>
          </div>
          <p className="text-xs text-gray-600">
            Strong seasonal migration patterns detected in Q2-Q3
          </p>
        </div>
      </div>
    </div>
  );
};

export default PopulationTimeSeriesChart;