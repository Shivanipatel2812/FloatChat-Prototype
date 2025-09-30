import React, { useState } from 'react';
import { WelcomeScreen } from './components/WelcomeScreen';
import { ChatDashboard } from './components/ChatDashboard';
import { AIChat } from './components/AIChat';
import { FloatDetails } from './components/FloatDetails';
import { ForecastAlerts } from './components/ForecastAlerts';
import { Collaboration } from './components/Collaboration';
import { UseCaseFlow } from './components/UseCaseFlow';
import { Toaster } from './components/ui/sonner';
import { ThemeProvider } from './contexts/ThemeContext';
import { LanguageProvider } from './contexts/LanguageContext';

export type Screen = 'welcome' | 'chat' | 'ai-chat' | 'float-details' | 'forecast' | 'collaboration' | 'use-case';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('welcome');
  const [selectedFloat, setSelectedFloat] = useState<any>(null);

  const renderScreen = () => {
    switch (currentScreen) {
      case 'welcome':
        return <WelcomeScreen onNavigate={setCurrentScreen} />;
      case 'chat':
        return <ChatDashboard onNavigate={setCurrentScreen} onFloatSelect={setSelectedFloat} />;
      case 'ai-chat':
        return <AIChat onNavigate={setCurrentScreen} />;
      case 'float-details':
        return <FloatDetails float={selectedFloat} onNavigate={setCurrentScreen} />;
      case 'forecast':
        return <ForecastAlerts onNavigate={setCurrentScreen} />;
      case 'collaboration':
        return <Collaboration onNavigate={setCurrentScreen} />;
      case 'use-case':
        return <UseCaseFlow onNavigate={setCurrentScreen} />;
      default:
        return <WelcomeScreen onNavigate={setCurrentScreen} />;
    }
  };

  return (
    <ThemeProvider>
      <LanguageProvider>
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-cyan-50 to-blue-100 dark:bg-gradient-to-b dark:from-[#001a2e] dark:via-[#000a14] dark:to-[#000000]">
          {renderScreen()}
          <Toaster />
        </div>
      </LanguageProvider>
    </ThemeProvider>
  );
}