import React, { useState } from 'react';
import Button from './Button';
import Select from './Select';
import { Checkbox } from './Checkbox';
import Icon from '../AppIcon';

const ExportControlPanel = ({ 
  className = '',
  availableFormats = ['csv', 'xlsx', 'json', 'pdf'],
  availableData = ['current-view', 'filtered-data', 'raw-data', 'summary-report'],
  onExport = () => {}
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedFormat, setSelectedFormat] = useState('csv');
  const [selectedData, setSelectedData] = useState('current-view');
  const [includeMetadata, setIncludeMetadata] = useState(true);
  const [includeTimestamp, setIncludeTimestamp] = useState(true);
  const [isExporting, setIsExporting] = useState(false);

  const formatOptions = [
    { value: 'csv', label: 'CSV (Comma Separated)', description: 'Best for spreadsheet analysis' },
    { value: 'xlsx', label: 'Excel Workbook', description: 'Formatted Excel file with charts' },
    { value: 'json', label: 'JSON Data', description: 'Structured data for APIs' },
    { value: 'pdf', label: 'PDF Report', description: 'Publication-ready document' }
  ]?.filter(option => availableFormats?.includes(option?.value));

  const dataOptions = [
    { value: 'current-view', label: 'Current View', description: 'Visible data and charts' },
    { value: 'filtered-data', label: 'Filtered Dataset', description: 'All data matching current filters' },
    { value: 'raw-data', label: 'Raw Data', description: 'Unprocessed sensor readings' },
    { value: 'summary-report', label: 'Summary Report', description: 'Key metrics and insights' }
  ]?.filter(option => availableData?.includes(option?.value));

  const handleExport = async () => {
    setIsExporting(true);
    
    const exportConfig = {
      format: selectedFormat,
      data: selectedData,
      includeMetadata,
      includeTimestamp,
      timestamp: new Date()?.toISOString()
    };

    try {
      await onExport(exportConfig);
    } catch (error) {
      console.error('Export failed:', error);
    } finally {
      setIsExporting(false);
      setIsOpen(false);
    }
  };

  const getFormatIcon = (format) => {
    const icons = {
      csv: 'FileText',
      xlsx: 'FileSpreadsheet',
      json: 'Code',
      pdf: 'FileText'
    };
    return icons?.[format] || 'Download';
  };

  return (
    <div className={`relative ${className}`}>
      {/* Export Trigger Button */}
      <Button
        variant="outline"
        onClick={() => setIsOpen(!isOpen)}
        iconName="Download"
        iconPosition="left"
        iconSize={16}
        className="relative"
      >
        Export Data
        <Icon 
          name={isOpen ? 'ChevronUp' : 'ChevronDown'} 
          size={14} 
          className="ml-1" 
        />
      </Button>
      {/* Export Panel */}
      {isOpen && (
        <div className="absolute right-0 top-full mt-2 w-80 bg-popover border border-border rounded-lg ocean-shadow z-50">
          <div className="p-4 space-y-4">
            {/* Header */}
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-popover-foreground">Export Configuration</h3>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsOpen(false)}
                iconName="X"
                iconSize={16}
              >
                <span className="sr-only">Close</span>
              </Button>
            </div>

            {/* Format Selection */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-popover-foreground">Export Format</label>
              <Select
                options={formatOptions}
                value={selectedFormat}
                onChange={setSelectedFormat}
                placeholder="Select format"
              />
            </div>

            {/* Data Selection */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-popover-foreground">Data Scope</label>
              <Select
                options={dataOptions}
                value={selectedData}
                onChange={setSelectedData}
                placeholder="Select data scope"
              />
            </div>

            {/* Export Options */}
            <div className="space-y-3">
              <label className="text-sm font-medium text-popover-foreground">Include Options</label>
              
              <Checkbox
                label="Metadata & Headers"
                description="Column descriptions and data source info"
                checked={includeMetadata}
                onChange={(e) => setIncludeMetadata(e?.target?.checked)}
              />
              
              <Checkbox
                label="Timestamp Information"
                description="Data collection and export timestamps"
                checked={includeTimestamp}
                onChange={(e) => setIncludeTimestamp(e?.target?.checked)}
              />
            </div>

            {/* Export Preview */}
            <div className="p-3 bg-muted rounded-lg">
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <Icon name={getFormatIcon(selectedFormat)} size={16} />
                <span>
                  {formatOptions?.find(f => f?.value === selectedFormat)?.label} • 
                  {dataOptions?.find(d => d?.value === selectedData)?.label}
                </span>
              </div>
              <div className="text-xs text-muted-foreground mt-1">
                Estimated size: ~2.3 MB • Generated on {new Date()?.toLocaleDateString()}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex space-x-2 pt-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsOpen(false)}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button
                variant="default"
                size="sm"
                onClick={handleExport}
                loading={isExporting}
                iconName="Download"
                iconPosition="left"
                iconSize={14}
                className="flex-1"
              >
                {isExporting ? 'Exporting...' : 'Export'}
              </Button>
            </div>
          </div>
        </div>
      )}
      {/* Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-40" 
          onClick={() => setIsOpen(false)}
        />
      )}
    </div>
  );
};

export default ExportControlPanel;