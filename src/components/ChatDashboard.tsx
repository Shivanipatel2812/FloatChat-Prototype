import React, { useState, useRef, useEffect } from 'react';
import { toast } from 'sonner@2.0.3';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { ScrollArea } from './ui/scroll-area';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Analytics } from './Analytics';
import { DataExport } from './DataExport';
import { HelpDialog } from './HelpDialog';
import { ThemeLanguageControls } from './ThemeLanguageControls';
import { useLanguage } from '../contexts/LanguageContext';
import { 
  Send, 
  Mic, 
  MicOff, 
  Globe, 
  Map, 
  BarChart3, 
  Settings, 
  ArrowLeft,
  MapPin,
  Waves,
  Thermometer,
  Droplets,
  Wind,
  Search,
  Filter,
  Download,
  MessageCircle,
  X
} from 'lucide-react';
import { Screen } from '../App';

interface ChatDashboardProps {
  onNavigate: (screen: Screen) => void;
  onFloatSelect: (float: any) => void;
}

interface Message {
  id: string;
  type: 'user' | 'ai';
  content: string;
  timestamp: Date;
}

interface ArgoFloat {
  id: string;
  lat: number;
  lng: number;
  status: 'active' | 'inactive';
  lastUpdate: string;
  temperature: number;
  salinity: number;
  depth: number;
}

