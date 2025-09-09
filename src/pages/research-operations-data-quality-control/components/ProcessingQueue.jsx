import React from 'react';
import Icon from '../../../components/AppIcon';

const ProcessingQueue = () => {
  const queueItems = [
    {
      id: 'job-001',
      name: 'Genomic Sequence Analysis - Batch 47',
      type: 'genomic',
      status: 'processing',
      progress: 75,
      estimatedTime: '12 min',
      priority: 'high',
      startTime: '14:25',
      dataSize: '2.3 GB'
    },
    {
      id: 'job-002',
      name: 'Sensor Data Validation - Station Alpha',
      type: 'sensor',
      status: 'queued',
      progress: 0,
      estimatedTime: '8 min',
      priority: 'medium',
      startTime: '14:45',
      dataSize: '450 MB'
    },
    {
      id: 'job-003',
      name: 'Survey Upload Processing - Research Vessel Neptune',
      type: 'survey',
      status: 'error',
      progress: 45,
      estimatedTime: 'Failed',
      priority: 'high',
      startTime: '14:15',
      dataSize: '1.8 GB',
      error: 'Invalid file format detected'
    },
    {
      id: 'job-004',
      name: 'AI Model Training - Species Classification v2.1',
      type: 'ai',
      status: 'completed',
      progress: 100,
      estimatedTime: 'Completed',
      priority: 'low',
      startTime: '13:30',
      dataSize: '5.2 GB'
    },
    {
      id: 'job-005',
      name: 'Water Quality Analysis - Multi-station Sync',
      type: 'sensor',
      status: 'queued',
      progress: 0,
      estimatedTime: '15 min',
      priority: 'medium',
      startTime: '15:00',
      dataSize: '680 MB'
    }
  ];

  const getStatusIcon = (status) => {
    switch (status) {
      case 'processing':
        return 'Loader2';
      case 'queued':
        return 'Clock';
      case 'error':
        return 'AlertCircle';
      case 'completed':
        return 'CheckCircle';
      default:
        return 'Circle';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'processing':
        return 'text-blue-600 bg-blue-50';
      case 'queued':
        return 'text-amber-600 bg-amber-50';
      case 'error':
        return 'text-red-600 bg-red-50';
      case 'completed':
        return 'text-emerald-600 bg-emerald-50';
      default:
        return 'text-gray-600 bg-gray-50';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high':
        return 'bg-red-100 text-red-800';
      case 'medium':
        return 'bg-amber-100 text-amber-800';
      case 'low':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'genomic':
        return 'Dna';
      case 'sensor':
        return 'Waves';
      case 'survey':
        return 'Ship';
      case 'ai':
        return 'Brain';
      default:
        return 'Database';
    }
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6 ocean-shadow h-full">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900">Processing Queue</h3>
        <div className="flex items-center space-x-2">
          <span className="text-sm text-gray-500">5 jobs</span>
          <Icon name="RefreshCw" size={16} className="text-gray-400 cursor-pointer hover:text-gray-600" />
        </div>
      </div>
      <div className="space-y-4 max-h-96 overflow-y-auto">
        {queueItems?.map((item) => (
          <div key={item?.id} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-start space-x-3">
                <div className="flex items-center space-x-2">
                  <Icon name={getTypeIcon(item?.type)} size={16} className="text-gray-500" />
                  <div className={`p-1 rounded-full ${getStatusColor(item?.status)}`}>
                    <Icon 
                      name={getStatusIcon(item?.status)} 
                      size={12} 
                      className={item?.status === 'processing' ? 'animate-spin' : ''}
                    />
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-medium text-gray-900 truncate">{item?.name}</h4>
                  <div className="flex items-center space-x-4 mt-1">
                    <span className="text-xs text-gray-500">Started: {item?.startTime}</span>
                    <span className="text-xs text-gray-500">{item?.dataSize}</span>
                  </div>
                </div>
              </div>
              <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(item?.priority)}`}>
                {item?.priority}
              </span>
            </div>

            {item?.status === 'error' && (
              <div className="mb-3 p-2 bg-red-50 border border-red-200 rounded text-xs text-red-700">
                <Icon name="AlertTriangle" size={12} className="inline mr-1" />
                {item?.error}
              </div>
            )}

            <div className="flex items-center justify-between">
              <div className="flex-1 mr-4">
                <div className="flex items-center justify-between text-xs text-gray-500 mb-1">
                  <span>Progress</span>
                  <span>{item?.progress}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full transition-all duration-300 ${
                      item?.status === 'error' ? 'bg-red-500' :
                      item?.status === 'completed' ? 'bg-emerald-500' :
                      item?.status === 'processing' ? 'bg-blue-500' : 'bg-gray-400'
                    }`}
                    style={{ width: `${item?.progress}%` }}
                  />
                </div>
              </div>
              <div className="text-xs text-gray-500 font-medium">
                {item?.estimatedTime}
              </div>
            </div>

            {item?.status === 'error' && (
              <div className="flex items-center space-x-2 mt-3">
                <button className="text-xs text-blue-600 hover:text-blue-800 font-medium">
                  Retry
                </button>
                <button className="text-xs text-gray-600 hover:text-gray-800 font-medium">
                  View Logs
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProcessingQueue;