import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const GlobalHeader = () => {
  const [selectedDataSource, setSelectedDataSource] = useState('all');
  const [selectedBatch, setSelectedBatch] = useState('current');
  const [selectedModel, setSelectedModel] = useState('latest');

  const dataSourceOptions = [
    { value: 'all', label: 'All Data Sources' },
    { value: 'sensors', label: 'Sensor Networks' },
    { value: 'genomic', label: 'Genomic Sequencing' },
    { value: 'surveys', label: 'Survey Uploads' },
    { value: 'satellite', label: 'Satellite Data' }
  ];

  const batchOptions = [
    { value: 'current', label: 'Current Batch' },
    { value: 'batch-47', label: 'Batch 47 (Active)' },
    { value: 'batch-46', label: 'Batch 46 (Completed)' },
    { value: 'batch-45', label: 'Batch 45 (Completed)' }
  ];

  const modelOptions = [
    { value: 'latest', label: 'Latest Models' },
    { value: 'species-v2.1', label: 'Species Classification v2.1' },
    { value: 'ecosystem-v1.8', label: 'Ecosystem Health v1.8' },
    { value: 'population-v3.2', label: 'Population Dynamics v3.2' }
  ];

  const handleRefresh = () => {
    // Simulate refresh action
    console.log('Refreshing data...');
  };

  return (
    <div className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-6">
          <h1 className="text-2xl font-bold text-gray-900">Research Operations & Data Quality Control</h1>
          <div className="flex items-center space-x-2 text-sm text-gray-500">
            <Icon name="Clock" size={16} />
            <span>Last updated: 2025-09-08 18:33:38</span>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-3">
            <Select
              options={dataSourceOptions}
              value={selectedDataSource}
              onChange={setSelectedDataSource}
              placeholder="Select data source"
              className="w-48"
            />
            
            <Select
              options={batchOptions}
              value={selectedBatch}
              onChange={setSelectedBatch}
              placeholder="Select batch"
              className="w-48"
            />
            
            <Select
              options={modelOptions}
              value={selectedModel}
              onChange={setSelectedModel}
              placeholder="Select model"
              className="w-48"
            />
          </div>

          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              iconName="RefreshCw"
              iconPosition="left"
              onClick={handleRefresh}
            >
              Refresh
            </Button>
            
            <Button
              variant="outline"
              size="sm"
              iconName="Settings"
              iconPosition="left"
            >
              Settings
            </Button>
          </div>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <div className="flex items-center space-x-6">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-emerald-500 rounded-full animate-pulse"></div>
            <span className="text-sm text-gray-600">System Status: Operational</span>
          </div>
          <div className="flex items-center space-x-2">
            <Icon name="Wifi" size={16} className="text-emerald-500" />
            <span className="text-sm text-gray-600">WebSocket: Connected</span>
          </div>
          <div className="flex items-center space-x-2">
            <Icon name="Database" size={16} className="text-blue-500" />
            <span className="text-sm text-gray-600">Active Connections: 24</span>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <div className="text-sm text-gray-500">
            Processing Queue: <span className="font-medium text-gray-900">5 jobs</span>
          </div>
          <div className="text-sm text-gray-500">
            Data Quality Score: <span className="font-medium text-emerald-600">94.2%</span>
          </div>
          <div className="text-sm text-gray-500">
            System Uptime: <span className="font-medium text-gray-900">99.8%</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GlobalHeader;