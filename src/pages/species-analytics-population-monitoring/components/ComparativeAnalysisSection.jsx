import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ScatterChart, Scatter, Cell } from 'recharts';
import Icon from '../../../components/AppIcon';

const ComparativeAnalysisSection = () => {
  const [selectedComparison, setSelectedComparison] = useState('population-trends');
  const [selectedSpeciesA, setSelectedSpeciesA] = useState('rohu');
  const [selectedSpeciesB, setSelectedSpeciesB] = useState('catla');

  // Mock comparative data
  const populationTrendsData = [
    { year: '2020', rohu: 1200, catla: 800, mahseer: 45 },
    { year: '2021', rohu: 1150, catla: 820, mahseer: 47 },
    { year: '2022', rohu: 1080, catla: 790, mahseer: 49 },
    { year: '2023', rohu: 1020, catla: 810, mahseer: 52 },
    { year: '2024', rohu: 980, catla: 825, mahseer: 54 }
  ];

  const morphometricData = [
    { species: 'Rohu', length: 45.2, weight: 2.8, age: 8.5, significance: 0.95 },
    { species: 'Catla', length: 52.1, weight: 4.2, age: 12.3, significance: 0.89 },
    { species: 'Mahseer', length: 60, weight: 9, age: 15.7, significance: 0.92 },
    { species: 'Hilsa', length: 35.5, weight: 1.1, age: 4.2, significance: 0.87 }
  ];

  const geneticDiversityData = [
    { species: 'Rohu', heterozygosity: 0.72, alleleCount: 145, fst: 0.08, significance: 0.94 },
    { species: 'Catla', heterozygosity: 0.68, alleleCount: 132, fst: 0.12, significance: 0.91 },
    { species: 'Mahseer', heterozygosity: 0.45, alleleCount: 89, fst: 0.25, significance: 0.88 },
    { species: 'Hilsa', heterozygosity: 0.81, alleleCount: 178, fst: 0.05, significance: 0.96 }
  ];

  const speciesOptions = [
    { value: 'rohu', label: 'Rohu', color: '#DC2626' },
    { value: 'catla', label: 'Catla', color: '#EA580C' },
    { value: 'mahseer', label: 'Mahseer', color: '#2563EB' },
    { value: 'hilsa', label: 'Hilsa', color: '#059669' }
  ];

  const comparisonTypes = [
    { value: 'population-trends', label: 'Population Trends', icon: 'TrendingUp' },
    { value: 'morphometric', label: 'Morphometric Analysis', icon: 'Ruler' },
    { value: 'genetic-diversity', label: 'Genetic Diversity', icon: 'Dna' },
    { value: 'habitat-preference', label: 'Habitat Preferences', icon: 'Map' }
  ];

  const getSignificanceColor = (significance) => {
    if (significance >= 0.95) return 'text-green-600 bg-green-50';
    if (significance >= 0.90) return 'text-blue-600 bg-blue-50';
    if (significance >= 0.85) return 'text-orange-600 bg-orange-50';
    return 'text-red-600 bg-red-50';
  };

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      return (
        <div className="bg-white p-4 border border-gray-200 rounded-lg shadow-lg">
          <p className="font-medium text-gray-900 mb-2">{label}</p>
          {payload?.map((entry, index) => (
            <div key={index} className="flex items-center gap-2 text-sm">
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: entry?.color }}
              ></div>
              <span className="text-gray-600">{entry?.name}:</span>
              <span className="font-medium text-gray-900">
                {typeof entry?.value === 'number' ? entry?.value?.toLocaleString() : entry?.value}
              </span>
            </div>
          ))}
        </div>
      );
    }
    return null;
  };

  const renderPopulationTrends = () => (
    <div className="h-80">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={populationTrendsData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis dataKey="year" tick={{ fontSize: 12 }} />
          <YAxis tick={{ fontSize: 12 }} />
          <Tooltip content={<CustomTooltip />} />
          <Legend />
          <Bar dataKey="rohu" name="Rohu" fill="#DC2626" />
          <Bar dataKey="catla" name="Catla" fill="#EA580C" />
          <Bar dataKey="mahseer" name="Mahseer" fill="#2563EB" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );

  const renderMorphometricAnalysis = () => (
    <div className="space-y-6">
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis
              type="number"
              dataKey="length"
              name="Length (cm)"
              tick={{ fontSize: 12 }}
              label={{ value: 'Length (cm)', position: 'insideBottom', offset: -10 }}
            />
            <YAxis
              type="number"
              dataKey="weight"
              name="Weight (kg)"
              tick={{ fontSize: 12 }}
              label={{ value: 'Weight (kg)', angle: -90, position: 'insideLeft' }}
            />
            <Tooltip
              cursor={{ strokeDasharray: '3 3' }}
              content={({ active, payload }) => {
                if (active && payload && payload?.length) {
                  const data = payload?.[0]?.payload;
                  return (
                    <div className="bg-white p-4 border border-gray-200 rounded-lg shadow-lg">
                      <p className="font-medium text-gray-900 mb-2">{data?.species}</p>
                      <div className="space-y-1 text-sm">
                        <div>Length: {data?.length} cm</div>
                        <div>Weight: {data?.weight} kg</div>
                        <div>Age: {data?.age} years</div>
                        <div className={`inline-block px-2 py-1 rounded-full text-xs ${getSignificanceColor(data?.significance)}`}>
                          {(data?.significance * 100)?.toFixed(1)}% significance
                        </div>
                      </div>
                    </div>
                  );
                }
                return null;
              }}
            />
            <Scatter name="Species" data={morphometricData}>
              {morphometricData?.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={speciesOptions?.[index]?.color || '#8884d8'} />
              ))}
            </Scatter>
          </ScatterChart>
        </ResponsiveContainer>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {morphometricData?.map((species, index) => (
          <div key={species?.species} className="bg-gray-50 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-3">
              <div
                className="w-4 h-4 rounded-full"
                style={{ backgroundColor: speciesOptions?.[index]?.color || '#8884d8' }}
              ></div>
              <span className="font-medium text-sm text-gray-900">{species?.species}</span>
            </div>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-gray-600">Length:</span>
                <span className="font-medium">{species?.length} cm</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Weight:</span>
                <span className="font-medium">{species?.weight} kg</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Age:</span>
                <span className="font-medium">{species?.age} years</span>
              </div>
              <div className="pt-2 border-t border-gray-200">
                <span className={`inline-block px-2 py-1 rounded-full text-xs ${getSignificanceColor(species?.significance)}`}>
                  {(species?.significance * 100)?.toFixed(1)}% significance
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderGeneticDiversity = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {geneticDiversityData?.map((species, index) => (
          <div key={species?.species} className="bg-white border border-gray-200 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-3">
              <div
                className="w-4 h-4 rounded-full"
                style={{ backgroundColor: speciesOptions?.[index]?.color || '#8884d8' }}
              ></div>
              <span className="font-medium text-sm text-gray-900">{species?.species}</span>
            </div>
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-gray-600">Heterozygosity</span>
                  <span className="font-medium">{species?.heterozygosity}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-blue-600 h-2 rounded-full"
                    style={{ width: `${species?.heterozygosity * 100}%` }}
                  ></div>
                </div>
              </div>
              
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-gray-600">Allele Count</span>
                  <span className="font-medium">{species?.alleleCount}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-green-600 h-2 rounded-full"
                    style={{ width: `${(species?.alleleCount / 200) * 100}%` }}
                  ></div>
                </div>
              </div>
              
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-gray-600">FST Value</span>
                  <span className="font-medium">{species?.fst}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-orange-600 h-2 rounded-full"
                    style={{ width: `${species?.fst * 100}%` }}
                  ></div>
                </div>
              </div>
              
              <div className="pt-2 border-t border-gray-200">
                <span className={`inline-block px-2 py-1 rounded-full text-xs ${getSignificanceColor(species?.significance)}`}>
                  {(species?.significance * 100)?.toFixed(1)}% significance
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderContent = () => {
    switch (selectedComparison) {
      case 'population-trends':
        return renderPopulationTrends();
      case 'morphometric':
        return renderMorphometricAnalysis();
      case 'genetic-diversity':
        return renderGeneticDiversity();
      default:
        return renderPopulationTrends();
    }
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 shadow-md p-6">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">Comparative Species Analysis</h3>
          <p className="text-sm text-gray-600 mt-1">Side-by-side comparison with statistical significance testing</p>
        </div>
        
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2">
            <label className="text-sm text-gray-700">Analysis Type:</label>
            <select
              value={selectedComparison}
              onChange={(e) => setSelectedComparison(e?.target?.value)}
              className="px-3 py-1.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
            >
              {comparisonTypes?.map(type => (
                <option key={type?.value} value={type?.value}>{type?.label}</option>
              ))}
            </select>
          </div>
          
          <button className="flex items-center gap-2 px-3 py-1.5 text-sm text-gray-600 hover:text-gray-900 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
            <Icon name="Download" size={16} />
            Export Analysis
          </button>
        </div>
      </div>
      {renderContent()}
      <div className="mt-6 pt-6 border-t border-gray-200">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-blue-50 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <Icon name="BarChart3" size={16} className="text-blue-600" />
              <span className="text-sm font-medium text-gray-900">Statistical Power</span>
            </div>
            <p className="text-xs text-gray-600">
              Analysis powered by 95% confidence intervals with Bonferroni correction
            </p>
          </div>
          
          <div className="bg-green-50 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <Icon name="CheckCircle" size={16} className="text-green-600" />
              <span className="text-sm font-medium text-gray-900">Significant Findings</span>
            </div>
            <p className="text-xs text-gray-600">
              12 statistically significant differences detected across species
            </p>
          </div>
          
          <div className="bg-orange-50 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <Icon name="AlertCircle" size={16} className="text-orange-600" />
              <span className="text-sm font-medium text-gray-900">Sample Size</span>
            </div>
            <p className="text-xs text-gray-600">
              Minimum n=50 per species for robust statistical analysis
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ComparativeAnalysisSection;