export function ChatDashboard({ onNavigate, onFloatSelect }: ChatDashboardProps) {
  const { t } = useLanguage();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'ai',
      content: "Hello! I'm your ARGO Ocean Data Assistant. I can help you explore oceanographic data from thousands of autonomous floats worldwide. What would you like to discover today?",
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [mapView, setMapView] = useState<'2d' | '3d'>('2d');
  const [searchFilter, setSearchFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'inactive'>('all');
  const [isChatOpen, setIsChatOpen] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const mockFloats: ArgoFloat[] = [
    { id: 'ARG001', lat: 35.5, lng: -65.2, status: 'active', lastUpdate: '2 hours ago', temperature: 18.5, salinity: 35.2, depth: 500 },
    { id: 'ARG002', lat: 22.1, lng: -158.0, status: 'active', lastUpdate: '4 hours ago', temperature: 24.1, salinity: 34.8, depth: 750 },
    { id: 'ARG003', lat: -12.3, lng: 45.7, status: 'inactive', lastUpdate: '2 days ago', temperature: 26.8, salinity: 35.1, depth: 300 },
    { id: 'ARG004', lat: 55.2, lng: 15.8, status: 'active', lastUpdate: '1 hour ago', temperature: 12.3, salinity: 34.9, depth: 600 },
    { id: 'ARG005', lat: -35.4, lng: 175.2, status: 'active', lastUpdate: '3 hours ago', temperature: 15.7, salinity: 34.7, depth: 800 }
  ];

  const exampleQueries = [
    "Show me salinity profiles near the equator in March 2023",
    "Compare BGC parameters in the Arabian Sea for the last 6 months",
    "What are the nearest ARGO floats to this location?",
    "Find temperature anomalies in the North Atlantic",
    "Show oxygen levels in the Mediterranean Sea"
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: inputValue,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');

    // Simulate AI response
    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        type: 'ai',
        content: getAIResponse(inputValue),
        timestamp: new Date()
      };
      setMessages(prev => [...prev, aiResponse]);
    }, 1000);
  };

  const getAIResponse = (query: string): string => {
    const lowerQuery = query.toLowerCase();
    
    if (lowerQuery.includes('salinity') || lowerQuery.includes('temperature')) {
      return "I found 23 ARGO floats with relevant data. The map shows current positions, and I've highlighted areas with interesting temperature/salinity patterns. Would you like me to show detailed profiles for any specific region?";
    } else if (lowerQuery.includes('oxygen') || lowerQuery.includes('bgc')) {
      return "Based on BGC-ARGO data, I've identified 8 floats with biogeochemical sensors in your area of interest. The oxygen levels show a seasonal pattern with some concerning low-oxygen zones. Shall I create a detailed analysis?";
    } else if (lowerQuery.includes('location') || lowerQuery.includes('nearest')) {
      return "I found 5 active ARGO floats within 200km of your specified coordinates. Float ARG001 is the closest at 45km northeast. Click on any float marker to see detailed measurements.";
    } else {
      return "I've analyzed the available ARGO data for your query. The visualization has been updated to show relevant floats and measurements. You can click on individual floats for detailed profiles or ask me for specific insights.";
    }
  };

  const handleFloatClick = (float: ArgoFloat) => {
    onFloatSelect(float);
    onNavigate('float-details');
  };

  const handleExampleQuery = (query: string) => {
    setInputValue(query);
  };

  const filteredFloats = mockFloats.filter(float => {
    const matchesSearch = searchFilter === '' || 
      float.id.toLowerCase().includes(searchFilter.toLowerCase());
    const matchesStatus = statusFilter === 'all' || float.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const toggleRecording = () => {
    setIsRecording(!isRecording);
    if (!isRecording) {
      toast.info('Voice recording started', {
        description: 'Speak your query clearly...'
      });
    } else {
      toast.success('Voice recording stopped', {
        description: 'Processing your voice query...'
      });
    }
  };

  const handleFloatExport = () => {
    toast.success(`Exporting ${filteredFloats.length} float records`, {
      description: 'Preparing CSV download...'
    });
  };

  return (
    <div className="h-screen bg-gradient-to-br from-blue-50 via-cyan-50 to-blue-100 dark:bg-gradient-to-b dark:from-[#001a2e] dark:via-[#000a14] dark:to-[#000000] flex relative">
      {/* Left Sidebar - Chat Panel */}
      {isChatOpen && (
        <div className="w-80 bg-white/90 backdrop-blur-sm border-r border-cyan-200 flex flex-col shadow-xl z-10">
        {/* Chat Header */}
        <div className="p-4 border-b border-cyan-200 bg-gradient-to-r from-cyan-600 to-blue-600 text-white">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Waves className="w-5 h-5" />
              <h2>FloatChat AI</h2>
            </div>
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => setIsChatOpen(false)}
              className="text-white hover:bg-white/20"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Example Queries */}
        <div className="p-4 border-b border-cyan-200">
          <h3 className="text-sm text-blue-700 mb-2">Try asking:</h3>
          <div className="space-y-2">
            {exampleQueries.slice(0, 3).map((query, index) => (
              <Button
                key={index}
                variant="ghost"
                size="sm"
                className="text-xs text-left text-blue-600 hover:bg-cyan-50 w-full justify-start h-auto p-2"
                onClick={() => handleExampleQuery(query)}
              >
                "{query}"
              </Button>
            ))}
          </div>
        </div>

        {/* Messages */}
        <ScrollArea className="flex-1 p-4">
          <div className="space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] p-3 rounded-lg ${
                    message.type === 'user'
                      ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white'
                      : 'bg-gray-100 text-gray-800'
                  }`}
                >
                  <p className="text-sm">{message.content}</p>
                  <p className="text-xs opacity-70 mt-1">
                    {message.timestamp.toLocaleTimeString()}
                  </p>
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>
        </ScrollArea>

        {/* Input Area */}
        <div className="p-4 border-t border-cyan-200">
          <div className="flex gap-2">
            <Input
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Ask about ocean data..."
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              className="flex-1"
            />
            <Button
              size="sm"
              onClick={toggleRecording}
              variant={isRecording ? "destructive" : "outline"}
            >
              {isRecording ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
            </Button>
            <Button size="sm" onClick={handleSendMessage}>
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </div>
        </div>
      )}

      {/* Floating Chat Button */}
      {!isChatOpen && (
        <Button
          onClick={() => onNavigate('ai-chat')}
          className="fixed bottom-8 right-8 h-14 px-6 rounded-full shadow-2xl bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 text-white z-50 flex items-center gap-3"
        >
          <MessageCircle className="w-5 h-5" />
          <span>{t('chat.buttonText')}</span>
        </Button>
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col">
        {/* Top Navigation */}
        <div className="bg-white/80 dark:bg-[#001a2e]/90 backdrop-blur-sm border-b border-cyan-200 dark:border-cyan-500/30 p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={() => onNavigate('welcome')}
                className="text-blue-700 dark:text-cyan-300 hover:bg-cyan-50 dark:hover:bg-cyan-900/20"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                {t('dashboard.back')}
              </Button>
              <h1 className="text-xl text-blue-800 dark:text-cyan-300">{t('dashboard.title')}</h1>
            </div>
            <div className="flex items-center gap-4">
              <Badge variant="secondary" className="bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300">
                4,127 {t('dashboard.activeFloats')}
              </Badge>
              <Button
                variant="outline"
                onClick={() => onNavigate('forecast')}
                className="border-cyan-300 dark:border-cyan-500/50 text-cyan-700 dark:text-cyan-300"
              >
                {t('dashboard.forecasts')}
              </Button>
              <Button
                variant="outline"
                onClick={() => onNavigate('collaboration')}
                className="border-cyan-300 dark:border-cyan-500/50 text-cyan-700 dark:text-cyan-300"
              >
                {t('dashboard.collaboration')}
              </Button>
              <ThemeLanguageControls />
              <HelpDialog />
            </div>
          </div>
        </div>

        {/* Main Dashboard */}
        <div className="flex-1 p-6 overflow-auto">
          <Tabs defaultValue="map" className="space-y-4">
            <TabsList className="grid w-full grid-cols-4 mb-4">
              <TabsTrigger value="map" className="flex items-center gap-2">
                <Globe className="w-4 h-4" />
                World Map
              </TabsTrigger>
              <TabsTrigger value="analytics" className="flex items-center gap-2">
                <BarChart3 className="w-4 h-4" />
                Analytics
              </TabsTrigger>
              <TabsTrigger value="floats" className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                Float Status
              </TabsTrigger>
              <TabsTrigger value="export" className="flex items-center gap-2">
                <Download className="w-4 h-4" />
                Data Export
              </TabsTrigger>
            </TabsList>

            <TabsContent value="map" className="h-full">
              <Card className="h-full bg-white/80 backdrop-blur-sm">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle>Global ARGO Float Network</CardTitle>
                  <div className="flex gap-2">
                    <Button
                      variant={mapView === '2d' ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setMapView('2d')}
                    >
                      <Map className="w-4 h-4 mr-1" />
                      2D
                    </Button>
                    <Button
                      variant={mapView === '3d' ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setMapView('3d')}
                    >
                      <Globe className="w-4 h-4 mr-1" />
                      3D
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="h-full relative">
                  <div className="h-full bg-gradient-to-br from-blue-200 to-cyan-200 rounded-lg relative overflow-hidden">
                    <ImageWithFallback
                      src="https://images.unsplash.com/photo-1713098965471-d324f294a71d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b3JsZCUyMG9jZWFuJTIwbWFwJTIwc2F0ZWxsaXRlfGVufDF8fHx8MTc1OTE3MzUxMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                      alt="World ocean map"
                      className="w-full h-full object-cover opacity-60"
                    />
                    
                    {/* Float markers */}
                    {mockFloats.map((float) => (
                      <div
                        key={float.id}
                        className={`absolute w-3 h-3 rounded-full cursor-pointer transform -translate-x-1/2 -translate-y-1/2 transition-all duration-300 hover:scale-150 ${
                          float.status === 'active' 
                            ? 'bg-green-500 animate-pulse shadow-lg shadow-green-300' 
                            : 'bg-red-500 shadow-lg shadow-red-300'
                        }`}
                        style={{
                          left: `${((float.lng + 180) / 360) * 100}%`,
                          top: `${((90 - float.lat) / 180) * 100}%`
                        }}
                        onClick={() => handleFloatClick(float)}
                        title={`${float.id} - ${float.status}`}
                      />
                    ))}

                    {/* Legend */}
                    <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm p-3 rounded-lg">
                      <div className="flex items-center gap-4 text-sm">
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                          <span>Active Float</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                          <span>Inactive Float</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="analytics">
              <Analytics />
            </TabsContent>

            <TabsContent value="export">
              <DataExport />
            </TabsContent>

            <TabsContent value="floats">
              <Card className="h-full bg-white/80 backdrop-blur-sm">
                <CardHeader>
                  <div className="flex justify-between items-center">
                    <CardTitle>Active ARGO Floats</CardTitle>
                    <div className="flex gap-2">
                      <div className="relative">
                        <Search className="absolute left-2 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <Input
                          placeholder="Search floats..."
                          value={searchFilter}
                          onChange={(e) => setSearchFilter(e.target.value)}
                          className="pl-8 w-48"
                        />
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setStatusFilter(statusFilter === 'all' ? 'active' : statusFilter === 'active' ? 'inactive' : 'all')}
                      >
                        <Filter className="w-4 h-4 mr-1" />
                        {statusFilter === 'all' ? 'All' : statusFilter === 'active' ? 'Active' : 'Inactive'}
                      </Button>
                      <Button variant="outline" size="sm" onClick={handleFloatExport}>
                        <Download className="w-4 h-4 mr-1" />
                        Export
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <ScrollArea className="h-96">
                    <div className="space-y-2">
                      {filteredFloats.map((float) => (
                        <Card 
                          key={float.id} 
                          className="p-3 cursor-pointer hover:bg-cyan-50 transition-colors"
                          onClick={() => handleFloatClick(float)}
                        >
                          <div className="flex justify-between items-center">
                            <div>
                              <div className="flex items-center gap-2">
                                <Badge 
                                  variant={float.status === 'active' ? 'default' : 'secondary'}
                                  className={float.status === 'active' ? 'bg-green-500' : ''}
                                >
                                  {float.id}
                                </Badge>
                                <span className="text-sm text-gray-600">{float.lastUpdate}</span>
                              </div>
                              <div className="text-sm text-gray-500 mt-1">
                                {float.lat.toFixed(2)}°, {float.lng.toFixed(2)}°
                              </div>
                            </div>
                            <div className="text-right text-sm">
                              <div>Temp: {float.temperature}°C</div>
                              <div>Salinity: {float.salinity} PSU</div>
                              <div>Depth: {float.depth}m</div>
                            </div>
                          </div>
                        </Card>
                      ))}
                    </div>
                  </ScrollArea>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}