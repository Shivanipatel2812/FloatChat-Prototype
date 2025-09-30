import React, { useState } from 'react';
import { toast } from 'sonner@2.0.3';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Label } from './ui/label';
import { Slider } from './ui/slider';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  AreaChart,
  Area,
  ScatterChart,
  Scatter,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar
} from 'recharts';
import {
  Download,
  Filter,
  TrendingUp,
  BarChart3,
  PieChart as PieChartIcon,
  Activity,
  Thermometer,
  Droplets,
  Wind,
  Gauge,
  Calendar,
  MapPin
} from 'lucide-react';

interface AnalyticsProps {
  data?: any[];
  type?: 'temperature' | 'salinity' | 'oxygen' | 'all';
}

export function Analytics({ data, type = 'all' }: AnalyticsProps) {
  const [dateRange, setDateRange] = useState('6m');
  const [depthFilter, setDepthFilter] = useState([0, 2000]);
  const [selectedRegion, setSelectedRegion] = useState('global');
  const [chartType, setChartType] = useState('line');

  // Mock comprehensive data for analysis
  const temperatureTimeSeriesData = [
    { date: 'Jan 2024', temperature: 18.2, depth0: 18.2, depth100: 16.5, depth500: 12.3, depth1000: 9.1 },
    { date: 'Feb 2024', temperature: 18.5, depth0: 18.5, depth100: 16.7, depth500: 12.5, depth1000: 9.2 },
    { date: 'Mar 2024', temperature: 19.1, depth0: 19.1, depth100: 17.2, depth500: 12.8, depth1000: 9.4 },
    { date: 'Apr 2024', temperature: 19.8, depth0: 19.8, depth100: 17.8, depth500: 13.1, depth1000: 9.5 },
    { date: 'May 2024', temperature: 20.5, depth0: 20.5, depth100: 18.4, depth500: 13.4, depth1000: 9.7 },
    { date: 'Jun 2024', temperature: 21.3, depth0: 21.3, depth100: 19.1, depth500: 13.8, depth1000: 9.8 },
    { date: 'Jul 2024', temperature: 22.1, depth0: 22.1, depth100: 19.8, depth500: 14.2, depth1000: 10.0 },
    { date: 'Aug 2024', temperature: 22.7, depth0: 22.7, depth100: 20.3, depth500: 14.5, depth1000: 10.1 },
    { date: 'Sep 2024', temperature: 22.3, depth0: 22.3, depth100: 19.9, depth500: 14.3, depth1000: 10.0 }
  ];

  const salinityData = [
    { date: 'Jan 2024', salinity: 35.1, pacific: 34.5, atlantic: 35.8, indian: 35.2 },
    { date: 'Feb 2024', salinity: 35.2, pacific: 34.6, atlantic: 35.9, indian: 35.3 },
    { date: 'Mar 2024', salinity: 35.0, pacific: 34.4, atlantic: 35.7, indian: 35.1 },
    { date: 'Apr 2024', salinity: 34.9, pacific: 34.3, atlantic: 35.6, indian: 35.0 },
    { date: 'May 2024', salinity: 34.8, pacific: 34.2, atlantic: 35.5, indian: 34.9 },
    { date: 'Jun 2024', salinity: 34.7, pacific: 34.1, atlantic: 35.4, indian: 34.8 },
    { date: 'Jul 2024', salinity: 34.8, pacific: 34.2, atlantic: 35.5, indian: 34.9 },
    { date: 'Aug 2024', salinity: 34.9, pacific: 34.3, atlantic: 35.6, indian: 35.0 },
    { date: 'Sep 2024', salinity: 35.0, pacific: 34.4, atlantic: 35.7, indian: 35.1 }
  ];

  const depthProfileData = [
    { depth: 0, temperature: 22.5, salinity: 34.8, oxygen: 6.2, density: 1.023 },
    { depth: 50, temperature: 21.1, salinity: 34.9, oxygen: 5.9, density: 1.024 },
    { depth: 100, temperature: 19.3, salinity: 35.1, oxygen: 5.5, density: 1.025 },
    { depth: 200, temperature: 16.7, salinity: 35.3, oxygen: 5.0, density: 1.026 },
    { depth: 300, temperature: 14.2, salinity: 35.4, oxygen: 4.6, density: 1.027 },
    { depth: 500, temperature: 12.5, salinity: 35.2, oxygen: 4.1, density: 1.028 },
    { depth: 750, temperature: 10.8, salinity: 34.9, oxygen: 3.7, density: 1.029 },
    { depth: 1000, temperature: 9.2, salinity: 34.7, oxygen: 3.4, density: 1.030 },
    { depth: 1500, temperature: 7.5, salinity: 34.6, oxygen: 3.1, density: 1.031 },
    { depth: 2000, temperature: 6.1, salinity: 34.5, oxygen: 2.9, density: 1.032 }
  ];

  const regionalDistribution = [
    { region: 'North Atlantic', floats: 847, percentage: 20.5 },
    { region: 'South Atlantic', floats: 512, percentage: 12.4 },
    { region: 'North Pacific', floats: 1123, percentage: 27.2 },
    { region: 'South Pacific', floats: 678, percentage: 16.4 },
    { region: 'Indian Ocean', floats: 543, percentage: 13.1 },
    { region: 'Southern Ocean', floats: 287, percentage: 6.9 },
    { region: 'Arctic Ocean', floats: 137, percentage: 3.3 }
  ];

  const parameterComparison = [
    { parameter: 'Temperature', min: 6.1, max: 22.7, mean: 14.5, stdDev: 4.2 },
    { parameter: 'Salinity', min: 34.1, max: 35.9, mean: 35.0, stdDev: 0.5 },
    { parameter: 'Oxygen', min: 2.9, max: 6.2, mean: 4.5, stdDev: 1.1 },
    { parameter: 'Density', min: 1.023, max: 1.032, mean: 1.027, stdDev: 0.003 }
  ];

  const correlationData = [
    { subject: 'Temp-Salinity', correlation: 0.72, strength: 'Strong' },
    { subject: 'Temp-Oxygen', correlation: 0.85, strength: 'Very Strong' },
    { subject: 'Salinity-Density', correlation: 0.91, strength: 'Very Strong' },
    { subject: 'Depth-Temp', correlation: -0.88, strength: 'Very Strong' },
    { subject: 'Depth-Oxygen', correlation: -0.76, strength: 'Strong' }
  ];

  const COLORS = ['#006064', '#0277bd', '#26c6da', '#4fc3f7', '#81d4fa', '#b3e5fc', '#e1f5fe'];

  const exportData = (format: 'csv' | 'json' | 'xlsx') => {
    console.log(`Exporting data as ${format}...`);
    toast.success(`Exporting data as ${format.toUpperCase()}`, {
      description: `Preparing ${statisticalSummary.totalMeasurements.toLocaleString()} measurements for download...`
    });
    // In a real app, this would trigger actual file download
  };

  const statisticalSummary = {
    totalMeasurements: 127453,
    activeFloats: 4127,
    dataQuality: 98.7,
    coverage: 92.3,
    lastUpdate: '2 hours ago'
  };

  return (
    <div className="space-y-6">
      {/* Analytics Header */}
      <Card className="bg-white/80 backdrop-blur-sm">
        <CardHeader>
          <div className="flex justify-between items-center">
            <div>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="w-6 h-6 text-cyan-600" />
                Advanced Analytics Dashboard
              </CardTitle>
              <p className="text-sm text-gray-600 mt-1">
                Comprehensive statistical analysis and data visualization
              </p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" onClick={() => exportData('csv')}>
                <Download className="w-4 h-4 mr-2" />
                Export CSV
              </Button>
              <Button variant="outline" onClick={() => exportData('json')}>
                <Download className="w-4 h-4 mr-2" />
                Export JSON
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-5 gap-4">
            <div className="text-center">
              <p className="text-2xl text-cyan-600">{statisticalSummary.totalMeasurements.toLocaleString()}</p>
              <p className="text-xs text-gray-600">Total Measurements</p>
            </div>
            <div className="text-center">
              <p className="text-2xl text-blue-600">{statisticalSummary.activeFloats.toLocaleString()}</p>
              <p className="text-xs text-gray-600">Active Floats</p>
            </div>
            <div className="text-center">
              <p className="text-2xl text-green-600">{statisticalSummary.dataQuality}%</p>
              <p className="text-xs text-gray-600">Data Quality</p>
            </div>
            <div className="text-center">
              <p className="text-2xl text-purple-600">{statisticalSummary.coverage}%</p>
              <p className="text-xs text-gray-600">Global Coverage</p>
            </div>
            <div className="text-center">
              <p className="text-sm text-orange-600">{statisticalSummary.lastUpdate}</p>
              <p className="text-xs text-gray-600">Last Update</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Filters */}
      <Card className="bg-white/80 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Filter className="w-5 h-5" />
            Data Filters
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-4 gap-4">
            <div>
              <Label>Date Range</Label>
              <Select value={dateRange} onValueChange={setDateRange}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1m">Last Month</SelectItem>
                  <SelectItem value="3m">Last 3 Months</SelectItem>
                  <SelectItem value="6m">Last 6 Months</SelectItem>
                  <SelectItem value="1y">Last Year</SelectItem>
                  <SelectItem value="all">All Time</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Region</Label>
              <Select value={selectedRegion} onValueChange={setSelectedRegion}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="global">Global</SelectItem>
                  <SelectItem value="atlantic">Atlantic Ocean</SelectItem>
                  <SelectItem value="pacific">Pacific Ocean</SelectItem>
                  <SelectItem value="indian">Indian Ocean</SelectItem>
                  <SelectItem value="southern">Southern Ocean</SelectItem>
                  <SelectItem value="arctic">Arctic Ocean</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Chart Type</Label>
              <Select value={chartType} onValueChange={setChartType}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="line">Line Chart</SelectItem>
                  <SelectItem value="area">Area Chart</SelectItem>
                  <SelectItem value="bar">Bar Chart</SelectItem>
                  <SelectItem value="scatter">Scatter Plot</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Depth Range (m): {depthFilter[0]} - {depthFilter[1]}</Label>
              <Slider
                value={depthFilter}
                onValueChange={setDepthFilter}
                min={0}
                max={2000}
                step={50}
                className="mt-2"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Main Analytics Tabs */}
      <Tabs defaultValue="timeseries" className="space-y-4">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="timeseries">Time Series</TabsTrigger>
          <TabsTrigger value="profiles">Depth Profiles</TabsTrigger>
          <TabsTrigger value="distribution">Distribution</TabsTrigger>
          <TabsTrigger value="correlation">Correlation</TabsTrigger>
          <TabsTrigger value="statistics">Statistics</TabsTrigger>
        </TabsList>

        {/* Time Series Analysis */}
        <TabsContent value="timeseries" className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Card className="bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Thermometer className="w-5 h-5 text-red-500" />
                  Temperature Trends (Multi-Depth)
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={temperatureTimeSeriesData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                    <XAxis dataKey="date" />
                    <YAxis label={{ value: 'Temperature (°C)', angle: -90, position: 'insideLeft' }} />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="depth0" stroke="#d32f2f" name="Surface" strokeWidth={2} />
                    <Line type="monotone" dataKey="depth100" stroke="#f57c00" name="100m" strokeWidth={2} />
                    <Line type="monotone" dataKey="depth500" stroke="#0277bd" name="500m" strokeWidth={2} />
                    <Line type="monotone" dataKey="depth1000" stroke="#006064" name="1000m" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Droplets className="w-5 h-5 text-blue-500" />
                  Salinity by Ocean Basin
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={salinityData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                    <XAxis dataKey="date" />
                    <YAxis label={{ value: 'Salinity (PSU)', angle: -90, position: 'insideLeft' }} />
                    <Tooltip />
                    <Legend />
                    <Area type="monotone" dataKey="pacific" stackId="1" stroke="#4fc3f7" fill="#4fc3f7" fillOpacity={0.6} name="Pacific" />
                    <Area type="monotone" dataKey="atlantic" stackId="1" stroke="#0277bd" fill="#0277bd" fillOpacity={0.6} name="Atlantic" />
                    <Area type="monotone" dataKey="indian" stackId="1" stroke="#006064" fill="#006064" fillOpacity={0.6} name="Indian" />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          <Card className="bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="w-5 h-5 text-purple-500" />
                Combined Parameter Analysis
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={350}>
                <LineChart data={temperatureTimeSeriesData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                  <XAxis dataKey="date" />
                  <YAxis yAxisId="left" label={{ value: 'Temperature (°C)', angle: -90, position: 'insideLeft' }} />
                  <YAxis yAxisId="right" orientation="right" label={{ value: 'Depth-Normalized Value', angle: 90, position: 'insideRight' }} />
                  <Tooltip />
                  <Legend />
                  <Line yAxisId="left" type="monotone" dataKey="temperature" stroke="#d32f2f" strokeWidth={3} name="Surface Temperature" />
                  <Line yAxisId="right" type="monotone" dataKey="depth500" stroke="#0277bd" strokeWidth={2} strokeDasharray="5 5" name="500m Temperature" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Depth Profiles */}
        <TabsContent value="profiles" className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Card className="bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Thermometer className="w-5 h-5 text-red-500" />
                  Temperature vs Depth Profile
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <LineChart data={depthProfileData} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                    <XAxis type="number" label={{ value: 'Temperature (°C)', position: 'insideBottom' }} />
                    <YAxis type="number" dataKey="depth" reversed label={{ value: 'Depth (m)', angle: -90, position: 'insideLeft' }} />
                    <Tooltip />
                    <Line type="monotone" dataKey="temperature" stroke="#d32f2f" strokeWidth={3} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Droplets className="w-5 h-5 text-blue-500" />
                  Salinity vs Depth Profile
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <LineChart data={depthProfileData} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                    <XAxis type="number" label={{ value: 'Salinity (PSU)', position: 'insideBottom' }} />
                    <YAxis type="number" dataKey="depth" reversed label={{ value: 'Depth (m)', angle: -90, position: 'insideLeft' }} />
                    <Tooltip />
                    <Line type="monotone" dataKey="salinity" stroke="#0277bd" strokeWidth={3} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Card className="bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Wind className="w-5 h-5 text-green-500" />
                  Oxygen vs Depth
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={depthProfileData} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                    <XAxis type="number" label={{ value: 'Oxygen (mg/L)', position: 'insideBottom' }} />
                    <YAxis type="number" dataKey="depth" reversed label={{ value: 'Depth (m)', angle: -90, position: 'insideLeft' }} />
                    <Tooltip />
                    <Area type="monotone" dataKey="oxygen" stroke="#4caf50" fill="#4caf50" fillOpacity={0.6} />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Gauge className="w-5 h-5 text-purple-500" />
                  Density Stratification
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={depthProfileData} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                    <XAxis type="number" label={{ value: 'Density (g/cm³)', position: 'insideBottom' }} />
                    <YAxis type="number" dataKey="depth" reversed label={{ value: 'Depth (m)', angle: -90, position: 'insideLeft' }} />
                    <Tooltip />
                    <Area type="monotone" dataKey="density" stroke="#9c27b0" fill="#9c27b0" fillOpacity={0.6} />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Distribution Analysis */}
        <TabsContent value="distribution" className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Card className="bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <PieChartIcon className="w-5 h-5 text-cyan-600" />
                  Regional Float Distribution
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={350}>
                  <PieChart>
                    <Pie
                      data={regionalDistribution}
                      dataKey="floats"
                      nameKey="region"
                      cx="50%"
                      cy="50%"
                      outerRadius={120}
                      label={(entry) => `${entry.region}: ${entry.percentage}%`}
                    >
                      {regionalDistribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-blue-600" />
                  Parameter Distribution
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={350}>
                  <BarChart data={parameterComparison}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                    <XAxis dataKey="parameter" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="min" fill="#4fc3f7" name="Minimum" />
                    <Bar dataKey="mean" fill="#0277bd" name="Mean" />
                    <Bar dataKey="max" fill="#006064" name="Maximum" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          <Card className="bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle>Geographic Distribution Table</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Region</TableHead>
                    <TableHead className="text-right">Active Floats</TableHead>
                    <TableHead className="text-right">Percentage</TableHead>
                    <TableHead className="text-right">Avg Temperature (°C)</TableHead>
                    <TableHead className="text-right">Avg Salinity (PSU)</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {regionalDistribution.map((region, idx) => (
                    <TableRow key={idx}>
                      <TableCell>{region.region}</TableCell>
                      <TableCell className="text-right">{region.floats}</TableCell>
                      <TableCell className="text-right">{region.percentage}%</TableCell>
                      <TableCell className="text-right">{(15 + Math.random() * 10).toFixed(1)}</TableCell>
                      <TableCell className="text-right">{(34 + Math.random() * 2).toFixed(1)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Correlation Analysis */}
        <TabsContent value="correlation" className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Card className="bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="w-5 h-5 text-purple-600" />
                  T-S Diagram (Temperature-Salinity)
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={350}>
                  <ScatterChart>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                    <XAxis type="number" dataKey="salinity" name="Salinity" unit=" PSU" label={{ value: 'Salinity (PSU)', position: 'insideBottom' }} />
                    <YAxis type="number" dataKey="temperature" name="Temperature" unit="°C" label={{ value: 'Temperature (°C)', angle: -90, position: 'insideLeft' }} />
                    <Tooltip cursor={{ strokeDasharray: '3 3' }} />
                    <Scatter name="Measurements" data={depthProfileData} fill="#0277bd" />
                  </ScatterChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-green-600" />
                  Correlation Strength Analysis
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={350}>
                  <RadarChart data={correlationData}>
                    <PolarGrid />
                    <PolarAngleAxis dataKey="subject" />
                    <PolarRadiusAxis angle={90} domain={[-1, 1]} />
                    <Radar name="Correlation" dataKey="correlation" stroke="#0277bd" fill="#0277bd" fillOpacity={0.6} />
                    <Tooltip />
                  </RadarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          <Card className="bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle>Correlation Matrix</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Parameter Pair</TableHead>
                    <TableHead className="text-right">Correlation Coefficient</TableHead>
                    <TableHead className="text-right">Strength</TableHead>
                    <TableHead>Interpretation</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {correlationData.map((corr, idx) => (
                    <TableRow key={idx}>
                      <TableCell>{corr.subject}</TableCell>
                      <TableCell className="text-right">
                        <Badge variant={Math.abs(corr.correlation) > 0.8 ? 'default' : 'secondary'}>
                          {corr.correlation.toFixed(2)}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">{corr.strength}</TableCell>
                      <TableCell className="text-sm text-gray-600">
                        {corr.correlation > 0 ? 'Positive correlation' : 'Negative correlation'}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Statistical Summary */}
        <TabsContent value="statistics" className="space-y-4">
          <Card className="bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle>Statistical Summary by Parameter</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Parameter</TableHead>
                    <TableHead className="text-right">Minimum</TableHead>
                    <TableHead className="text-right">Maximum</TableHead>
                    <TableHead className="text-right">Mean</TableHead>
                    <TableHead className="text-right">Std Dev</TableHead>
                    <TableHead className="text-right">Variance</TableHead>
                    <TableHead className="text-right">Samples</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {parameterComparison.map((param, idx) => (
                    <TableRow key={idx}>
                      <TableCell>{param.parameter}</TableCell>
                      <TableCell className="text-right">{param.min}</TableCell>
                      <TableCell className="text-right">{param.max}</TableCell>
                      <TableCell className="text-right">{param.mean}</TableCell>
                      <TableCell className="text-right">{param.stdDev}</TableCell>
                      <TableCell className="text-right">{(param.stdDev * param.stdDev).toFixed(3)}</TableCell>
                      <TableCell className="text-right">{(Math.random() * 50000 + 10000).toFixed(0)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <div className="grid grid-cols-3 gap-4">
            <Card className="bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Thermometer className="w-5 h-5 text-red-500" />
                  Temperature Statistics
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Global Average:</span>
                  <span className="text-sm">14.5°C</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Warmest Region:</span>
                  <span className="text-sm">Arabian Sea (28.3°C)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Coldest Region:</span>
                  <span className="text-sm">Southern Ocean (1.2°C)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Annual Trend:</span>
                  <span className="text-sm text-red-600">+0.8°C/decade</span>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Droplets className="w-5 h-5 text-blue-500" />
                  Salinity Statistics
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Global Average:</span>
                  <span className="text-sm">35.0 PSU</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Highest Salinity:</span>
                  <span className="text-sm">Mediterranean (38.5 PSU)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Lowest Salinity:</span>
                  <span className="text-sm">Baltic Sea (7.8 PSU)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Variability:</span>
                  <span className="text-sm">±0.5 PSU</span>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Wind className="w-5 h-5 text-green-500" />
                  Oxygen Statistics
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Global Average:</span>
                  <span className="text-sm">4.5 mg/L</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Oxygen-Rich:</span>
                  <span className="text-sm">Southern Ocean (7.2 mg/L)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Low-Oxygen Zones:</span>
                  <span className="text-sm">Eastern Pacific (1.8 mg/L)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Trend:</span>
                  <span className="text-sm text-orange-600">-0.2 mg/L/decade</span>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card className="bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle>Data Quality Metrics</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-4 gap-6">
                <div>
                  <p className="text-sm text-gray-600 mb-2">Overall Quality</p>
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-green-500 to-green-600" style={{ width: '98.7%' }}></div>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">98.7% passing QC</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-2">Temporal Coverage</p>
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-blue-500 to-blue-600" style={{ width: '92.3%' }}></div>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">92.3% coverage</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-2">Spatial Coverage</p>
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-purple-500 to-purple-600" style={{ width: '89.1%' }}></div>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">89.1% coverage</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-2">Data Completeness</p>
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-cyan-500 to-cyan-600" style={{ width: '95.4%' }}></div>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">95.4% complete</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}