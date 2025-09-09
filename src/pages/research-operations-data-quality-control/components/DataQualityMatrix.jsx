import React from 'react';
import Icon from '../../../components/AppIcon';

const DataQualityMatrix = () => {
  const qualityMetrics = [
    {
      dataset: 'Sensor Network Data',
      completeness: 98.5,
      accuracy: 96.2,
      consistency: 94.8,
      timeliness: 99.1,
      validity: 97.3,
      issues: 12,
      lastUpdated: '2 min ago',
      status: 'good'
    },
    {
      dataset: 'Genomic Sequences',
      completeness: 89.3,
      accuracy: 92.7,
      consistency: 88.1,
      timeliness: 85.4,
      validity: 91.8,
      issues: 45,
      lastUpdated: '15 min ago',
      status: 'warning'
    },
    {
      dataset: 'Survey Data',
      completeness: 76.2,
      accuracy: 82.5,
      consistency: 79.3,
      timeliness: 71.8,
      validity: 84.6,
      issues: 78,
      lastUpdated: '1 hour ago',
      status: 'critical'
    },
    {
      dataset: 'Water Quality Measurements',
      completeness: 95.7,
      accuracy: 98.1,
      consistency: 96.4,
      timeliness: 97.8,
      validity: 99.2,
      issues: 8,
      lastUpdated: '5 min ago',
      status: 'good'
    },
    {
      dataset: 'Species Occurrence Records',
      completeness: 91.4,
      accuracy: 89.6,
      consistency: 87.2,
      timeliness: 93.5,
      validity: 90.8,
      issues: 32,
      lastUpdated: '30 min ago',
      status: 'warning'
    }
  ];

  const getScoreColor = (score) => {
    if (score >= 95) return 'text-emerald-600 bg-emerald-50';
    if (score >= 85) return 'text-amber-600 bg-amber-50';
    return 'text-red-600 bg-red-50';
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'good':
        return { icon: 'CheckCircle', color: 'text-emerald-600' };
      case 'warning':
        return { icon: 'AlertTriangle', color: 'text-amber-600' };
      case 'critical':
        return { icon: 'XCircle', color: 'text-red-600' };
      default:
        return { icon: 'Circle', color: 'text-gray-600' };
    }
  };

  const ScoreCell = ({ score }) => (
    <div className={`px-3 py-2 rounded-lg text-center font-medium ${getScoreColor(score)}`}>
      {score?.toFixed(1)}%
    </div>
  );

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6 ocean-shadow">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900">Data Quality Matrix</h3>
        <div className="flex items-center space-x-4">
          <button className="text-sm text-blue-600 hover:text-blue-800 font-medium">
            Export Report
          </button>
          <Icon name="Download" size={16} className="text-gray-400 cursor-pointer hover:text-gray-600" />
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-3 px-4 font-medium text-gray-700">Dataset</th>
              <th className="text-center py-3 px-4 font-medium text-gray-700">Status</th>
              <th className="text-center py-3 px-4 font-medium text-gray-700">Completeness</th>
              <th className="text-center py-3 px-4 font-medium text-gray-700">Accuracy</th>
              <th className="text-center py-3 px-4 font-medium text-gray-700">Consistency</th>
              <th className="text-center py-3 px-4 font-medium text-gray-700">Timeliness</th>
              <th className="text-center py-3 px-4 font-medium text-gray-700">Validity</th>
              <th className="text-center py-3 px-4 font-medium text-gray-700">Issues</th>
              <th className="text-center py-3 px-4 font-medium text-gray-700">Last Updated</th>
              <th className="text-center py-3 px-4 font-medium text-gray-700">Actions</th>
            </tr>
          </thead>
          <tbody>
            {qualityMetrics?.map((metric, index) => {
              const statusInfo = getStatusIcon(metric?.status);
              return (
                <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-4 px-4">
                    <div className="font-medium text-gray-900">{metric?.dataset}</div>
                  </td>
                  <td className="py-4 px-4 text-center">
                    <Icon name={statusInfo?.icon} size={20} className={statusInfo?.color} />
                  </td>
                  <td className="py-4 px-4 text-center">
                    <ScoreCell score={metric?.completeness} />
                  </td>
                  <td className="py-4 px-4 text-center">
                    <ScoreCell score={metric?.accuracy} />
                  </td>
                  <td className="py-4 px-4 text-center">
                    <ScoreCell score={metric?.consistency} />
                  </td>
                  <td className="py-4 px-4 text-center">
                    <ScoreCell score={metric?.timeliness} />
                  </td>
                  <td className="py-4 px-4 text-center">
                    <ScoreCell score={metric?.validity} />
                  </td>
                  <td className="py-4 px-4 text-center">
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                      metric?.issues > 50 ? 'bg-red-100 text-red-800' :
                      metric?.issues > 20 ? 'bg-amber-100 text-amber-800': 'bg-green-100 text-green-800'
                    }`}>
                      {metric?.issues}
                    </span>
                  </td>
                  <td className="py-4 px-4 text-center text-sm text-gray-500">
                    {metric?.lastUpdated}
                  </td>
                  <td className="py-4 px-4 text-center">
                    <div className="flex items-center justify-center space-x-2">
                      <button className="text-blue-600 hover:text-blue-800">
                        <Icon name="Eye" size={16} />
                      </button>
                      <button className="text-gray-600 hover:text-gray-800">
                        <Icon name="Settings" size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <div className="mt-6 flex items-center justify-between">
        <div className="flex items-center space-x-6">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-emerald-500 rounded-full"></div>
            <span className="text-sm text-gray-600">Good (&gt;95%)</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-amber-500 rounded-full"></div>
            <span className="text-sm text-gray-600">Warning (85-95%)</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-red-500 rounded-full"></div>
            <span className="text-sm text-gray-600">Critical (&lt;85%)</span>
          </div>
        </div>
        <div className="text-sm text-gray-500">
          Last quality assessment: 2025-09-08 18:30:00
        </div>
      </div>
    </div>
  );
};

export default DataQualityMatrix;