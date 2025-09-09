import React, { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import Icon from '../../../components/AppIcon';

const ModelDriftDetection = () => {
  const [selectedMetric, setSelectedMetric] = useState('accuracy');
  const [alertThreshold, setAlertThreshold] = useState(5);

  const driftData = [
    {
      date: '2024-12-01',
      accuracy: 94.7,
      precision: 92.3,
      recall: 96.1,
      f1Score: 94.2,
      dataQuality: 98.5,
      drift: 0.2
    },
    {
      date: '2024-12-08',
      accuracy: 94.5,
      precision: 92.1,
      recall: 95.9,
      f1Score: 94.0,
      dataQuality: 98.2,
      drift: 0.4
    },
    {
      date: '2024-12-15',
      accuracy: 93.8,
      precision: 91.5,
      recall: 95.2,
      f1Score: 93.3,
      dataQuality: 97.8,
      drift: 1.2
    },
    {
      date: '2024-12-22',
      accuracy: 92.1,
      precision: 89.8,
      recall: 93.5,
      f1Score: 91.6,
      dataQuality: 96.9,
      drift: 2.8
    },
    {
      date: '2024-12-29',
      accuracy: 89.7,
      precision: 87.2,
      recall: 91.8,
      f1Score: 89.4,
      dataQuality: 95.1,
      drift: 4.9
    },
    {
      date: '2025-01-05',
      accuracy: 86.3,
      precision: 84.1,
      recall: 88.9,
      f1Score: 86.4,
      dataQuality: 93.2,
      drift: 7.8
    },
    {
      date: '2025-01-08',
      accuracy: 94.7,
      precision: 92.3,
      recall: 96.1,
      f1Score: 94.2,
      dataQuality: 98.5,
      drift: 0.3
    }
  ];

  const metrics = [
    { value: 'accuracy', label: 'Accuracy', color: '#0D7377' },
    { value: 'precision', label: 'Precision', color: '#14FFEC' },
    { value: 'recall', label: 'Recall', color: '#059669' },
    { value: 'f1Score', label: 'F1-Score', color: '#D97706' },
    { value: 'dataQuality', label: 'Data Quality', color: '#8B5CF6' }
  ];

  const alerts = [
    {
      id: 1,
      type: 'warning',
      message: 'Model accuracy dropped by 8.4% over the past week',
      timestamp: '2025-01-05 14:30:00',
      severity: 'high',
      resolved: false
    },
    {
      id: 2,
      type: 'info',
      message: 'Data quality score below 95% threshold',
      timestamp: '2025-01-05 12:15:00',
      severity: 'medium',
      resolved: false
    },
    {
      id: 3,
      type: 'success',
      message: 'Model performance restored after retraining',
      timestamp: '2025-01-08 09:45:00',
      severity: 'low',
      resolved: true
    }
  ];

  const getAlertIcon = (type) => {
    switch (type) {
      case 'warning': return 'AlertTriangle';
      case 'info': return 'Info';
      case 'success': return 'CheckCircle';
      default: return 'Bell';
    }
  };

  const getAlertColor = (type) => {
    switch (type) {
      case 'warning': return 'text-orange-600 bg-orange-50';
      case 'info': return 'text-blue-600 bg-blue-50';
      case 'success': return 'text-green-600 bg-green-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'high': return 'bg-red-100 text-red-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const selectedMetricData = metrics?.find(m => m?.value === selectedMetric);
  const baselineValue = driftData?.[0]?.[selectedMetric];
  const currentValue = driftData?.[driftData?.length - 1]?.[selectedMetric];
  const driftPercentage = ((currentValue - baselineValue) / baselineValue * 100)?.toFixed(1);

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      const data = payload?.[0]?.payload;
      return (
        <div className="bg-white p-4 border border-gray-200 rounded-lg shadow-lg">
          <p className="text-sm font-medium text-gray-900 mb-2">
            {new Date(label)?.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
          </p>
          <p className="text-sm" style={{ color: payload?.[0]?.color }}>
            {selectedMetricData?.label}: <span className="font-bold">{payload?.[0]?.value}%</span>
          </p>
          <p className="text-sm text-gray-600">
            Drift Score: <span className="font-medium">{data?.drift}%</span>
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
            <Icon name="Activity" size={20} className="mr-2" />
            Model Drift Detection
          </h3>
          <div className="flex items-center space-x-4">
            <select
              value={selectedMetric}
              onChange={(e) => setSelectedMetric(e?.target?.value)}
              className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            >
              {metrics?.map((metric) => (
                <option key={metric?.value} value={metric?.value}>{metric?.label}</option>
              ))}
            </select>
            <div className="flex items-center space-x-2">
              <label className="text-sm text-gray-600">Alert Threshold:</label>
              <input
                type="number"
                value={alertThreshold}
                onChange={(e) => setAlertThreshold(Number(e?.target?.value))}
                className="w-16 px-2 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                min="1"
                max="20"
              />
              <span className="text-sm text-gray-600">%</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-gray-900">{currentValue}%</div>
            <div className="text-sm text-gray-600">Current {selectedMetricData?.label}</div>
          </div>
          <div className="text-center">
            <div className={`text-2xl font-bold ${driftPercentage >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              {driftPercentage > 0 ? '+' : ''}{driftPercentage}%
            </div>
            <div className="text-sm text-gray-600">Drift from Baseline</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-gray-900">{driftData?.[driftData?.length - 1]?.drift}%</div>
            <div className="text-sm text-gray-600">Drift Score</div>
          </div>
        </div>
      </div>
      <div className="p-6">
        <div className="h-64 mb-6">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={driftData}>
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
              <ReferenceLine 
                y={baselineValue - alertThreshold} 
                stroke="#ef4444" 
                strokeDasharray="5 5"
                label={{ value: "Alert Threshold", position: "topRight" }}
              />
              <Line
                type="monotone"
                dataKey={selectedMetric}
                stroke={selectedMetricData?.color}
                strokeWidth={3}
                dot={{ fill: selectedMetricData?.color, strokeWidth: 2, r: 5 }}
                activeDot={{ r: 7 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div>
          <h4 className="text-md font-semibold text-gray-900 mb-4 flex items-center">
            <Icon name="Bell" size={16} className="mr-2" />
            Recent Alerts
          </h4>
          <div className="space-y-3">
            {alerts?.map((alert) => (
              <div key={alert?.id} className={`p-4 rounded-lg border ${getAlertColor(alert?.type)} ${alert?.resolved ? 'opacity-60' : ''}`}>
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-3">
                    <Icon name={getAlertIcon(alert?.type)} size={20} />
                    <div className="flex-1">
                      <p className="text-sm font-medium">{alert?.message}</p>
                      <p className="text-xs mt-1 opacity-75">
                        {new Date(alert.timestamp)?.toLocaleString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getSeverityColor(alert?.severity)}`}>
                      {alert?.severity}
                    </span>
                    {alert?.resolved && (
                      <Icon name="Check" size={16} className="text-green-600" />
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ModelDriftDetection;