import React from 'react';
import Icon from '../../../components/AppIcon';

const EcosystemHealthCard = ({ title, value, unit, trend, trendValue, status, icon, sparklineData }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'excellent': return 'text-green-600 bg-green-50';
      case 'good': return 'text-blue-600 bg-blue-50';
      case 'warning': return 'text-yellow-600 bg-yellow-50';
      case 'critical': return 'text-red-600 bg-red-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  const getTrendColor = (trend) => {
    return trend === 'up' ? 'text-green-600' : trend === 'down' ? 'text-red-600' : 'text-gray-600';
  };

  return (
    <div className="bg-white rounded-lg p-6 ocean-shadow ocean-hover">
      <div className="flex items-center justify-between mb-4">
        <div className={`p-2 rounded-lg ${getStatusColor(status)}`}>
          <Icon name={icon} size={24} />
        </div>
        <div className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(status)}`}>
          {status?.toUpperCase()}
        </div>
      </div>
      <div className="mb-2">
        <h3 className="text-sm font-medium text-gray-600 mb-1">{title}</h3>
        <div className="flex items-baseline">
          <span className="text-2xl font-bold text-gray-900">{value}</span>
          {unit && <span className="text-sm text-gray-500 ml-1">{unit}</span>}
        </div>
      </div>
      <div className="flex items-center justify-between">
        <div className="flex items-center">
          <Icon 
            name={trend === 'up' ? 'TrendingUp' : trend === 'down' ? 'TrendingDown' : 'Minus'} 
            size={16} 
            className={getTrendColor(trend)}
          />
          <span className={`text-sm font-medium ml-1 ${getTrendColor(trend)}`}>
            {trendValue}%
          </span>
          <span className="text-xs text-gray-500 ml-1">vs last month</span>
        </div>
        
        {sparklineData && (
          <div className="flex items-end space-x-1">
            {sparklineData?.map((point, index) => (
              <div
                key={index}
                className="w-1 bg-primary rounded-full"
                style={{ height: `${Math.max(point * 20, 4)}px` }}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default EcosystemHealthCard;