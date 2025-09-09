import React from 'react';
import Icon from '../../../components/AppIcon';

const MetricsStrip = () => {
  const metrics = [
    {
      id: 'total-species',
      title: 'Total Species Observed',
      value: '1,523',
      change: '+8.2%',
      trend: 'up',
      subtitle: 'in Ganga basin',
      confidence: '95%',
      icon: 'Fish',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      id: 'population-change',
      title: 'Population Change',
      value: '-5.4%',
      change: '-1.8%',
      trend: 'down',
      subtitle: 'annual average',
      confidence: '89%',
      icon: 'TrendingDown',
      color: 'text-red-600',
      bgColor: 'bg-red-50'
    },
    {
      id: 'genetic-diversity',
      title: 'Genetic Diversity Index',
      value: '0.781',
      change: '+0.015',
      trend: 'up',
      subtitle: 'Shannon index',
      confidence: '92%',
      icon: 'Dna',
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    },
    {
      id: 'prediction-accuracy',
      title: 'Model Prediction Accuracy',
      value: '92.8%',
      change: '+1.5%',
      trend: 'up',
      subtitle: 'model performance',
      confidence: '98%',
      icon: 'Brain',
      color: 'text-purple-600',
      bgColor: 'bg-purple-50'
    }
  ];

  const getTrendIcon = (trend) => {
    return trend === 'up' ? 'ArrowUp' : 'ArrowDown';
  };

  const getTrendColor = (trend) => {
    return trend === 'up' ? 'text-green-600' : 'text-red-600';
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">
      {metrics?.map((metric) => (
        <div key={metric?.id} className="bg-white rounded-lg border border-gray-200 shadow-md hover:shadow-lg transition-shadow p-6">
          <div className="flex items-start justify-between mb-4">
            <div className={`p-3 rounded-lg ${metric?.bgColor}`}>
              <Icon name={metric?.icon} size={24} className={metric?.color} />
            </div>
            <div className="text-right">
              <div className={`flex items-center gap-1 text-sm font-medium ${getTrendColor(metric?.trend)}`}>
                <Icon name={getTrendIcon(metric?.trend)} size={16} />
                <span>{metric?.change}</span>
              </div>
              <div className="text-xs text-gray-500 mt-1">
                {metric?.confidence} confidence
              </div>
            </div>
          </div>
          
          <div className="space-y-2">
            <h3 className="text-sm font-medium text-gray-600">{metric?.title}</h3>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold text-gray-900">{metric?.value}</span>
            </div>
            <p className="text-sm text-gray-500">{metric?.subtitle}</p>
          </div>
          
          {/* Statistical confidence interval bar */}
          <div className="mt-4 pt-4 border-t border-gray-100">
            <div className="flex items-center justify-between text-xs text-gray-500 mb-1">
              <span>Confidence Interval</span>
              <span>{metric?.confidence}</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className={`h-2 rounded-full ${metric?.color?.replace('text-', 'bg-')}`}
                style={{ width: metric?.confidence }}
              ></div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default MetricsStrip;