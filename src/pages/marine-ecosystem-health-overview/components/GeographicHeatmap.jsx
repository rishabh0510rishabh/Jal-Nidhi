import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const GeographicHeatmap = ({ selectedRegion, onRegionChange }) => {
  const [mapView, setMapView] = useState('species-density');
  const [selectedLocation, setSelectedLocation] = useState(null);

  const mapViews = [
    { id: 'species-density', label: 'Species Density', icon: 'Fish' },
    { id: 'migration-patterns', label: 'Migration Patterns', icon: 'Navigation' },
    { id: 'water-quality', label: 'Water Quality', icon: 'Droplets' },
    { id: 'temperature', label: 'Temperature', icon: 'Thermometer' }
  ];

  const locations = [
    { id: 1, name: "Varanasi Ghats", lat: 25.2820, lng: 82.9563, density: 85, quality: 65, temp: 28.5 },
    { id: 2, name: "Sundarbans Delta", lat: 21.9497, lng: 89.1833, density: 92, quality: 78, temp: 30.2 },
    { id: 3, name: "Haridwar", lat: 29.9457, lng: 78.1642, density: 78, quality: 85, temp: 25.1 },
    { id: 4, name: "Prayagraj Sangam", lat: 25.4448, lng: 81.8763, density: 88, quality: 72, temp: 29.8 }
  ];

  const getHeatmapColor = (value) => {
    if (value >= 90) return 'bg-green-500';
    if (value >= 75) return 'bg-yellow-500';
    if (value >= 50) return 'bg-orange-500';
    return 'bg-red-500';
  };

  return (
    <div className="bg-white rounded-lg shadow-md">
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900">Geographic Distribution</h2>
          <div className="flex items-center space-x-2">
            <select 
              value={selectedRegion}
              onChange={(e) => onRegionChange(e?.target?.value)}
              className="text-sm border border-gray-300 rounded-md px-3 py-1 focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="ganga">Ganga Basin</option>
              <option value="yamuna">Yamuna Sub-basin</option>
              <option value="brahmaputra">Brahmaputra Basin</option>
            </select>
            <button className="p-2 text-gray-500 hover:text-gray-700 rounded-md hover:bg-gray-100">
              <Icon name="Download" size={16} />
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-4">
          {mapViews?.map((view) => (
            <button
              key={view?.id}
              onClick={() => setMapView(view?.id)}
              className={`flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                mapView === view?.id
                  ? 'bg-primary text-white' :'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <Icon name={view?.icon} size={16} className="mr-2" />
              {view?.label}
            </button>
          ))}
        </div>
      </div>
      <div className="p-6">
        <div className="relative bg-blue-50 rounded-lg overflow-hidden" style={{ height: '400px' }}>
          {/* Map Container */}
          <iframe
            width="100%"
            height="100%"
            loading="lazy"
            title="Ganga Basin Map"
            referrerPolicy="no-referrer-when-downgrade"
            src={`https://maps.google.com/maps?q=ganga+basin&t=&z=5&ie=UTF8&iwloc=&output=embed`}
            className="absolute inset-0"
          />
          
          {/* Overlay Data Points */}
          <div className="absolute inset-0 pointer-events-none">
            {locations?.map((location) => (
              <div
                key={location?.id}
                className="absolute transform -translate-x-1/2 -translate-y-1/2 pointer-events-auto cursor-pointer"
                style={{
                  left: `${((location?.lng - 68.7) / (97.4 - 68.7)) * 100}%`,
                  top: `${((35.5 - location?.lat) / (35.5 - 6.8)) * 100}%`
                }}
                onClick={() => setSelectedLocation(location)}
              >
                <div className={`w-4 h-4 rounded-full ${getHeatmapColor(location?.density)} opacity-80 hover:opacity-100 transition-opacity`} />
                <div className="absolute top-5 left-1/2 transform -translate-x-1/2 bg-white px-2 py-1 rounded shadow-lg text-xs whitespace-nowrap opacity-0 hover:opacity-100 transition-opacity">
                  {location?.name}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Legend */}
        <div className="flex items-center justify-between mt-4">
          <div className="flex items-center space-x-4">
            <span className="text-sm font-medium text-gray-700">Density Scale:</span>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-red-500 rounded-full"></div>
              <span className="text-xs text-gray-600">Low</span>
              <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
              <span className="text-xs text-gray-600">Medium</span>
              <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
              <span className="text-xs text-gray-600">High</span>
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <span className="text-xs text-gray-600">Excellent</span>
            </div>
          </div>
          
          <div className="text-xs text-gray-500">
            Last updated: {new Date()?.toLocaleTimeString()}
          </div>
        </div>

        {/* Location Details Modal */}
        {selectedLocation && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50" onClick={() => setSelectedLocation(null)}>
            <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4" onClick={(e) => e?.stopPropagation()}>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">{selectedLocation?.name}</h3>
                <button onClick={() => setSelectedLocation(null)} className="text-gray-500 hover:text-gray-700">
                  <Icon name="X" size={20} />
                </button>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Species Density:</span>
                  <span className="text-sm font-medium">{selectedLocation?.density}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Water Quality:</span>
                  <span className="text-sm font-medium">{selectedLocation?.quality}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Temperature:</span>
                  <span className="text-sm font-medium">{selectedLocation?.temp}°C</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default GeographicHeatmap;