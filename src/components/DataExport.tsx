import React, { useState } from 'react';
import { toast } from 'sonner@2.0.3';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Label } from './ui/label';
import { Checkbox } from './ui/checkbox';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import {
  Download,
  FileText,
  FileSpreadsheet,
  Database,
  Check,
  Calendar,
  Filter
} from 'lucide-react';

export function DataExport() {
  const [exportFormat, setExportFormat] = useState('csv');
  const [dateRange, setDateRange] = useState('6m');
  const [parameters, setParameters] = useState({
    temperature: true,
    salinity: true,
    oxygen: true,
    pressure: true,
    density: false
  });

  const handleExport = () => {
    const selectedParams = Object.entries(parameters)
      .filter(([_, selected]) => selected)
      .map(([param]) => param);
    
    console.log('Exporting data:', {
      format: exportFormat,
      dateRange,
      parameters: selectedParams
    });
    
    const estimatedRecords = Math.floor(Math.random() * 50000 + 10000).toLocaleString();
    
    toast.success(`Exporting ${estimatedRecords} records as ${exportFormat.toUpperCase()}`, {
      description: `Parameters: ${selectedParams.join(', ')}`
    });
  };

  const toggleParameter = (param: string) => {
    setParameters(prev => ({ ...prev, [param]: !prev[param as keyof typeof prev] }));
  };

  return (
    <Card className="bg-white/80 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Download className="w-5 h-5 text-cyan-600" />
          Data Export Center
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <Label>Export Format</Label>
          <RadioGroup value={exportFormat} onValueChange={setExportFormat} className="mt-2">
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="csv" id="csv" />
              <Label htmlFor="csv" className="flex items-center gap-2 cursor-pointer">
                <FileText className="w-4 h-4" />
                CSV (Comma Separated Values)
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="json" id="json" />
              <Label htmlFor="json" className="flex items-center gap-2 cursor-pointer">
                <Database className="w-4 h-4" />
                JSON (JavaScript Object Notation)
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="xlsx" id="xlsx" />
              <Label htmlFor="xlsx" className="flex items-center gap-2 cursor-pointer">
                <FileSpreadsheet className="w-4 h-4" />
                Excel Spreadsheet (.xlsx)
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="netcdf" id="netcdf" />
              <Label htmlFor="netcdf" className="flex items-center gap-2 cursor-pointer">
                <Database className="w-4 h-4" />
                NetCDF (Network Common Data Form)
              </Label>
            </div>
          </RadioGroup>
        </div>

        <div>
          <Label className="flex items-center gap-2 mb-2">
            <Calendar className="w-4 h-4" />
            Date Range
          </Label>
          <Select value={dateRange} onValueChange={setDateRange}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1m">Last Month</SelectItem>
              <SelectItem value="3m">Last 3 Months</SelectItem>
              <SelectItem value="6m">Last 6 Months</SelectItem>
              <SelectItem value="1y">Last Year</SelectItem>
              <SelectItem value="2y">Last 2 Years</SelectItem>
              <SelectItem value="all">All Available Data</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div>
          <Label className="flex items-center gap-2 mb-2">
            <Filter className="w-4 h-4" />
            Parameters to Include
          </Label>
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <Checkbox
                id="temperature"
                checked={parameters.temperature}
                onCheckedChange={() => toggleParameter('temperature')}
              />
              <Label htmlFor="temperature" className="cursor-pointer">
                Temperature (°C)
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox
                id="salinity"
                checked={parameters.salinity}
                onCheckedChange={() => toggleParameter('salinity')}
              />
              <Label htmlFor="salinity" className="cursor-pointer">
                Salinity (PSU)
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox
                id="oxygen"
                checked={parameters.oxygen}
                onCheckedChange={() => toggleParameter('oxygen')}
              />
              <Label htmlFor="oxygen" className="cursor-pointer">
                Dissolved Oxygen (mg/L)
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox
                id="pressure"
                checked={parameters.pressure}
                onCheckedChange={() => toggleParameter('pressure')}
              />
              <Label htmlFor="pressure" className="cursor-pointer">
                Pressure (dbar)
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox
                id="density"
                checked={parameters.density}
                onCheckedChange={() => toggleParameter('density')}
              />
              <Label htmlFor="density" className="cursor-pointer">
                Water Density (g/cm³)
              </Label>
            </div>
          </div>
        </div>

        <div className="bg-blue-50 p-4 rounded-lg">
          <h4 className="text-sm mb-2 flex items-center gap-2">
            <Check className="w-4 h-4 text-green-600" />
            Export Summary
          </h4>
          <div className="text-sm space-y-1">
            <p className="text-gray-700">
              <strong>Format:</strong> {exportFormat.toUpperCase()}
            </p>
            <p className="text-gray-700">
              <strong>Time Range:</strong> {dateRange === '1m' ? 'Last Month' : dateRange === '3m' ? 'Last 3 Months' : dateRange === '6m' ? 'Last 6 Months' : dateRange === '1y' ? 'Last Year' : dateRange === '2y' ? 'Last 2 Years' : 'All Available Data'}
            </p>
            <p className="text-gray-700">
              <strong>Parameters:</strong> {Object.entries(parameters).filter(([_, v]) => v).length} selected
            </p>
            <p className="text-gray-700">
              <strong>Estimated Records:</strong> ~{Math.floor(Math.random() * 50000 + 10000).toLocaleString()}
            </p>
          </div>
        </div>

        <Button 
          className="w-full bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700"
          onClick={handleExport}
          disabled={Object.values(parameters).every(v => !v)}
        >
          <Download className="w-4 h-4 mr-2" />
          Export Data
        </Button>
      </CardContent>
    </Card>
  );
}