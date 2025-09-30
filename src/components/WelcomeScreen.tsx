import React from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Waves, MessageCircle, BarChart3, Globe, Brain, Users } from 'lucide-react';
import { Screen } from '../App';
import { ThemeLanguageControls } from './ThemeLanguageControls';
import { useLanguage } from '../contexts/LanguageContext';

interface WelcomeScreenProps {
  onNavigate: (screen: Screen) => void;
}

export function WelcomeScreen({ onNavigate }: WelcomeScreenProps) {
  const { t } = useLanguage();
  
  const features = [
    {
      icon: <MessageCircle className="w-6 h-6" />,
      title: "AI Conversational Interface",
      description: "Query ocean data using natural language"
    },
    {
      icon: <Globe className="w-6 h-6" />,
      title: "Global ARGO Network",
      description: "Access data from 4000+ autonomous floats worldwide"
    },
    {
      icon: <BarChart3 className="w-6 h-6" />,
      title: "Advanced Visualization",
      description: "Interactive maps, profiles, and trend analysis"
    },
    {
      icon: <Brain className="w-6 h-6" />,
      title: "Predictive Analytics",
      description: "AI-powered forecasting and what-if scenarios"
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Collaboration Tools",
      description: "Share insights and educate marine researchers"
    },
    {
      icon: <Waves className="w-6 h-6" />,
      title: "Real-time Data",
      description: "Live oceanographic measurements and alerts"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-cyan-50 to-blue-100 dark:bg-gradient-to-b dark:from-[#001a2e] dark:via-[#000a14] dark:to-[#000000] relative overflow-hidden">
      {/* Ocean wave background */}
      <div className="absolute inset-0 opacity-20 dark:opacity-10">
        <ImageWithFallback 
          src="https://images.unsplash.com/photo-1719754523363-68fb4cdb2053?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvY2VhbiUyMHVuZGVyd2F0ZXIlMjBibHVlfGVufDF8fHx8MTc1OTE3MzUwOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Ocean background"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Theme and Language Controls */}
      <div className="absolute top-6 right-6 z-20">
        <ThemeLanguageControls />
      </div>

      <div className="relative z-10 container mx-auto px-6 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-6">
            <div className="bg-gradient-to-r from-cyan-600 to-blue-600 dark:from-cyan-400 dark:to-blue-400 p-3 rounded-full mr-4 dark:shadow-lg dark:shadow-cyan-500/50">
              <Waves className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-5xl bg-gradient-to-r from-cyan-600 to-blue-600 dark:from-cyan-300 dark:to-blue-300 bg-clip-text text-transparent">
              {t('welcome.title')}
            </h1>
          </div>
          <p className="text-xl text-blue-700 dark:text-cyan-300 mb-4 max-w-3xl mx-auto">
            {t('welcome.subtitle')}
          </p>
          <div className="flex justify-center gap-2 mb-8">
            <Badge variant="secondary" className="bg-cyan-100 text-cyan-700">Oceanography</Badge>
            <Badge variant="secondary" className="bg-blue-100 text-blue-700">AI Assistant</Badge>
            <Badge variant="secondary" className="bg-teal-100 text-teal-700">Data Visualization</Badge>
          </div>
        </div>

        {/* Main CTA */}
        <div className="text-center mb-16">
          <Card className="max-w-2xl mx-auto bg-white/80 dark:bg-[#001a2e]/80 backdrop-blur-sm border-2 border-cyan-200 dark:border-cyan-500/30 dark:shadow-lg dark:shadow-cyan-500/20">
            <CardContent className="p-8">
              <h2 className="text-2xl mb-4 text-blue-800 dark:text-cyan-300">Explore Ocean Data Like Never Before</h2>
              <p className="text-blue-600 dark:text-cyan-400 mb-6">
                Chat with our AI assistant to discover insights from the world's largest network of autonomous ocean monitoring floats.
              </p>
              <div className="flex gap-4 justify-center">
                <Button 
                  onClick={() => onNavigate('chat')}
                  className="bg-gradient-to-r from-cyan-600 to-blue-600 dark:from-cyan-500 dark:to-blue-500 hover:from-cyan-700 hover:to-blue-700 text-white px-8 py-3 dark:shadow-lg dark:shadow-cyan-500/50"
                >
                  {t('welcome.explore')}
                </Button>
                <Button 
                  variant="outline" 
                  onClick={() => onNavigate('use-case')}
                  className="border-cyan-300 dark:border-cyan-500 text-cyan-700 dark:text-cyan-300 hover:bg-cyan-50 dark:hover:bg-cyan-900/20"
                >
                  {t('welcome.useCases')}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {features.map((feature, index) => (
            <Card key={index} className="bg-white/70 dark:bg-[#001a2e]/70 backdrop-blur-sm border border-cyan-200 dark:border-cyan-500/30 hover:bg-white/80 dark:hover:bg-[#001a2e]/80 transition-all duration-300 dark:shadow-lg dark:shadow-cyan-500/10">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-gradient-to-r from-cyan-500 to-blue-500 dark:from-cyan-400 dark:to-blue-400 rounded-lg text-white dark:shadow-lg dark:shadow-cyan-500/50">
                    {feature.icon}
                  </div>
                  <CardTitle className="text-lg text-blue-800 dark:text-cyan-300">{feature.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-blue-600 dark:text-cyan-400">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Quick Demo */}
        <Card className="bg-white/80 backdrop-blur-sm border-2 border-cyan-200">
          <CardHeader>
            <CardTitle className="text-center text-blue-800">Sample Queries You Can Ask</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-gradient-to-r from-cyan-50 to-blue-50 p-4 rounded-lg border border-cyan-200">
                <p className="text-blue-700 italic">"Show me salinity profiles near the equator in March 2023"</p>
              </div>
              <div className="bg-gradient-to-r from-cyan-50 to-blue-50 p-4 rounded-lg border border-cyan-200">
                <p className="text-blue-700 italic">"Compare BGC parameters in the Arabian Sea for the last 6 months"</p>
              </div>
              <div className="bg-gradient-to-r from-cyan-50 to-blue-50 p-4 rounded-lg border border-cyan-200">
                <p className="text-blue-700 italic">"What are the nearest ARGO floats to latitude 35°N, longitude 140°E?"</p>
              </div>
              <div className="bg-gradient-to-r from-cyan-50 to-blue-50 p-4 rounded-lg border border-cyan-200">
                <p className="text-blue-700 italic">"Alert me when oxygen levels drop below 2 mg/L in the Gulf of Mexico"</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Footer */}
        <div className="text-center mt-12">
          <p className="text-blue-600">
            Powered by ARGO Global Ocean Observing System • Built for Marine Researchers & Educators
          </p>
        </div>
      </div>
    </div>
  );
}