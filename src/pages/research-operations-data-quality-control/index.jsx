import React from 'react';
import { Helmet } from 'react-helmet';
import OperationalKPICard from './components/OperationalKPICard';
import DataFlowChart from './components/DataFlowChart';
import ProcessingQueue from './components/ProcessingQueue';
import DataQualityMatrix from './components/DataQualityMatrix';

const ResearchOperationsDataQualityControl = () => {

  const kpiData = [
    {
      title: 'Data Ingestion Rate',
      value: '4,750',
      unit: 'records/min',
      change: '+12.5%',
      changeType: 'positive',
      icon: 'Database',
      status: 'good',
      threshold: '5000'
    },
    {
      title: 'Processing Queue Depth',
      value: '23',
      unit: 'jobs',
      change: '-8.3%',
      changeType: 'positive',
      icon: 'Clock',
      status: 'warning',
      threshold: '20'
    },
    {
      title: 'Model Accuracy Score',
      value: '94.2',
      unit: '%',
      change: '+2.1%',
      changeType: 'positive',
      icon: 'Target',
      status: 'good',
      threshold: '90'
    },
    {
      title: 'System Uptime',
      value: '99.8',
      unit: '%',
      change: '+0.1%',
      changeType: 'positive',
      icon: 'Activity',
      status: 'good',
      threshold: '99'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Helmet>
        <title>Research Operations & Data Quality Control - Jal Nidhi</title>
        <meta name="description" content="Comprehensive oversight of data ingestion, model performance, and system health metrics for water research operations" />
      </Helmet>
      
      <div className="p-4 sm:p-6">
        {/* Operational KPI Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {kpiData?.map((kpi, index) => (
            <OperationalKPICard
              key={index}
              title={kpi?.title}
              value={kpi?.value}
              unit={kpi?.unit}
              change={kpi?.change}
              changeType={kpi?.changeType}
              icon={kpi?.icon}
              status={kpi?.status}
              threshold={kpi?.threshold}
            />
          ))}
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-4 gap-6 mb-8">
          {/* Data Flow Chart */}
          <div className="xl:col-span-3">
            <DataFlowChart />
          </div>

          {/* Processing Queue */}
          <div className="xl:col-span-1">
            <ProcessingQueue />
          </div>
        </div>

        {/* Data Quality Matrix */}
        <div className="mb-8">
          <DataQualityMatrix />
        </div>

        {/* Additional System Information */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-md">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">System Health</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">CPU Usage</span>
                <span className="text-sm font-medium text-gray-900">68%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-blue-500 h-2 rounded-full" style={{ width: '68%' }}></div>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Memory Usage</span>
                <span className="text-sm font-medium text-gray-900">82%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-amber-500 h-2 rounded-full" style={{ width: '82%' }}></div>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Storage Usage</span>
                <span className="text-sm font-medium text-gray-900">45%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-emerald-500 h-2 rounded-full" style={{ width: '45%' }}></div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-md">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Data Sources Status</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Sensor Networks</span>
                <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800">
                  Online
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Genomic Sequencing</span>
                <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-amber-100 text-amber-800">
                  Processing
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Survey Uploads</span>
                <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-red-100 text-red-800">
                  Error
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Satellite Data</span>
                <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800">
                  Online
                </span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-md">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Alerts</h3>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-red-500 rounded-full mt-2"></div>
                <div>
                  <p className="text-sm text-gray-900 font-medium">High error rate detected</p>
                  <p className="text-xs text-gray-500">Survey data processing - 5 min ago</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-amber-500 rounded-full mt-2"></div>
                <div>
                  <p className="text-sm text-gray-900 font-medium">Queue depth threshold exceeded</p>
                  <p className="text-xs text-gray-500">Processing queue - 12 min ago</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-emerald-500 rounded-full mt-2"></div>
                <div>
                  <p className="text-sm text-gray-900 font-medium">Model training completed</p>
                  <p className="text-xs text-gray-500">Species classification v2.1 - 1 hour ago</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <footer className="bg-white border-t border-gray-200 mt-12">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">
              © {new Date()?.getFullYear()} Jal Nidhi. All rights reserved.
            </p>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-500">System Status: Operational</span>
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default ResearchOperationsDataQualityControl;