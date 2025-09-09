import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const FilterControls = ({ onFiltersChange }) => {
  const [filters, setFilters] = useState({
    dateRange: 'last-year',
    customStartDate: '',
    customEndDate: '',
    confidenceLevel: 85,
    comparisonMode: false,
    morphometricRanges: {
      lengthMin: '',
      lengthMax: '',
      weightMin: '',
      weightMax: '',
      ageMin: '',
      ageMax: ''
    },
    geneticMarkers: [],
    habitatPreferences: [],
    threatStatus: 'all'
  });

  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);

  const dateRangeOptions = [
    { value: 'last-month', label: 'Last Month' },
    { value: 'last-quarter', label: 'Last Quarter' },
    { value: 'last-year', label: 'Last Year' },
    { value: 'last-2-years', label: 'Last 2 Years' },
    { value: 'all-time', label: 'All Time' },
    { value: 'custom', label: 'Custom Range' }
  ];

  const seasonalPresets = [
    { value: 'spring', label: 'Spring (Mar-May)', icon: 'Flower' },
    { value: 'summer', label: 'Summer (Jun-Aug)', icon: 'Sun' },
    { value: 'autumn', label: 'Autumn (Sep-Nov)', icon: 'Leaf' },
    { value: 'winter', label: 'Winter (Dec-Feb)', icon: 'Snowflake' }
  ];

  const geneticMarkerOptions = [
    { value: 'microsatellites', label: 'Microsatellites' },
    { value: 'snp', label: 'SNP Markers' },
    { value: 'mitochondrial', label: 'Mitochondrial DNA' },
    { value: 'nuclear', label: 'Nuclear DNA' },
    { value: 'eDNA', label: 'Environmental DNA' }
  ];

  const habitatOptions = [
    { value: 'coral-reef', label: 'Coral Reef' },
    { value: 'deep-sea', label: 'Deep Sea' },
    { value: 'coastal', label: 'Coastal Waters' },
    { value: 'pelagic', label: 'Pelagic Zone' },
    { value: 'benthic', label: 'Benthic Zone' },
    { value: 'estuarine', label: 'Estuarine' }
  ];

  const threatStatusOptions = [
    { value: 'all', label: 'All Species' },
    { value: 'endangered', label: 'Endangered' },
    { value: 'vulnerable', label: 'Vulnerable' },
    { value: 'near-threatened', label: 'Near Threatened' },
    { value: 'stable', label: 'Stable' },
    { value: 'data-deficient', label: 'Data Deficient' }
  ];

  const handleFilterChange = (key, value) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFiltersChange?.(newFilters);
  };

  const handleMorphometricChange = (key, value) => {
    const newMorphometric = { ...filters?.morphometricRanges, [key]: value };
    const newFilters = { ...filters, morphometricRanges: newMorphometric };
    setFilters(newFilters);
    onFiltersChange?.(newFilters);
  };

  const handleArrayFilterChange = (key, value, checked) => {
    const currentArray = filters?.[key];
    const newArray = checked 
      ? [...currentArray, value]
      : currentArray?.filter(item => item !== value);
    
    const newFilters = { ...filters, [key]: newArray };
    setFilters(newFilters);
    onFiltersChange?.(newFilters);
  };

  const resetFilters = () => {
    const defaultFilters = {
      dateRange: 'last-year',
      customStartDate: '',
      customEndDate: '',
      confidenceLevel: 85,
      comparisonMode: false,
      morphometricRanges: {
        lengthMin: '',
        lengthMax: '',
        weightMin: '',
        weightMax: '',
        ageMin: '',
        ageMax: ''
      },
      geneticMarkers: [],
      habitatPreferences: [],
      threatStatus: 'all'
    };
    setFilters(defaultFilters);
    onFiltersChange?.(defaultFilters);
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 ocean-shadow p-6 mb-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <Icon name="Filter" size={20} className="text-primary" />
          <h3 className="text-lg font-semibold text-gray-900">Analysis Filters</h3>
        </div>
        
        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowAdvancedFilters(!showAdvancedFilters)}
            className="flex items-center gap-2 px-3 py-1.5 text-sm text-gray-600 hover:text-gray-900 border border-gray-200 rounded-lg hover:bg-gray-50 ocean-transition"
          >
            <Icon name={showAdvancedFilters ? 'ChevronUp' : 'ChevronDown'} size={16} />
            Advanced Filters
          </button>
          
          <button
            onClick={resetFilters}
            className="flex items-center gap-2 px-3 py-1.5 text-sm text-gray-600 hover:text-gray-900 border border-gray-200 rounded-lg hover:bg-gray-50 ocean-transition"
          >
            <Icon name="RotateCcw" size={16} />
            Reset
          </button>
        </div>
      </div>
      {/* Basic Filters */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        {/* Date Range */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Observation Period
          </label>
          <select
            value={filters?.dateRange}
            onChange={(e) => handleFilterChange('dateRange', e?.target?.value)}
            className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
          >
            {dateRangeOptions?.map(option => (
              <option key={option?.value} value={option?.value}>{option?.label}</option>
            ))}
          </select>
        </div>

        {/* Custom Date Range */}
        {filters?.dateRange === 'custom' && (
          <>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Start Date
              </label>
              <input
                type="date"
                value={filters?.customStartDate}
                onChange={(e) => handleFilterChange('customStartDate', e?.target?.value)}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                End Date
              </label>
              <input
                type="date"
                value={filters?.customEndDate}
                onChange={(e) => handleFilterChange('customEndDate', e?.target?.value)}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
              />
            </div>
          </>
        )}

        {/* Confidence Level */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            AI Confidence Level: {filters?.confidenceLevel}%
          </label>
          <input
            type="range"
            min="50"
            max="100"
            value={filters?.confidenceLevel}
            onChange={(e) => handleFilterChange('confidenceLevel', parseInt(e?.target?.value))}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
          />
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>50%</span>
            <span>100%</span>
          </div>
        </div>

        {/* Threat Status */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Conservation Status
          </label>
          <select
            value={filters?.threatStatus}
            onChange={(e) => handleFilterChange('threatStatus', e?.target?.value)}
            className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
          >
            {threatStatusOptions?.map(option => (
              <option key={option?.value} value={option?.value}>{option?.label}</option>
            ))}
          </select>
        </div>
      </div>
      {/* Seasonal Presets */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-3">
          Seasonal Analysis Presets
        </label>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {seasonalPresets?.map(preset => (
            <button
              key={preset?.value}
              onClick={() => handleFilterChange('seasonalPreset', preset?.value)}
              className="flex items-center gap-2 px-3 py-2 text-sm border border-gray-200 rounded-lg hover:bg-gray-50 ocean-transition"
            >
              <Icon name={preset?.icon} size={16} className="text-gray-600" />
              <span>{preset?.label}</span>
            </button>
          ))}
        </div>
      </div>
      {/* Comparison Mode Toggle */}
      <div className="mb-6">
        <label className="flex items-center gap-3">
          <input
            type="checkbox"
            checked={filters?.comparisonMode}
            onChange={(e) => handleFilterChange('comparisonMode', e?.target?.checked)}
            className="rounded border-gray-300 text-primary focus:ring-primary"
          />
          <span className="text-sm font-medium text-gray-700">
            Enable Comparison Mode
          </span>
          <span className="text-xs text-gray-500">
            (Side-by-side species analysis)
          </span>
        </label>
      </div>
      {/* Advanced Filters */}
      {showAdvancedFilters && (
        <div className="border-t border-gray-200 pt-6 space-y-6">
          {/* Morphometric Ranges */}
          <div>
            <h4 className="text-sm font-medium text-gray-900 mb-3">Morphometric Filters</h4>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              <div>
                <label className="block text-xs text-gray-600 mb-1">Min Length (cm)</label>
                <input
                  type="number"
                  placeholder="0"
                  value={filters?.morphometricRanges?.lengthMin}
                  onChange={(e) => handleMorphometricChange('lengthMin', e?.target?.value)}
                  className="w-full px-2 py-1.5 border border-gray-200 rounded text-sm focus:outline-none focus:ring-1 focus:ring-primary/20 focus:border-primary"
                />
              </div>
              <div>
                <label className="block text-xs text-gray-600 mb-1">Max Length (cm)</label>
                <input
                  type="number"
                  placeholder="∞"
                  value={filters?.morphometricRanges?.lengthMax}
                  onChange={(e) => handleMorphometricChange('lengthMax', e?.target?.value)}
                  className="w-full px-2 py-1.5 border border-gray-200 rounded text-sm focus:outline-none focus:ring-1 focus:ring-primary/20 focus:border-primary"
                />
              </div>
              <div>
                <label className="block text-xs text-gray-600 mb-1">Min Weight (kg)</label>
                <input
                  type="number"
                  step="0.1"
                  placeholder="0"
                  value={filters?.morphometricRanges?.weightMin}
                  onChange={(e) => handleMorphometricChange('weightMin', e?.target?.value)}
                  className="w-full px-2 py-1.5 border border-gray-200 rounded text-sm focus:outline-none focus:ring-1 focus:ring-primary/20 focus:border-primary"
                />
              </div>
              <div>
                <label className="block text-xs text-gray-600 mb-1">Max Weight (kg)</label>
                <input
                  type="number"
                  step="0.1"
                  placeholder="∞"
                  value={filters?.morphometricRanges?.weightMax}
                  onChange={(e) => handleMorphometricChange('weightMax', e?.target?.value)}
                  className="w-full px-2 py-1.5 border border-gray-200 rounded text-sm focus:outline-none focus:ring-1 focus:ring-primary/20 focus:border-primary"
                />
              </div>
              <div>
                <label className="block text-xs text-gray-600 mb-1">Min Age (years)</label>
                <input
                  type="number"
                  placeholder="0"
                  value={filters?.morphometricRanges?.ageMin}
                  onChange={(e) => handleMorphometricChange('ageMin', e?.target?.value)}
                  className="w-full px-2 py-1.5 border border-gray-200 rounded text-sm focus:outline-none focus:ring-1 focus:ring-primary/20 focus:border-primary"
                />
              </div>
              <div>
                <label className="block text-xs text-gray-600 mb-1">Max Age (years)</label>
                <input
                  type="number"
                  placeholder="∞"
                  value={filters?.morphometricRanges?.ageMax}
                  onChange={(e) => handleMorphometricChange('ageMax', e?.target?.value)}
                  className="w-full px-2 py-1.5 border border-gray-200 rounded text-sm focus:outline-none focus:ring-1 focus:ring-primary/20 focus:border-primary"
                />
              </div>
            </div>
          </div>

          {/* Genetic Markers */}
          <div>
            <h4 className="text-sm font-medium text-gray-900 mb-3">Genetic Markers</h4>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
              {geneticMarkerOptions?.map(marker => (
                <label key={marker?.value} className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={filters?.geneticMarkers?.includes(marker?.value)}
                    onChange={(e) => handleArrayFilterChange('geneticMarkers', marker?.value, e?.target?.checked)}
                    className="rounded border-gray-300 text-primary focus:ring-primary"
                  />
                  <span className="text-sm text-gray-700">{marker?.label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Habitat Preferences */}
          <div>
            <h4 className="text-sm font-medium text-gray-900 mb-3">Habitat Preferences</h4>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
              {habitatOptions?.map(habitat => (
                <label key={habitat?.value} className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={filters?.habitatPreferences?.includes(habitat?.value)}
                    onChange={(e) => handleArrayFilterChange('habitatPreferences', habitat?.value, e?.target?.checked)}
                    className="rounded border-gray-300 text-primary focus:ring-primary"
                  />
                  <span className="text-sm text-gray-700">{habitat?.label}</span>
                </label>
              ))}
            </div>
          </div>
        </div>
      )}
      {/* Active Filters Summary */}
      <div className="mt-6 pt-4 border-t border-gray-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Icon name="Info" size={16} />
            <span>
              Data refreshes every 15 minutes • Last update: {new Date()?.toLocaleTimeString()}
            </span>
          </div>
          
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-600">Active filters:</span>
            <span className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-full">
              {Object.values(filters)?.filter(value => 
                Array.isArray(value) ? value?.length > 0 : 
                typeof value === 'boolean' ? value : 
                value !== '' && value !== 'all' && value !== 'last-year'
              )?.length}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FilterControls;