import React from 'react';
import { toast } from 'sonner@2.0.3';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';
import { 
  ArrowLeft, 
  MapPin, 
  Calendar, 
  Thermometer, 
  Droplets, 
  Gauge, 
  Activity,
  Download,
  Share,
  TrendingUp,
  Wind
} from 'lucide-react';
import { Screen } from '../App';

interface FloatDetailsProps {
  float: any;
  onNavigate: (screen: Screen) => void;
}

export function FloatDetails({ float, onNavigate }: FloatDetailsProps) {
  if (!float) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-cyan-50 to-blue-100 flex items-center justify-center">
        <Card className="p-8">
          <CardContent>
            <p>No float selected. Please go back and select a float.</p>
            <Button onClick={() => onNavigate('chat')} className="mt-4">
              Back to Dashboard
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const mockProfileData = [
    { depth: 0, temperature: 24.5, salinity: 34.8, oxygen: 6.2, pressure: 0 },
    { depth: 50, temperature: 22.1, salinity: 34.9, oxygen: 5.8, pressure: 5 },
    { depth: 100, temperature: 19.3, salinity: 35.1, oxygen: 5.2, pressure: 10 },
    { depth: 200, temperature: 16.7, salinity: 35.3, oxygen: 4.8, pressure: 20 },
    { depth: 300, temperature: 14.2, salinity: 35.4, oxygen: 4.3, pressure: 30 },
    { depth: 500, temperature: 12.5, salinity: 35.2, oxygen: 3.9, pressure: 50 },
    { depth: 750, temperature: 10.8, salinity: 34.9, oxygen: 3.5, pressure: 75 },
    { depth: 1000, temperature: 9.2, salinity: 34.7, oxygen: 3.2, pressure: 100 }
  ];

  const mockTimeSeriesData = [
    { date: '2024-01-15', temperature: 18.2, salinity: 35.1 },
    { date: '2024-02-15', temperature: 18.8, salinity: 35.3 },
    { date: '2024-03-15', temperature: 19.5, salinity: 35.2 },
    { date: '2024-04-15', temperature: 20.1, salinity: 35.0 },
    { date: '2024-05-15', temperature: 21.3, salinity: 34.9 },
    { date: '2024-06-15', temperature: 22.7, salinity: 34.8 }
  ];

  const handleShare = () => {
    toast.success('Share link copied to clipboard!', {
      description: `Float ${float.id} data is ready to share`
    });
  };

  const handleExport = () => {
    toast.success('Data export initiated!', {
      description: `Downloading ${float.id} profile data as CSV...`
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-cyan-50 to-blue-100">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-cyan-200 p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button 
              variant="ghost" 
              onClick={() => onNavigate('chat')}
              className="text-blue-700"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Dashboard
            </Button>
            <div>
              <h1 className="text-2xl text-blue-800">ARGO Float {float.id}</h1>
              <div className="flex items-center gap-4 text-sm text-blue-600">
                <div className="flex items-center gap-1">
                  <MapPin className="w-4 h-4" />
                  {float.lat.toFixed(4)}°, {float.lng.toFixed(4)}°
                </div>
                <div className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  Last update: {float.lastUpdate}
                </div>
                <Badge 
                  variant={float.status === 'active' ? 'default' : 'secondary'}
                  className={float.status === 'active' ? 'bg-green-500' : ''}
                >
                  {float.status}
                </Badge>
              </div>
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="border-cyan-300 text-cyan-700" onClick={handleShare}>
              <Share className="w-4 h-4 mr-2" />
              Share
            </Button>
            <Button variant="outline" className="border-cyan-300 text-cyan-700" onClick={handleExport}>
              <Download className="w-4 h-4 mr-2" />
              Export Data
            </Button>
          </div>
        </div>
      </div>

      <div className="p-6">
        {/* Quick Stats */}
        <div className="grid grid-cols-4 gap-4 mb-6">
          <Card className="bg-white/80 backdrop-blur-sm">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-red-100 rounded-lg">
                  <Thermometer className="w-5 h-5 text-red-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Temperature</p>
                  <p className="text-xl text-blue-800">{float.temperature}°C</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/80 backdrop-blur-sm">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <Droplets className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Salinity</p>
                  <p className="text-xl text-blue-800">{float.salinity} PSU</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/80 backdrop-blur-sm">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-purple-100 rounded-lg">
                  <Gauge className="w-5 h-5 text-purple-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Max Depth</p>
                  <p className="text-xl text-blue-800">{float.depth}m</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/80 backdrop-blur-sm">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-green-100 rounded-lg">
                  <Activity className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Cycles</p>
                  <p className="text-xl text-blue-800">247</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="profiles" className="space-y-4">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="profiles">Depth Profiles</TabsTrigger>
            <TabsTrigger value="timeseries">Time Series</TabsTrigger>
            <TabsTrigger value="location">Location History</TabsTrigger>
            <TabsTrigger value="metadata">Metadata</TabsTrigger>
          </TabsList>

          <TabsContent value="profiles" className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              {/* Temperature Profile */}
              <Card className="bg-white/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Thermometer className="w-5 h-5 text-red-500" />
                    Temperature vs Depth
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={250}>
                    <LineChart data={mockProfileData} layout="vertical">
                      <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                      <XAxis type="number" label={{ value: 'Temperature (°C)', position: 'insideBottom', offset: -5 }} />
                      <YAxis type="number" dataKey="depth" reversed label={{ value: 'Depth (m)', angle: -90, position: 'insideLeft' }} />
                      <Tooltip />
                      <Line type="monotone" dataKey="temperature" stroke="#d32f2f" strokeWidth={3} dot={{ fill: '#d32f2f', r: 4 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Salinity Profile */}
              <Card className="bg-white/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Droplets className="w-5 h-5 text-blue-500" />
                    Salinity vs Depth
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={250}>
                    <LineChart data={mockProfileData} layout="vertical">
                      <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                      <XAxis type="number" label={{ value: 'Salinity (PSU)', position: 'insideBottom', offset: -5 }} />
                      <YAxis type="number" dataKey="depth" reversed label={{ value: 'Depth (m)', angle: -90, position: 'insideLeft' }} />
                      <Tooltip />
                      <Line type="monotone" dataKey="salinity" stroke="#0277bd" strokeWidth={3} dot={{ fill: '#0277bd', r: 4 }} />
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
                  <ResponsiveContainer width="100%" height={250}>
                    <LineChart data={mockProfileData} layout="vertical">
                      <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                      <XAxis type="number" label={{ value: 'Oxygen (mg/L)', position: 'insideBottom', offset: -5 }} />
                      <YAxis type="number" dataKey="depth" reversed label={{ value: 'Depth (m)', angle: -90, position: 'insideLeft' }} />
                      <Tooltip />
                      <Line type="monotone" dataKey="oxygen" stroke="#4caf50" strokeWidth={3} dot={{ fill: '#4caf50', r: 4 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card className="bg-white/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Activity className="w-5 h-5 text-purple-500" />
                    T-S Diagram
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={250}>
                    <ScatterChart>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                      <XAxis type="number" dataKey="salinity" name="Salinity" unit=" PSU" label={{ value: 'Salinity (PSU)', position: 'insideBottom', offset: -5 }} />
                      <YAxis type="number" dataKey="temperature" name="Temperature" unit="°C" label={{ value: 'Temperature (°C)', angle: -90, position: 'insideLeft' }} />
                      <Tooltip cursor={{ strokeDasharray: '3 3' }} />
                      <Scatter name="Measurements" data={mockProfileData} fill="#9c27b0" />
                    </ScatterChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            {/* Profile Data Table */}
            <Card className="bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle>Profile Data</CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Depth (m)</TableHead>
                      <TableHead>Temperature (°C)</TableHead>
                      <TableHead>Salinity (PSU)</TableHead>
                      <TableHead>Oxygen (mg/L)</TableHead>
                      <TableHead>Pressure (dbar)</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {mockProfileData.map((row, index) => (
                      <TableRow key={index}>
                        <TableCell>{row.depth}</TableCell>
                        <TableCell>{row.temperature}</TableCell>
                        <TableCell>{row.salinity}</TableCell>
                        <TableCell>{row.oxygen}</TableCell>
                        <TableCell>{row.pressure}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="timeseries" className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <Card className="bg-white/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Thermometer className="w-5 h-5 text-red-500" />
                    Temperature Time Series
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={250}>
                    <AreaChart data={mockTimeSeriesData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                      <XAxis dataKey="date" />
                      <YAxis label={{ value: 'Temperature (°C)', angle: -90, position: 'insideLeft' }} />
                      <Tooltip />
                      <Area type="monotone" dataKey="temperature" stroke="#d32f2f" fill="#d32f2f" fillOpacity={0.3} />
                    </AreaChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card className="bg-white/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Droplets className="w-5 h-5 text-blue-500" />
                    Salinity Time Series
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={250}>
                    <AreaChart data={mockTimeSeriesData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                      <XAxis dataKey="date" />
                      <YAxis label={{ value: 'Salinity (PSU)', angle: -90, position: 'insideLeft' }} />
                      <Tooltip />
                      <Area type="monotone" dataKey="salinity" stroke="#0277bd" fill="#0277bd" fillOpacity={0.3} />
                    </AreaChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            <Card className="bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle>Time Series Data</CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Date</TableHead>
                      <TableHead>Surface Temperature (°C)</TableHead>
                      <TableHead>Surface Salinity (PSU)</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {mockTimeSeriesData.map((row, index) => (
                      <TableRow key={index}>
                        <TableCell>{row.date}</TableCell>
                        <TableCell>{row.temperature}</TableCell>
                        <TableCell>{row.salinity}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="location" className="space-y-4">
            <Card className="bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="w-5 h-5" />
                  Float Trajectory
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64 bg-gradient-to-br from-blue-100 to-cyan-100 rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                    <p className="text-sm text-gray-600">6-Month Drift Trajectory</p>
                    <p className="text-xs text-gray-500">Total drift: 45.7 km</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="metadata" className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <Card className="bg-white/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle>Float Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Float ID:</span>
                    <span className="text-blue-800">{float.id}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">WMO Number:</span>
                    <span className="text-blue-800">2902734</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Deployment Date:</span>
                    <span className="text-blue-800">2023-01-15</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Platform Type:</span>
                    <span className="text-blue-800">APEX</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Country:</span>
                    <span className="text-blue-800">USA</span>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle>Sensor Configuration</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-600">CTD Sensor:</span>
                    <span className="text-blue-800">SBE41CP</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Oxygen Sensor:</span>
                    <span className="text-blue-800">Optode 4330</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">pH Sensor:</span>
                    <span className="text-blue-800">ISFET</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Max Depth:</span>
                    <span className="text-blue-800">2000m</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Cycle Period:</span>
                    <span className="text-blue-800">10 days</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}