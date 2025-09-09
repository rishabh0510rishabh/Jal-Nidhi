import React, { useState } from 'react';
import Select from './Select';
import Input from './Input';
import Button from './Button';
import Icon from '../AppIcon';

const GlobalFilterBar = ({ className = '' }) => {
  const [timeRange, setTimeRange] = useState('7d');
  const [region, setRegion] = useState('');
  const [dataSource, setDataSource] = useState('all');
  const [isExpanded, setIsExpanded] = useState(false);

  const timeRangeOptions = [
    { value: '1h', label: 'Last Hour' },
    { value: '24h', label: 'Last 24 Hours' },
    { value: '7d', label: 'Last 7 Days' },
    { value: '30d', label: 'Last 30 Days' },
    { value: '90d', label: 'Last 90 Days' },
    { value: 'custom', label: 'Custom Range' }
  ];

  const regionOptions = [
    { value: '', label: 'All Regions' },
    { value: 'north-atlantic', label: 'North Atlantic' },
    { value: 'south-atlantic', label: 'South Atlantic' },
    { value: 'north-pacific', label: 'North Pacific' },
    { value: 'south-pacific', label: 'South Pacific' },
    { value: 'indian-ocean', label: 'Indian Ocean' },
    { value: 'arctic', label: 'Arctic Ocean' },
    { value: 'antarctic', label: 'Antarctic Ocean' }
  ];

  const dataSourceOptions = [
    { value: 'all', label: 'All Sources' },
    { value: 'satellite', label: 'Satellite Data' },
    { value: 'buoy', label: 'Buoy Sensors' },
    { value: 'research-vessel', label: 'Research Vessels' },
    { value: 'autonomous', label: 'Autonomous Vehicles' },
    { value: 'coastal-station', label: 'Coastal Stations' }
  ];

  const handleReset = () => {
    setTimeRange('7d');
    setRegion('');
    setDataSource('all');
  };

  const handleApplyFilters = () => {
    // Filter application logic would go here
    console.log('Applying filters:', { timeRange, region, dataSource });
  };

  return (
    <div className={`bg-card border-b border-border ${className}`}>
      <div className="px-6 py-4">
        {/* Primary Filters - Always Visible */}
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center space-x-2">
            <Icon name="Clock" size={16} color="var(--color-muted-foreground)" />
            <Select
              options={timeRangeOptions}
              value={timeRange}
              onChange={setTimeRange}
              placeholder="Select time range"
              className="min-w-[140px]"
            />
          </div>

          <div className="flex items-center space-x-2">
            <Icon name="Globe" size={16} color="var(--color-muted-foreground)" />
            <Select
              options={regionOptions}
              value={region}
              onChange={setRegion}
              placeholder="All regions"
              className="min-w-[140px]"
            />
          </div>

          {/* Mobile: Show expand button, Desktop: Show all filters */}
          <div className="hidden md:flex items-center space-x-2">
            <Icon name="Database" size={16} color="var(--color-muted-foreground)" />
            <Select
              options={dataSourceOptions}
              value={dataSource}
              onChange={setDataSource}
              placeholder="Data source"
              className="min-w-[140px]"
            />
          </div>

          {/* Action Buttons */}
          <div className="flex items-center space-x-2 ml-auto">
            <Button
              variant="outline"
              size="sm"
              onClick={handleReset}
              iconName="RotateCcw"
              iconPosition="left"
              iconSize={14}
            >
              Reset
            </Button>
            
            <Button
              variant="default"
              size="sm"
              onClick={handleApplyFilters}
              iconName="Filter"
              iconPosition="left"
              iconSize={14}
            >
              Apply
            </Button>

            {/* Mobile Expand Button */}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsExpanded(!isExpanded)}
              className="md:hidden"
              iconName={isExpanded ? 'ChevronUp' : 'ChevronDown'}
              iconSize={16}
            >
              <span className="sr-only">Toggle filters</span>
            </Button>
          </div>
        </div>

        {/* Expanded Filters for Mobile */}
        {isExpanded && (
          <div className="md:hidden mt-4 pt-4 border-t border-border">
            <div className="flex flex-col space-y-3">
              <div className="flex items-center space-x-2">
                <Icon name="Database" size={16} color="var(--color-muted-foreground)" />
                <Select
                  options={dataSourceOptions}
                  value={dataSource}
                  onChange={setDataSource}
                  placeholder="Data source"
                  className="flex-1"
                />
              </div>
              
              {timeRange === 'custom' && (
                <div className="grid grid-cols-2 gap-3">
                  <Input
                    type="date"
                    label="Start Date"
                    className="text-sm"
                  />
                  <Input
                    type="date"
                    label="End Date"
                    className="text-sm"
                  />
                </div>
              )}
            </div>
          </div>
        )}

        {/* Custom Date Range for Desktop */}
        {timeRange === 'custom' && (
          <div className="hidden md:flex items-center space-x-4 mt-4 pt-4 border-t border-border">
            <div className="flex items-center space-x-2">
              <Icon name="Calendar" size={16} color="var(--color-muted-foreground)" />
              <span className="text-sm text-muted-foreground">Custom Range:</span>
            </div>
            <Input
              type="date"
              placeholder="Start date"
              className="w-auto"
            />
            <span className="text-muted-foreground">to</span>
            <Input
              type="date"
              placeholder="End date"
              className="w-auto"
            />
          </div>
        )}

        {/* Active Filters Indicator */}
        <div className="flex items-center justify-between mt-3 pt-3 border-t border-border">
          <div className="flex items-center space-x-2 text-xs text-muted-foreground">
            <Icon name="Filter" size={12} />
            <span>
              Showing data for {timeRangeOptions?.find(opt => opt?.value === timeRange)?.label?.toLowerCase()}
              {region && ` in ${regionOptions?.find(opt => opt?.value === region)?.label}`}
              {dataSource !== 'all' && ` from ${dataSourceOptions?.find(opt => opt?.value === dataSource)?.label?.toLowerCase()}`}
            </span>
          </div>
          
          <div className="flex items-center space-x-1 text-xs text-success">
            <div className="w-1.5 h-1.5 bg-success rounded-full animate-pulse-ocean"></div>
            <span>Live updates active</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GlobalFilterBar;