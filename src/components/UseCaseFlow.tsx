import React from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { ArrowLeft, ArrowRight, Database, Brain, BarChart3, MessageCircle, User, Waves } from 'lucide-react';
import { Screen } from '../App';

interface UseCaseFlowProps {
  onNavigate: (screen: Screen) => void;
}

export function UseCaseFlow({ onNavigate }: UseCaseFlowProps) {
  const flowSteps = [
    {
      id: 1,
      title: "User Query",
      icon: <User className="w-8 h-8 text-blue-600" />,
      description: "Researcher asks natural language question about ocean data",
      example: '"Show me salinity profiles near the equator in March 2023"',
      color: "bg-blue-50 border-blue-200"
    },
    {
      id: 2,
      title: "AI Chatbot",
      icon: <MessageCircle className="w-8 h-8 text-green-600" />,
      description: "FloatChat AI processes and understands the query intent",
      example: "Identifies: location (equator), parameter (salinity), time (March 2023)",
      color: "bg-green-50 border-green-200"
    },
    {
      id: 3,
      title: "Query Engine",
      icon: <Brain className="w-8 h-8 text-purple-600" />,
      description: "Converts natural language to structured database queries",
      example: "SQL: SELECT * FROM profiles WHERE lat BETWEEN -5 AND 5 AND date = '2023-03'",
      color: "bg-purple-50 border-purple-200"
    },
    {
      id: 4,
      title: "Data Sources",
      icon: <Database className="w-8 h-8 text-orange-600" />,
      description: "Retrieves data from PostgreSQL and vector databases",
      example: "ARGO profiles + metadata from distributed data centers",
      color: "bg-orange-50 border-orange-200"
    },
    {
      id: 5,
      title: "Data Processor",
      icon: <BarChart3 className="w-8 h-8 text-cyan-600" />,
      description: "Processes, filters, and prepares data for visualization",
      example: "Quality control, interpolation, statistical analysis",
      color: "bg-cyan-50 border-cyan-200"
    },
    {
      id: 6,
      title: "Visualization",
      icon: <Waves className="w-8 h-8 text-teal-600" />,
      description: "Creates interactive maps, charts, and data displays",
      example: "Map with float locations + depth-salinity profile plots",
      color: "bg-teal-50 border-teal-200"
    }
  ];

  const useCases = [
    {
      title: "Climate Research",
      description: "Track long-term ocean trends and climate indicators",
      queries: [
        "Show temperature anomalies in the North Atlantic over 10 years",
        "Compare current El Niño patterns with historical data",
        "Identify areas of rapid ocean warming"
      ]
    },
    {
      title: "Marine Biology",
      description: "Study ocean conditions affecting marine ecosystems",
      queries: [
        "Find low-oxygen zones that impact fish populations",
        "Track pH changes affecting coral reef systems",
        "Locate upwelling areas with high nutrient concentrations"
      ]
    },
    {
      title: "Operational Oceanography",
      description: "Real-time monitoring for maritime operations",
      queries: [
        "Current conditions along shipping route 35°N 140°E",
        "Alert when temperature exceeds 28°C in fishing zones",
        "Forecast optimal conditions for offshore operations"
      ]
    },
    {
      title: "Education & Outreach",
      description: "Teach ocean science using real data",
      queries: [
        "Show how ocean temperature varies with depth",
        "Explain why the Mediterranean Sea is more salty",
        "Demonstrate global ocean circulation patterns"
      ]
    }
  ];

  const technicalFeatures = [
    {
      component: "Conversational AI",
      technology: "Large Language Models (LLMs)",
      purpose: "Natural language understanding and response generation"
    },
    {
      component: "Vector Database",
      technology: "FAISS / ChromaDB",
      purpose: "Semantic search for similar oceanographic patterns"
    },
    {
      component: "Time Series DB",
      technology: "PostgreSQL + TimescaleDB",
      purpose: "Efficient storage and querying of ocean measurements"
    },
    {
      component: "Visualization Engine",
      technology: "Plotly + Leaflet",
      purpose: "Interactive maps, charts, and scientific plots"
    },
    {
      component: "ML Pipeline",
      technology: "TensorFlow / PyTorch",
      purpose: "Anomaly detection and predictive modeling"
    },
    {
      component: "Real-time Updates",
      technology: "WebSocket + MQTT",
      purpose: "Live data ingestion from ARGO float networks"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-cyan-50 to-blue-100">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-cyan-200 p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button 
              variant="ghost" 
              onClick={() => onNavigate('welcome')}
              className="text-blue-700"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Welcome
            </Button>
            <div>
              <h1 className="text-2xl text-blue-800">How FloatChat Works</h1>
              <p className="text-blue-600">System architecture and use case examples</p>
            </div>
          </div>
          <Button 
            onClick={() => onNavigate('chat')}
            className="bg-gradient-to-r from-cyan-600 to-blue-600"
          >
            Try FloatChat
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>

      <div className="p-6 space-y-8">
        {/* System Flow Diagram */}
        <Card className="bg-white/80 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-center">FloatChat System Architecture</CardTitle>
            <p className="text-center text-gray-600">From user query to intelligent ocean data visualization</p>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {flowSteps.map((step, index) => (
                <div key={step.id} className="relative">
                  <Card className={`${step.color} border-2 h-full`}>
                    <CardContent className="p-4 text-center">
                      <div className="mb-3">{step.icon}</div>
                      <h3 className="text-sm mb-2">{step.title}</h3>
                      <p className="text-xs text-gray-600 mb-3">{step.description}</p>
                      <div className="bg-white/70 p-2 rounded text-xs italic">
                        {step.example}
                      </div>
                    </CardContent>
                  </Card>
                  {index < flowSteps.length - 1 && (
                    <div className="hidden lg:block absolute top-1/2 -right-2 transform -translate-y-1/2 z-10">
                      <ArrowRight className="w-4 h-4 text-gray-400" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Use Cases */}
        <Card className="bg-white/80 backdrop-blur-sm">
          <CardHeader>
            <CardTitle>Real-World Use Cases</CardTitle>
            <p className="text-gray-600">How different users leverage FloatChat for ocean research</p>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {useCases.map((useCase, index) => (
                <Card key={index} className="bg-gray-50">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg">{useCase.title}</CardTitle>
                    <p className="text-sm text-gray-600">{useCase.description}</p>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <h4 className="text-sm text-blue-700">Example Queries:</h4>
                      {useCase.queries.map((query, queryIndex) => (
                        <div key={queryIndex} className="bg-blue-50 p-2 rounded text-xs italic border-l-2 border-blue-300">
                          "{query}"
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Technical Architecture */}
        <Card className="bg-white/80 backdrop-blur-sm">
          <CardHeader>
            <CardTitle>Technical Components</CardTitle>
            <p className="text-gray-600">Core technologies powering the FloatChat platform</p>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {technicalFeatures.map((feature, index) => (
                <Card key={index} className="bg-gradient-to-br from-gray-50 to-gray-100 border border-gray-200">
                  <CardContent className="p-4">
                    <h4 className="text-sm mb-2">{feature.component}</h4>
                    <Badge variant="outline" className="mb-2 text-xs">
                      {feature.technology}
                    </Badge>
                    <p className="text-xs text-gray-600">{feature.purpose}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Data Flow Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card className="bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-lg">Data Sources</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm">ARGO Global Database</span>
                  <Badge variant="secondary">4000+ Floats</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">BGC-ARGO Network</span>
                  <Badge variant="secondary">500+ Bio Floats</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Real-time Streams</span>
                  <Badge variant="secondary">Live Updates</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Historical Archives</span>
                  <Badge variant="secondary">20+ Years</Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-lg">Key Features</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm">Natural language queries</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span className="text-sm">Real-time data visualization</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                  <span className="text-sm">Predictive analytics</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                  <span className="text-sm">Collaborative sharing</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-cyan-500 rounded-full"></div>
                  <span className="text-sm">Educational mode</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-teal-500 rounded-full"></div>
                  <span className="text-sm">Alert system</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Call to Action */}
        <Card className="bg-gradient-to-r from-cyan-100 to-blue-100 border-2 border-cyan-300">
          <CardContent className="p-8 text-center">
            <h3 className="text-xl mb-4 text-blue-800">Ready to Explore Ocean Data?</h3>
            <p className="text-blue-600 mb-6 max-w-2xl mx-auto">
              Experience the power of conversational AI for oceanographic research. 
              Start by asking questions about global ocean conditions, temperature trends, 
              or specific ARGO float measurements.
            </p>
            <div className="flex gap-4 justify-center">
              <Button 
                onClick={() => onNavigate('chat')}
                className="bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 text-white px-8 py-3"
              >
                Launch FloatChat
              </Button>
              <Button 
                variant="outline" 
                onClick={() => onNavigate('welcome')}
                className="border-cyan-300 text-cyan-700 hover:bg-cyan-50"
              >
                Learn More
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}