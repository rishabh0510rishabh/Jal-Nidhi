import React from 'react';
import Icon from '../../../components/AppIcon';

const GlobalControls = ({ 
  selectedRegion, 
  onRegionChange, 
  timeRange, 
  onTimeRangeChange, 
  speciesFilter, 
  onSpeciesFilterChange, 
  autoRefresh, 
  onAutoRefreshToggle 
}) => {
  const regions = [
    { value: 'ganga', label: 'Ganga Basin' },
    { value: 'yamuna', label: 'Yamuna Sub-basin' },
    { value: 'brahmaputra', label: 'Brahmaputra Basin' },
    { value: 'godavari', label: 'Godavari Basin' },
    { value: 'krishna', label: 'Krishna Basin' },
    { value: 'narmada', label: 'Narmada Basin' }
  ];

  const timeRanges = [
    { value: '24h', label: 'Last 24 Hours' },
    { value: '7d', label: 'Last 7 Days' },
    { value: '30d', label: 'Last 30 Days' },
    { value: '90d', label: 'Last 3 Months' },
    { value: '1y', label: 'Last Year' },
    { value: '5y', label: 'Last 5 Years' }
  ];

  const speciesFilters = [
    { value: 'all', label: 'All Species' },
    { value: 'fish', label: 'Fish Species' },
    { value: 'mammals', label: 'River Mammals' },
    { value: 'reptiles', label: 'Reptiles' },
    { value: 'endangered', label: 'Endangered Species' },
    { value: 'migratory', label: 'Migratory Species' }
  ];

  return (
    <div className="bg-white border-b border-gray-200 px-4 sm:px-6 py-4">
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="w-full md:w-auto flex flex-col sm:flex-row items-center gap-4">
          {/* Region Selector */}
          <div className="w-full sm:w-auto flex items-center space-x-2">
            <Icon name="Globe" size={20} className="text-gray-500" />
            <select
              value={selectedRegion}
              onChange={(e) => onRegionChange(e.target.value)}
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            >
              {regions.map((region) => (
                <option key={region.value} value={region.value}>
                  {region.label}
                </option>
              ))}
            </select>
          </div>

          {/* Time Range Picker */}
          <div className="w-full sm:w-auto flex items-center space-x-2">
            <Icon name="Calendar" size={20} className="text-gray-500" />
            <select
              value={timeRange}
              onChange={(e) => onTimeRangeChange(e.target.value)}
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            >
              {timeRanges.map((range) => (
                <option key={range.value} value={range.value}>
                  {range.label}
                </option>
              ))}
            </select>
          </div>

          {/* Species Filter */}
          <div className="w-full sm:w-auto flex items-center space-x-2">
            <Icon name="Fish" size={20} className="text-gray-500" />
            <select
              value={speciesFilter}
              onChange={(e) => onSpeciesFilterChange(e.target.value)}
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            >
              {speciesFilters.map((filter) => (
                <option key={filter.value} value={filter.value}>
                  {filter.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="w-full md:w-auto flex items-center justify-between md:justify-start space-x-4">
          {/* Auto Refresh Toggle */}
          <div className="flex items-center space-x-2">
            <span className="text-sm text-gray-600 hidden sm:inline">Auto-refresh:</span>
            <button
              onClick={onAutoRefreshToggle}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                autoRefresh ? 'bg-primary' : 'bg-gray-200'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  autoRefresh ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>

          {/* Export Button */}
          <button className="flex items-center space-x-2 px-3 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 transition-colors">
            <Icon name="Download" size={16} />
            <span>Export</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default GlobalControls;