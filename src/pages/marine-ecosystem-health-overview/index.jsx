import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../components/AppIcon';
import EcosystemHealthCard from './components/EcosystemHealthCard';
import GeographicHeatmap from './components/GeographicHeatmap';
import RealTimeAlerts from './components/RealTimeAlerts';
import SpeciesPopulationChart from './components/SpeciesPopulationChart';
import GlobalControls from './components/GlobalControls';

const GangaHealthOverview = () => {
  const [selectedRegion, setSelectedRegion] = useState('ganga');
  const [timeRange, setTimeRange] = useState('30d');
  const [speciesFilter, setSpeciesFilter] = useState('all');
  const [autoRefresh, setAutoRefresh] = useState(true);

  // Mock KPI data
  const kpiData = [
    {
      title: 'Ganga Health Score',
      value: '76.2',
      unit: '/100',
      trend: 'up',
      trendValue: '1.5',
      status: 'good',
      icon: 'Activity',
      sparklineData: [0.7, 0.72, 0.68, 0.75, 0.76, 0.74, 0.76]
    },
    {
      title: 'Gharial Count',
      value: '1,245',
      unit: 'gharial',
      trend: 'up',
      trendValue: '3.1',
      status: 'excellent',
      icon: 'Fish',
      sparklineData: [0.65, 0.70, 0.75, 0.80, 0.82, 0.85, 0.88]
    },
    {
      title: 'Water Quality Index',
      value: '68.5',
      unit: '/100',
      trend: 'down',
      trendValue: '2.2',
      status: 'warning',
      icon: 'Droplets',
      sparklineData: [0.75, 0.72, 0.70, 0.68, 0.69, 0.68, 0.68]
    },
    {
      title: 'Biodiversity Trend',
      value: '+8.9',
      unit: '%',
      trend: 'up',
      trendValue: '4.5',
      status: 'excellent',
      icon: 'TrendingUp',
      sparklineData: [0.5, 0.55, 0.62, 0.70, 0.78, 0.85, 0.89]
    }
  ];

  const navigationRoutes = [
    {
      path: '/species-analytics-population-monitoring',
      title: 'Species Analytics',
      description: 'Population monitoring and biodiversity analysis',
      icon: 'BarChart3'
    },
    {
      path: '/research-operations-data-quality-control',
      title: 'Research Operations',
      description: 'Data quality control and validation',
      icon: 'Database'
    },
    {
      path: '/model-performance-prediction-analytics',
      title: 'Model Performance',
      description: 'Prediction analytics and model tracking',
      icon: 'Brain'
    }
  ];

  useEffect(() => {
    document.title = 'Ganga Health Overview - Jal Nidhi';
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Global Controls */}
      <GlobalControls
        selectedRegion={selectedRegion}
        onRegionChange={setSelectedRegion}
        timeRange={timeRange}
        onTimeRangeChange={setTimeRange}
        speciesFilter={speciesFilter}
        onSpeciesFilterChange={setSpeciesFilter}
        autoRefresh={autoRefresh}
        onAutoRefreshToggle={() => setAutoRefresh(!autoRefresh)}
      />
      {/* Main Content */}
      <main className="p-6">
        {/* KPI Cards Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {kpiData?.map((kpi, index) => (
            <EcosystemHealthCard key={index} {...kpi} />
          ))}
        </div>

        {/* Main Dashboard Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-8">
          {/* Geographic Heatmap - Takes 2 columns on xl screens */}
          <div className="xl:col-span-2">
            <GeographicHeatmap
              selectedRegion={selectedRegion}
              onRegionChange={setSelectedRegion}
            />
          </div>

          {/* Real-time Alerts Sidebar */}
          <div className="xl:col-span-1">
            <RealTimeAlerts autoRefresh={autoRefresh} />
          </div>
        </div>

        {/* Species Population Chart */}
        <div className="mb-8">
          <SpeciesPopulationChart timeRange={timeRange} />
        </div>

        {/* Navigation Cards */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-6">Quick Navigation</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {navigationRoutes?.map((route) => (
              <Link
                key={route?.path}
                to={route?.path}
                className="group bg-gray-50 rounded-lg p-6 hover:shadow-lg transition-shadow"
              >
                <div className="flex items-center mb-4">
                  <div className="p-3 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
                    <Icon name={route?.icon} size={24} className="text-primary" />
                  </div>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-primary transition-colors">
                  {route?.title}
                </h3>
                <p className="text-sm text-gray-600">{route?.description}</p>
                <div className="flex items-center mt-4 text-primary group-hover:text-primary-dark transition-colors">
                  <span className="text-sm font-medium">Explore</span>
                  <Icon name="ArrowRight" size={16} className="ml-2" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>
      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-12">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Icon name="Waves" size={20} className="text-primary" />
              <span className="text-sm text-gray-600">
                © {new Date()?.getFullYear()} Jal Nidhi. All rights reserved.
              </span>
            </div>
            <div className="flex items-center space-x-4 text-sm text-gray-500">
              <span>Data updated: {new Date()?.toLocaleString()}</span>
              <div className="flex items-center space-x-1">
                <div className={`w-2 h-2 rounded-full ${autoRefresh ? 'bg-green-500' : 'bg-gray-400'}`} />
                <span>{autoRefresh ? 'Live monitoring' : 'Manual refresh'}</span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default GangaHealthOverview;