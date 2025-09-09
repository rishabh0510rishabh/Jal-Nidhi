import React from 'react';
import Icon from '../../../components/AppIcon';

const OperationalKPICard = ({ title, value, unit, change, changeType, icon, status, threshold }) => {
  const getStatusColor = () => {
    switch (status) {
      case 'critical':
        return 'text-red-600 bg-red-50 border-red-200';
      case 'warning':
        return 'text-amber-600 bg-amber-50 border-amber-200';
      case 'good':
        return 'text-emerald-600 bg-emerald-50 border-emerald-200';
      default:
        return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  const getChangeColor = () => {
    if (changeType === 'positive') return 'text-emerald-600';
    if (changeType === 'negative') return 'text-red-600';
    return 'text-gray-600';
  };

  return (
    <div className={`bg-white rounded-lg border-2 p-6 ocean-shadow ocean-hover ${getStatusColor()}`}>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-white rounded-lg">
            <Icon name={icon} size={24} color="var(--color-primary)" />
          </div>
          <h3 className="text-sm font-medium text-gray-700">{title}</h3>
        </div>
        {threshold && (
          <div className="text-xs text-gray-500">
            Threshold: {threshold}
          </div>
        )}
      </div>
      <div className="space-y-2">
        <div className="flex items-baseline space-x-2">
          <span className="text-2xl font-bold text-gray-900">{value}</span>
          {unit && <span className="text-sm text-gray-500">{unit}</span>}
        </div>
        
        {change && (
          <div className="flex items-center space-x-1">
            <Icon 
              name={changeType === 'positive' ? 'TrendingUp' : changeType === 'negative' ? 'TrendingDown' : 'Minus'} 
              size={16} 
              color={getChangeColor()?.replace('text-', '')}
            />
            <span className={`text-sm font-medium ${getChangeColor()}`}>
              {change}
            </span>
            <span className="text-xs text-gray-500">vs last hour</span>
          </div>
        )}
      </div>
      <div className="mt-4 w-full bg-gray-200 rounded-full h-2">
        <div 
          className={`h-2 rounded-full transition-all duration-300 ${
            status === 'critical' ? 'bg-red-500' :
            status === 'warning' ? 'bg-amber-500' :
            status === 'good' ? 'bg-emerald-500' : 'bg-gray-400'
          }`}
          style={{ width: `${Math.min(100, (parseFloat(value) / parseFloat(threshold || 100)) * 100)}%` }}
        />
      </div>
    </div>
  );
};

export default OperationalKPICard;