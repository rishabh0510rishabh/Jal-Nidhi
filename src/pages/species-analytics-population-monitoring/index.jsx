import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Icon from '../../components/AppIcon';
import FilterControls from './components/FilterControls';
import MetricsStrip from './components/MetricsStrip';
import PopulationTimeSeriesChart from './components/PopulationTimeSeriesChart';
import TaxonomicTreePanel from './components/TaxonomicTreePanel';
import ComparativeAnalysisSection from './components/ComparativeAnalysisSection';

const SpeciesAnalyticsPopulationMonitoring = () => {
  const [selectedSpecies, setSelectedSpecies] = useState([]);
  const [filters, setFilters] = useState({});
  const [activeTab, setActiveTab] = useState('overview');

  const tabOptions = [
    { id: 'overview', label: 'Population Overview', icon: 'BarChart3' },
    { id: 'trends', label: 'Trend Analysis', icon: 'TrendingUp' },
    { id: 'comparison', label: 'Species Comparison', icon: 'GitCompare' },
    { id: 'genetics', label: 'Genetic Analysis', icon: 'Dna' }
  ];

  const handleSpeciesFilter = (speciesId, speciesData) => {
    setSelectedSpecies(prev => {
      const isSelected = prev?.some(s => s?.id === speciesId);
      if (isSelected) {
        return prev?.filter(s => s?.id !== speciesId);
      } else {
        return [...prev, { id: speciesId, ...speciesData }];
      }
    });
  };

  const handleFiltersChange = (newFilters) => {
    setFilters(newFilters);
  };

  return (
    <>
      <Helmet>
        <title>Species Analytics & Population Monitoring - Jal Nidhi</title>
        <meta name="description" content="Advanced species analytics dashboard for biodiversity monitoring, population trends analysis, and conservation insights." />
      </Helmet>
      <div className="min-h-screen bg-background">
        {/* Main Content */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Page Header */}
          <div className="mb-8">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Species Analytics & Population Monitoring</h2>
                <p className="text-gray-600 mt-1">
                  Comprehensive biodiversity analysis with population insights and conservation metrics
                </p>
              </div>
              
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Icon name="Database" size={16} />
                  <span>2,847 species • 15.2M observations</span>
                </div>
                
                <button className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors">
                  <Icon name="Download" size={16} />
                  <span className="hidden sm:block">Export Report</span>
                </button>
              </div>
            </div>
          </div>

          {/* Tab Navigation */}
          <div className="mb-6">
            <div className="border-b border-gray-200">
              <nav className="flex gap-8 overflow-x-auto">
                {tabOptions?.map((tab) => (
                  <button
                    key={tab?.id}
                    onClick={() => setActiveTab(tab?.id)}
                    className={`flex items-center gap-2 py-3 px-1 border-b-2 font-medium text-sm whitespace-nowrap transition-colors ${
                      activeTab === tab?.id
                        ? 'border-primary text-primary' :'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    <Icon name={tab?.icon} size={16} />
                    {tab?.label}
                  </button>
                ))}
              </nav>
            </div>
          </div>

          {/* Filter Controls */}
          <FilterControls onFiltersChange={handleFiltersChange} />

          {/* Metrics Strip */}
          <MetricsStrip />

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
            {/* Main Chart Area */}
            <div className="xl:col-span-8 space-y-8">
              <PopulationTimeSeriesChart selectedSpecies={selectedSpecies} />
              
              {/* Mobile/Tablet Taxonomic Tree */}
              <div className="xl:hidden">
                <TaxonomicTreePanel
                  onSpeciesFilter={handleSpeciesFilter}
                  selectedSpecies={selectedSpecies?.map(s => s?.id)}
                />
              </div>
            </div>

            {/* Sidebar - Taxonomic Tree (Desktop) */}
            <div className="hidden xl:block xl:col-span-4">
              <TaxonomicTreePanel
                onSpeciesFilter={handleSpeciesFilter}
                selectedSpecies={selectedSpecies?.map(s => s?.id)}
              />
            </div>
          </div>

          {/* Comparative Analysis Section */}
          <div className="mt-8">
            <ComparativeAnalysisSection />
          </div>

          {/* Batch Processing Status */}
          <div className="mt-8 bg-white rounded-lg border border-gray-200 shadow-md p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Genomic Analysis Pipeline</h3>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-sm text-gray-600">Processing</span>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">eDNA Sequencing</span>
                  <span className="font-medium">78%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-blue-600 h-2 rounded-full" style={{ width: '78%' }}></div>
                </div>
                <p className="text-xs text-gray-500">1,247 samples processed</p>
              </div>
              
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Species Matching</span>
                  <span className="font-medium">92%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-green-600 h-2 rounded-full" style={{ width: '92%' }}></div>
                </div>
                <p className="text-xs text-gray-500">2,156 matches confirmed</p>
              </div>
              
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Model Training</span>
                  <span className="font-medium">45%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-orange-600 h-2 rounded-full" style={{ width: '45%' }}></div>
                </div>
                <p className="text-xs text-gray-500">Epoch 12/27 complete</p>
              </div>
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer className="bg-white border-t border-gray-200 mt-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <Icon name="Fish" size={20} className="text-white" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">Jal Nidhi</p>
                  <p className="text-xs text-gray-600">Advanced biodiversity analytics</p>
                </div>
              </div>
              
              <div className="flex items-center gap-6 text-sm text-gray-600">
                <span>© {new Date()?.getFullYear()} Jal Nidhi</span>
                <span>•</span>
                <span>Research License</span>
                <span>•</span>
                <span>Data Ethics Compliant</span>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
};

export default SpeciesAnalyticsPopulationMonitoring;