import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const RealTimeAlerts = ({ autoRefresh }) => {
  const [alerts, setAlerts] = useState([]);
  const [filter, setFilter] = useState('all');

  const mockAlerts = [
    {
      id: 1,
      type: 'critical',
      title: 'High Pollution Levels Detected',
      location: 'Kanpur Industrial Area',
      timestamp: new Date(Date.now() - 300000),
      description: 'Ammonia levels exceeded safe threshold by 15%',
      icon: 'AlertTriangle'
    },
    {
      id: 2,
      type: 'warning',
      title: 'Unusual Fish Migration',
      location: 'Farakka Barrage',
      timestamp: new Date(Date.now() - 900000),
      description: 'Hilsa fish schools detected 2 weeks early',
      icon: 'Navigation'
    },
    {
      id: 3,
      type: 'info',
      title: 'Gharial Nesting Site Sighting',
      location: 'Chambal River Sanctuary',
      timestamp: new Date(Date.now() - 1800000),
      description: 'New nesting site confirmed via drone survey',
      icon: 'Eye'
    },
    {
      id: 4,
      type: 'warning',
      title: 'Data Quality Issue',
      location: 'Sensor Network Varanasi-3',
      timestamp: new Date(Date.now() - 2700000),
      description: 'pH sensor calibration drift detected',
      icon: 'AlertCircle'
    },
    {
      id: 5,
      type: 'success',
      title: 'Recovery Milestone',
      location: 'Namami Gange Project - Patna',
      timestamp: new Date(Date.now() - 3600000),
      description: 'Dissolved oxygen levels increased by 10% this quarter',
      icon: 'TrendingUp'
    }
  ];

  useEffect(() => {
    setAlerts(mockAlerts);
  }, []);

  useEffect(() => {
    if (autoRefresh) {
      const interval = setInterval(() => {
        // Simulate new alerts
        const newAlert = {
          id: Date.now(),
          type: ['info', 'warning', 'critical']?.[Math.floor(Math.random() * 3)],
          title: 'New Environmental Alert',
          location: 'Real-time Monitoring',
          timestamp: new Date(),
          description: 'Automated system detection',
          icon: 'Bell'
        };
        setAlerts(prev => [newAlert, ...prev?.slice(0, 9)]);
      }, 30000);

      return () => clearInterval(interval);
    }
  }, [autoRefresh]);

  const getSeverityConfig = (type) => {
    switch (type) {
      case 'critical':
        return {
          bgColor: 'bg-red-50',
          borderColor: 'border-l-red-500',
          textColor: 'text-red-700',
          iconColor: 'text-red-600'
        };
      case 'warning':
        return {
          bgColor: 'bg-yellow-50',
          borderColor: 'border-l-yellow-500',
          textColor: 'text-yellow-700',
          iconColor: 'text-yellow-600'
        };
      case 'success':
        return {
          bgColor: 'bg-green-50',
          borderColor: 'border-l-green-500',
          textColor: 'text-green-700',
          iconColor: 'text-green-600'
        };
      default:
        return {
          bgColor: 'bg-blue-50',
          borderColor: 'border-l-blue-500',
          textColor: 'text-blue-700',
          iconColor: 'text-blue-600'
        };
    }
  };

  const filteredAlerts = filter === 'all' ? alerts : alerts?.filter(alert => alert?.type === filter);

  const formatTimeAgo = (timestamp) => {
    const diff = Date.now() - timestamp?.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(minutes / 60);
    
    if (hours > 0) return `${hours}h ago`;
    if (minutes > 0) return `${minutes}m ago`;
    return 'Just now';
  };

  return (
    <div className="bg-white rounded-lg shadow-md h-full flex flex-col">
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900">Real-time Alerts</h2>
          <div className="flex items-center space-x-2">
            <div className={`w-2 h-2 rounded-full ${autoRefresh ? 'bg-green-500' : 'bg-gray-400'}`} />
            <span className="text-xs text-gray-500">
              {autoRefresh ? 'Live' : 'Paused'}
            </span>
          </div>
        </div>

        <div className="flex space-x-2">
          {['all', 'critical', 'warning', 'info', 'success']?.map((filterType) => (
            <button
              key={filterType}
              onClick={() => setFilter(filterType)}
              className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                filter === filterType
                  ? 'bg-primary text-white' :'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {filterType?.charAt(0)?.toUpperCase() + filterType?.slice(1)}
            </button>
          ))}
        </div>
      </div>
      <div className="flex-1 overflow-y-auto p-6">
        <div className="space-y-4">
          {filteredAlerts?.length === 0 ? (
            <div className="text-center py-8">
              <Icon name="Bell" size={48} className="text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">No alerts for selected filter</p>
            </div>
          ) : (
            filteredAlerts?.map((alert) => {
              const config = getSeverityConfig(alert?.type);
              return (
                <div
                  key={alert?.id}
                  className={`${config?.bgColor} ${config?.borderColor} border-l-4 p-4 rounded-r-lg hover:shadow-sm cursor-pointer transition-shadow`}
                >
                  <div className="flex items-start">
                    <Icon
                      name={alert?.icon}
                      size={20}
                      className={`${config?.iconColor} mt-0.5 mr-3 flex-shrink-0`}
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <h4 className={`text-sm font-medium ${config?.textColor}`}>
                          {alert?.title}
                        </h4>
                        <span className="text-xs text-gray-500 flex-shrink-0 ml-2">
                          {formatTimeAgo(alert?.timestamp)}
                        </span>
                      </div>
                      <p className="text-xs text-gray-600 mb-2">{alert?.location}</p>
                      <p className="text-sm text-gray-700">{alert?.description}</p>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
      <div className="p-4 border-t border-gray-200">
        <button className="w-full text-sm text-primary hover:text-primary-dark font-medium transition-colors">
          View All Alerts History
        </button>
      </div>
    </div>
  );
};

export default RealTimeAlerts;