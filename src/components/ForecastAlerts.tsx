import React, { useState } from 'react';
import { toast } from 'sonner@2.0.3';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Switch } from './ui/switch';
import { Textarea } from './ui/textarea';
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';
import { 
  ArrowLeft, 
  TrendingUp, 
  AlertTriangle, 
  Bell, 
  Settings, 
  Plus,
  Trash2,
  Clock,
  MapPin,
  Thermometer,
  Droplets,
  Wind
} from 'lucide-react';
import { Screen } from '../App';

interface ForecastAlertsProps {
  onNavigate: (screen: Screen) => void;
}

interface Alert {
  id: string;
  name: string;
  type: 'temperature' | 'salinity' | 'oxygen' | 'ph';
  condition: 'above' | 'below' | 'range';
  value: number;
  location: string;
  active: boolean;
  lastTriggered?: string;
}

export function ForecastAlerts({ onNavigate }: ForecastAlertsProps) {
  const [alerts, setAlerts] = useState<Alert[]>([
    {
      id: '1',
      name: 'High Temperature Alert - Arabian Sea',
      type: 'temperature',
      condition: 'above',
      value: 30,
      location: 'Arabian Sea',
      active: true,
      lastTriggered: '2 days ago'
    },
    {
      id: '2',
      name: 'Low Oxygen - Gulf of Mexico',
      type: 'oxygen',
      condition: 'below',
      value: 2,
      location: 'Gulf of Mexico',
      active: true,
      lastTriggered: '1 week ago'
    },
    {
      id: '3',
      name: 'Salinity Anomaly - North Atlantic',
      type: 'salinity',
      condition: 'above',
      value: 37,
      location: 'North Atlantic',
      active: false
    }
  ]);

  const [newAlert, setNewAlert] = useState({
    name: '',
    type: 'temperature' as Alert['type'],
    condition: 'above' as Alert['condition'],
    value: '',
    location: ''
  });

  const forecasts = [
    {
      region: 'North Atlantic',
      parameter: 'Temperature',
      current: 18.5,
      forecast: 19.2,
      trend: 'increasing',
      confidence: 85
    },
    {
      region: 'Pacific Equatorial',
      parameter: 'Salinity',
      current: 34.8,
      forecast: 34.6,
      trend: 'decreasing',
      confidence: 78
    },
    {
      region: 'Mediterranean Sea',
      parameter: 'Oxygen',
      current: 4.2,
      forecast: 3.9,
      trend: 'decreasing',
      confidence: 92
    },
    {
      region: 'Southern Ocean',
      parameter: 'pH',
      current: 8.1,
      forecast: 8.0,
      trend: 'decreasing',
      confidence: 73
    }
  ];

  const whatIfScenarios = [
    {
      scenario: "Temperature +2°C at 500m depth",
      impact: "Reduced oxygen solubility, potential fish migration",
      probability: "Medium (35%)"
    },
    {
      scenario: "Salinity +1 PSU in Arabian Sea",
      impact: "Altered water density, changed circulation patterns",
      probability: "Low (15%)"
    },
    {
      scenario: "pH decrease of 0.2 units",
      impact: "Ocean acidification effects on marine life",
      probability: "High (65%)"
    }
  ];

  const forecastTimeSeriesData = [
    { month: 'Jan', actual: 18.2, forecast: 18.3, confidence: [17.8, 18.8] },
    { month: 'Feb', actual: 18.5, forecast: 18.6, confidence: [18.1, 19.1] },
    { month: 'Mar', actual: 19.1, forecast: 19.0, confidence: [18.5, 19.5] },
    { month: 'Apr', actual: 19.8, forecast: 19.7, confidence: [19.2, 20.2] },
    { month: 'May', actual: null, forecast: 20.4, confidence: [19.8, 21.0] },
    { month: 'Jun', actual: null, forecast: 21.2, confidence: [20.5, 21.9] },
    { month: 'Jul', actual: null, forecast: 22.0, confidence: [21.2, 22.8] }
  ];

  const salinityForecastData = [
    { month: 'Jan', pacific: 34.5, atlantic: 35.8, forecast_pacific: 34.5, forecast_atlantic: 35.8 },
    { month: 'Feb', pacific: 34.6, atlantic: 35.9, forecast_pacific: 34.6, forecast_atlantic: 35.9 },
    { month: 'Mar', pacific: 34.4, atlantic: 35.7, forecast_pacific: 34.4, forecast_atlantic: 35.7 },
    { month: 'Apr', pacific: 34.3, atlantic: 35.6, forecast_pacific: 34.3, forecast_atlantic: 35.6 },
    { month: 'May', pacific: null, atlantic: null, forecast_pacific: 34.2, forecast_atlantic: 35.5 },
    { month: 'Jun', pacific: null, atlantic: null, forecast_pacific: 34.1, forecast_atlantic: 35.4 },
    { month: 'Jul', pacific: null, atlantic: null, forecast_pacific: 34.0, forecast_atlantic: 35.3 }
  ];

  const addAlert = () => {
    if (!newAlert.name || !newAlert.value || !newAlert.location) {
      toast.error('Missing required fields', {
        description: 'Please fill in all alert details'
      });
      return;
    }

    const alert: Alert = {
      id: Date.now().toString(),
      name: newAlert.name,
      type: newAlert.type,
      condition: newAlert.condition,
      value: parseFloat(newAlert.value),
      location: newAlert.location,
      active: true
    };

    setAlerts(prev => [...prev, alert]);
    toast.success('Alert created successfully!', {
      description: `Monitoring ${newAlert.type} in ${newAlert.location}`
    });
    setNewAlert({
      name: '',
      type: 'temperature',
      condition: 'above',
      value: '',
      location: ''
    });
  };

  const toggleAlert = (id: string) => {
    const alert = alerts.find(a => a.id === id);
    setAlerts(prev => prev.map(alert => 
      alert.id === id ? { ...alert, active: !alert.active } : alert
    ));
    toast.info(`Alert ${alert?.active ? 'disabled' : 'enabled'}`, {
      description: alert?.name
    });
  };

  const deleteAlert = (id: string) => {
    const alert = alerts.find(a => a.id === id);
    setAlerts(prev => prev.filter(alert => alert.id !== id));
    toast.success('Alert deleted', {
      description: alert?.name
    });
  };

  const getParameterIcon = (type: string) => {
    switch (type) {
      case 'temperature': return <Thermometer className="w-4 h-4 text-red-500" />;
      case 'salinity': return <Droplets className="w-4 h-4 text-blue-500" />;
      case 'oxygen': return <Wind className="w-4 h-4 text-green-500" />;
      default: return <Settings className="w-4 h-4 text-gray-500" />;
    }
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
              <h1 className="text-2xl text-blue-800">Forecasts & Alerts</h1>
              <p className="text-blue-600">Predictive analytics and monitoring system</p>
            </div>
          </div>
          <Badge variant="secondary" className="bg-blue-100 text-blue-700">
            {alerts.filter(a => a.active).length} Active Alerts
          </Badge>
        </div>
      </div>

      <div className="p-6">
        <Tabs defaultValue="forecasts" className="space-y-4">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="forecasts" className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4" />
              Forecasts
            </TabsTrigger>
            <TabsTrigger value="alerts" className="flex items-center gap-2">
              <Bell className="w-4 h-4" />
              Alert Management
            </TabsTrigger>
            <TabsTrigger value="whatif" className="flex items-center gap-2">
              <AlertTriangle className="w-4 h-4" />
              What-If Scenarios
            </TabsTrigger>
          </TabsList>

          <TabsContent value="forecasts" className="space-y-4">
            {/* Forecast Overview */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              {forecasts.map((forecast, index) => (
                <Card key={index} className="bg-white/80 backdrop-blur-sm">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm flex items-center gap-2">
                      {getParameterIcon(forecast.parameter.toLowerCase())}
                      {forecast.region}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-xs text-gray-600">Current</span>
                        <span className="text-sm">{forecast.current}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-xs text-gray-600">Forecast</span>
                        <span className={`text-sm ${
                          forecast.trend === 'increasing' ? 'text-red-600' : 'text-blue-600'
                        }`}>
                          {forecast.forecast}
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-xs text-gray-600">Confidence</span>
                        <Badge variant="secondary">{forecast.confidence}%</Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Detailed Forecast Charts */}
            <div className="grid grid-cols-2 gap-4">
              <Card className="bg-white/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-blue-600" />
                    90-Day Temperature Forecast
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={250}>
                    <LineChart data={forecastTimeSeriesData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                      <XAxis dataKey="month" />
                      <YAxis label={{ value: 'Temperature (°C)', angle: -90, position: 'insideLeft' }} />
                      <Tooltip />
                      <Legend />
                      <Line type="monotone" dataKey="actual" stroke="#0277bd" strokeWidth={3} name="Actual" dot={{ fill: '#0277bd', r: 5 }} />
                      <Line type="monotone" dataKey="forecast" stroke="#d32f2f" strokeWidth={2} strokeDasharray="5 5" name="Forecast" dot={{ fill: '#d32f2f', r: 4 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card className="bg-white/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Droplets className="w-5 h-5 text-cyan-600" />
                    Salinity Predictions by Basin
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={250}>
                    <AreaChart data={salinityForecastData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                      <XAxis dataKey="month" />
                      <YAxis label={{ value: 'Salinity (PSU)', angle: -90, position: 'insideLeft' }} />
                      <Tooltip />
                      <Legend />
                      <Area type="monotone" dataKey="pacific" stroke="#4fc3f7" fill="#4fc3f7" fillOpacity={0.6} name="Pacific (Actual)" />
                      <Area type="monotone" dataKey="atlantic" stroke="#0277bd" fill="#0277bd" fillOpacity={0.6} name="Atlantic (Actual)" />
                      <Line type="monotone" dataKey="forecast_pacific" stroke="#f57c00" strokeWidth={2} strokeDasharray="5 5" name="Pacific (Forecast)" dot={false} />
                      <Line type="monotone" dataKey="forecast_atlantic" stroke="#d32f2f" strokeWidth={2} strokeDasharray="5 5" name="Atlantic (Forecast)" dot={false} />
                    </AreaChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            {/* AI Insights */}
            <Card className="bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle>AI-Generated Insights</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="bg-blue-50 p-3 rounded-lg border-l-4 border-blue-500">
                    <p className="text-sm text-blue-800">
                      <strong>El Niño Pattern Detected:</strong> Sea surface temperatures in the Pacific 
                      are showing early signs of El Niño development, which could impact global weather patterns.
                    </p>
                  </div>
                  <div className="bg-orange-50 p-3 rounded-lg border-l-4 border-orange-500">
                    <p className="text-sm text-orange-800">
                      <strong>Arctic Ice Melt Acceleration:</strong> Temperature increases in Arctic waters 
                      are 2.5°C above historical averages, accelerating ice melt rates.
                    </p>
                  </div>
                  <div className="bg-green-50 p-3 rounded-lg border-l-4 border-green-500">
                    <p className="text-sm text-green-800">
                      <strong>Ocean Circulation Strengthening:</strong> The Atlantic Meridional Overturning 
                      Circulation shows signs of strengthening after recent weakening trends.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="alerts" className="space-y-4">
            {/* Create New Alert */}
            <Card className="bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Plus className="w-5 h-5" />
                  Create New Alert
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="alert-name">Alert Name</Label>
                    <Input
                      id="alert-name"
                      value={newAlert.name}
                      onChange={(e) => setNewAlert(prev => ({ ...prev, name: e.target.value }))}
                      placeholder="e.g., High Temperature Alert"
                    />
                  </div>
                  <div>
                    <Label htmlFor="alert-location">Location</Label>
                    <Input
                      id="alert-location"
                      value={newAlert.location}
                      onChange={(e) => setNewAlert(prev => ({ ...prev, location: e.target.value }))}
                      placeholder="e.g., Arabian Sea"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <Label htmlFor="alert-type">Parameter</Label>
                    <Select 
                      value={newAlert.type} 
                      onValueChange={(value: Alert['type']) => setNewAlert(prev => ({ ...prev, type: value }))}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="temperature">Temperature</SelectItem>
                        <SelectItem value="salinity">Salinity</SelectItem>
                        <SelectItem value="oxygen">Oxygen</SelectItem>
                        <SelectItem value="ph">pH</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="alert-condition">Condition</Label>
                    <Select 
                      value={newAlert.condition} 
                      onValueChange={(value: Alert['condition']) => setNewAlert(prev => ({ ...prev, condition: value }))}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="above">Above</SelectItem>
                        <SelectItem value="below">Below</SelectItem>
                        <SelectItem value="range">Outside Range</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="alert-value">Threshold Value</Label>
                    <Input
                      id="alert-value"
                      type="number"
                      value={newAlert.value}
                      onChange={(e) => setNewAlert(prev => ({ ...prev, value: e.target.value }))}
                      placeholder="0"
                    />
                  </div>
                </div>
                <Button onClick={addAlert} className="bg-gradient-to-r from-cyan-600 to-blue-600">
                  <Plus className="w-4 h-4 mr-2" />
                  Create Alert
                </Button>
              </CardContent>
            </Card>

            {/* Active Alerts */}
            <Card className="bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bell className="w-5 h-5" />
                  Alert Management
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {alerts.map((alert) => (
                    <div key={alert.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center gap-3">
                        {getParameterIcon(alert.type)}
                        <div>
                          <h4 className="text-sm">{alert.name}</h4>
                          <p className="text-xs text-gray-600">
                            {alert.type} {alert.condition} {alert.value} in {alert.location}
                          </p>
                          {alert.lastTriggered && (
                            <p className="text-xs text-orange-600 flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              Last triggered: {alert.lastTriggered}
                            </p>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Switch 
                          checked={alert.active}
                          onCheckedChange={() => toggleAlert(alert.id)}
                        />
                        <Button 
                          variant="ghost" 
                          size="sm"
                          onClick={() => deleteAlert(alert.id)}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="whatif" className="space-y-4">
            {/* What-If Simulator */}
            <Card className="bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5" />
                  What-If Scenario Simulator
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="scenario-parameter">Parameter</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select parameter" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="temperature">Temperature</SelectItem>
                        <SelectItem value="salinity">Salinity</SelectItem>
                        <SelectItem value="ph">pH</SelectItem>
                        <SelectItem value="co2">CO2 Levels</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="scenario-change">Change Amount</Label>
                    <Input placeholder="e.g., +2°C, -0.5 pH units" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="scenario-location">Location</Label>
                    <Input placeholder="e.g., Arabian Sea, Global" />
                  </div>
                  <div>
                    <Label htmlFor="scenario-depth">Depth Range</Label>
                    <Input placeholder="e.g., 0-500m, Surface" />
                  </div>
                </div>
                <div>
                  <Label htmlFor="scenario-description">Scenario Description</Label>
                  <Textarea 
                    placeholder="Describe the scenario you want to simulate..."
                    className="h-20"
                  />
                </div>
                <Button className="bg-gradient-to-r from-orange-500 to-red-500">
                  Run Simulation
                </Button>
              </CardContent>
            </Card>

            {/* Pre-defined Scenarios */}
            <Card className="bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle>Common Climate Scenarios</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {whatIfScenarios.map((scenario, index) => (
                    <div key={index} className="p-4 bg-gray-50 rounded-lg">
                      <h4 className="text-sm mb-2">{scenario.scenario}</h4>
                      <p className="text-xs text-gray-600 mb-2">{scenario.impact}</p>
                      <div className="flex justify-between items-center">
                        <Badge 
                          variant={
                            scenario.probability.includes('High') ? 'destructive' :
                            scenario.probability.includes('Medium') ? 'secondary' : 'default'
                          }
                        >
                          {scenario.probability}
                        </Badge>
                        <Button variant="outline" size="sm">
                          Explore Scenario
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}