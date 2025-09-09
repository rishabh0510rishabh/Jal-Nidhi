import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import Icon from '../../../components/AppIcon';

const FeatureImportance = () => {
  const [selectedModel, setSelectedModel] = useState('DeepFish-CNN-v3.2');
  const [sortOrder, setSortOrder] = useState('desc');

  const models = [
    'DeepFish-CNN-v3.2',
    'MarineNet-ResNet50',
    'OceanAI-Transformer',
    'BioDiversity-YOLO'
  ];

  const featureData = [
    { feature: 'Fin Shape', importance: 0.234, category: 'Morphological' },
    { feature: 'Body Length', importance: 0.198, category: 'Morphological' },
    { feature: 'Color Pattern', importance: 0.187, category: 'Visual' },
    { feature: 'Scale Texture', importance: 0.156, category: 'Visual' },
    { feature: 'Head Size', importance: 0.143, category: 'Morphological' },
    { feature: 'Eye Position', importance: 0.128, category: 'Morphological' },
    { feature: 'Tail Shape', importance: 0.112, category: 'Morphological' },
    { feature: 'Stripe Pattern', importance: 0.098, category: 'Visual' },
    { feature: 'Gill Cover', importance: 0.087, category: 'Morphological' },
    { feature: 'Dorsal Fin', importance: 0.076, category: 'Morphological' },
    { feature: 'Body Depth', importance: 0.065, category: 'Morphological' },
    { feature: 'Mouth Size', importance: 0.054, category: 'Morphological' }
  ];

  const sortedData = [...featureData]?.sort((a, b) => {
    return sortOrder === 'desc' ? b?.importance - a?.importance : a?.importance - b?.importance;
  });

  const getCategoryColor = (category) => {
    switch (category) {
      case 'Morphological': return '#0D7377';
      case 'Visual': return '#14FFEC';
      case 'Behavioral': return '#059669';
      default: return '#6B7280';
    }
  };

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      const data = payload?.[0]?.payload;
      return (
        <div className="bg-white p-4 border border-gray-200 rounded-lg shadow-lg">
          <p className="text-sm font-medium text-gray-900 mb-1">{label}</p>
          <p className="text-sm text-gray-600 mb-1">
            Category: <span className="font-medium">{data?.category}</span>
          </p>
          <p className="text-sm" style={{ color: payload?.[0]?.color }}>
            Importance: <span className="font-bold">{(data?.importance * 100)?.toFixed(1)}%</span>
          </p>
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
            <Icon name="BarChart2" size={20} className="mr-2" />
            Feature Importance Analysis
          </h3>
          <div className="flex items-center space-x-4">
            <select
              value={selectedModel}
              onChange={(e) => setSelectedModel(e?.target?.value)}
              className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            >
              {models?.map((model) => (
                <option key={model} value={model}>{model}</option>
              ))}
            </select>
            <button
              onClick={() => setSortOrder(sortOrder === 'desc' ? 'asc' : 'desc')}
              className="flex items-center space-x-2 px-3 py-2 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 ocean-transition"
            >
              <Icon name={sortOrder === 'desc' ? 'ArrowDown' : 'ArrowUp'} size={16} />
              <span className="text-sm">Sort</span>
            </button>
          </div>
        </div>

        <div className="flex items-center space-x-6">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: getCategoryColor('Morphological') }}></div>
            <span className="text-sm text-gray-600">Morphological</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: getCategoryColor('Visual') }}></div>
            <span className="text-sm text-gray-600">Visual</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: getCategoryColor('Behavioral') }}></div>
            <span className="text-sm text-gray-600">Behavioral</span>
          </div>
        </div>
      </div>
      <div className="p-6">
        <div className="h-80 mb-6">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={sortedData}
              layout="horizontal"
              margin={{ top: 5, right: 30, left: 80, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis 
                type="number" 
                stroke="#6b7280"
                fontSize={12}
                tickFormatter={(value) => `${(value * 100)?.toFixed(0)}%`}
              />
              <YAxis 
                type="category" 
                dataKey="feature"
                stroke="#6b7280"
                fontSize={12}
                width={80}
              />
              <Tooltip content={<CustomTooltip />} />
              <Bar 
                dataKey="importance" 
                fill={(entry) => getCategoryColor(entry?.category)}
                radius={[0, 4, 4, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="text-md font-semibold text-gray-900 mb-3 flex items-center">
              <Icon name="TrendingUp" size={16} className="mr-2 text-green-600" />
              Top Contributing Features
            </h4>
            <div className="space-y-2">
              {sortedData?.slice(0, 5)?.map((feature, index) => (
                <div key={feature?.feature} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="flex items-center justify-center w-6 h-6 bg-primary text-white rounded-full text-xs font-bold">
                      {index + 1}
                    </div>
                    <div>
                      <div className="text-sm font-medium text-gray-900">{feature?.feature}</div>
                      <div className="text-xs text-gray-500">{feature?.category}</div>
                    </div>
                  </div>
                  <div className="text-sm font-bold text-primary">
                    {(feature?.importance * 100)?.toFixed(1)}%
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-md font-semibold text-gray-900 mb-3 flex items-center">
              <Icon name="Info" size={16} className="mr-2 text-blue-600" />
              Feature Categories
            </h4>
            <div className="space-y-3">
              {['Morphological', 'Visual', 'Behavioral']?.map((category) => {
                const categoryFeatures = featureData?.filter(f => f?.category === category);
                const totalImportance = categoryFeatures?.reduce((sum, f) => sum + f?.importance, 0);
                
                return (
                  <div key={category} className="p-3 border border-gray-200 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        <div 
                          className="w-3 h-3 rounded-full" 
                          style={{ backgroundColor: getCategoryColor(category) }}
                        ></div>
                        <span className="text-sm font-medium text-gray-900">{category}</span>
                      </div>
                      <span className="text-sm font-bold text-gray-900">
                        {(totalImportance * 100)?.toFixed(1)}%
                      </span>
                    </div>
                    <div className="text-xs text-gray-500">
                      {categoryFeatures?.length} features contributing to model predictions
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeatureImportance;