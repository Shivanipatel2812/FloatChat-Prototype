import React, { useState, useRef, useEffect } from 'react';
import { toast } from 'sonner@2.0.3';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { ScrollArea } from './ui/scroll-area';
import { ThemeLanguageControls } from './ThemeLanguageControls';
import { useLanguage } from '../contexts/LanguageContext';
import { 
  Send, 
  Mic, 
  MicOff, 
  ArrowLeft,
  Waves,
  Settings,
  Sparkles,
  FileText,
  Image as ImageIcon,
  Paperclip
} from 'lucide-react';
import { Screen } from '../App';

interface AIChatProps {
  onNavigate: (screen: Screen) => void;
}

interface Message {
  id: string;
  type: 'user' | 'ai';
  content: string;
  timestamp: Date;
}

export function AIChat({ onNavigate }: AIChatProps) {
  const { t } = useLanguage();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'ai',
      content: "Hello! I'm FloatChat AI, your ARGO Ocean Data Assistant. I can help you explore oceanographic data from thousands of autonomous floats worldwide. What would you like to discover today?",
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const exampleQueries = [
    "Show me salinity profiles near the equator in March 2023",
    "Compare BGC parameters in the Arabian Sea for the last 6 months",
    "What are the nearest ARGO floats to this location?",
    "Find temperature anomalies in the North Atlantic",
    "Show oxygen levels in the Mediterranean Sea",
    "Analyze ocean currents in the Pacific Ocean"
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
      return "I found 23 ARGO floats with relevant data. The analysis shows interesting temperature/salinity patterns in your area of interest. Would you like me to:\n\n• Generate detailed profiles for specific regions\n• Compare data across different time periods\n• Create visualizations of the trends\n\nYou can also navigate to the World Map to see float locations.";
    } else if (lowerQuery.includes('oxygen') || lowerQuery.includes('bgc')) {
      return "Based on BGC-ARGO data, I've identified 8 floats with biogeochemical sensors. The oxygen levels show seasonal patterns with some concerning low-oxygen zones. I can help you:\n\n• Analyze oxygen depletion trends\n• Compare with historical data\n• Generate prediction models\n\nWould you like to explore any of these options?";
    } else if (lowerQuery.includes('location') || lowerQuery.includes('nearest')) {
      return "I found 5 active ARGO floats within 200km of your coordinates:\n\n• ARG001 - 45km northeast (Active)\n• ARG004 - 67km west (Active)\n• ARG002 - 112km south (Active)\n\nClick on the 'Ocean Data Dashboard' button to view them on the map, or ask me for detailed measurements from any specific float.";
    } else if (lowerQuery.includes('current')) {
      return "Ocean current analysis is available for your region. I can provide:\n\n• Surface current velocities and directions\n• Deep water circulation patterns\n• Seasonal variation analysis\n• Integration with ARGO float drift data\n\nWhat specific aspect would you like to explore?";
    } else {
      return "I've processed your query about ocean data. Here's what I can help you with:\n\n• Access real-time ARGO float data\n• Generate custom visualizations\n• Perform statistical analysis\n• Export data in various formats\n\nFeel free to ask more specific questions or navigate to the dashboard to explore visually!";
    }
  };

  const handleExampleQuery = (query: string) => {
    setInputValue(query);
  };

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

  return (
    <div className="h-screen bg-gradient-to-br from-blue-50 via-cyan-50 to-blue-100 dark:bg-gradient-to-b dark:from-[#001a2e] dark:via-[#000a14] dark:to-[#000000] flex flex-col">
      {/* Header */}
      <div className="bg-white/90 dark:bg-[#001a2e]/90 backdrop-blur-sm border-b border-cyan-200 dark:border-cyan-500/30 shadow-sm">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={() => onNavigate('chat')}
                className="text-blue-700 dark:text-cyan-300 hover:bg-cyan-50 dark:hover:bg-cyan-900/20"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                {t('chat.backToDashboard')}
              </Button>
              <div className="h-6 w-px bg-cyan-300 dark:bg-cyan-500/50"></div>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-gradient-to-r from-cyan-600 to-blue-600 dark:from-cyan-500 dark:to-blue-500 rounded-lg dark:shadow-lg dark:shadow-cyan-500/50">
                  <Waves className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h1 className="text-blue-800 dark:text-cyan-300">{t('chat.title')}</h1>
                  <p className="text-xs text-blue-600 dark:text-cyan-400">{t('chat.assistant')}</p>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Badge variant="secondary" className="bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 flex items-center gap-1">
                <span className="w-2 h-2 bg-green-500 dark:bg-green-400 rounded-full animate-pulse"></span>
                {t('chat.online')}
              </Badge>
              <ThemeLanguageControls />
              <Button 
                variant="outline" 
                size="sm"
                className="border-cyan-300 dark:border-cyan-500/50 text-cyan-700 dark:text-cyan-300"
              >
                <Settings className="w-4 h-4 mr-2" />
                {t('chat.settings')}
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 overflow-hidden flex">
        <div className="flex-1 flex flex-col max-w-6xl mx-auto w-full">
          {/* Messages Area */}
          <ScrollArea className="flex-1 px-6 py-6">
            <div className="space-y-6 max-w-4xl mx-auto">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] ${
                      message.type === 'user'
                        ? 'bg-gradient-to-r from-cyan-600 to-blue-600 dark:from-cyan-500 dark:to-blue-500 text-white rounded-3xl rounded-br-md dark:shadow-lg dark:shadow-cyan-500/30'
                        : 'bg-white/90 dark:bg-[#001a2e]/90 backdrop-blur-sm text-gray-800 dark:text-cyan-100 rounded-3xl rounded-bl-md shadow-sm border border-cyan-100 dark:border-cyan-500/30'
                    } p-4`}
                  >
                    {message.type === 'ai' && (
                      <div className="flex items-center gap-2 mb-2">
                        <Sparkles className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
                        <span className="text-xs text-cyan-600 dark:text-cyan-400">{t('chat.title')}</span>
                      </div>
                    )}
                    <p className="text-sm whitespace-pre-line leading-relaxed">{message.content}</p>
                    <p className={`text-xs mt-2 ${message.type === 'user' ? 'text-cyan-100' : 'text-gray-500 dark:text-cyan-600'}`}>
                      {message.timestamp.toLocaleTimeString()}
                    </p>
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>
          </ScrollArea>

          {/* Example Queries - Visible when few messages */}
          {messages.length <= 2 && (
            <div className="px-6 py-3 border-t border-cyan-100 dark:border-cyan-500/30 bg-white/50 dark:bg-[#001a2e]/50 backdrop-blur-sm">
              <div className="max-w-4xl mx-auto">
                <p className="text-sm text-blue-700 dark:text-cyan-300 mb-3">{t('chat.tryAsking')}</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {exampleQueries.map((query, index) => (
                    <Button
                      key={index}
                      variant="ghost"
                      size="sm"
                      className="text-xs text-left text-blue-600 hover:bg-cyan-50 justify-start h-auto p-3 border border-cyan-200 hover:border-cyan-300"
                      onClick={() => handleExampleQuery(query)}
                    >
                      <Sparkles className="w-3 h-3 mr-2 flex-shrink-0" />
                      <span className="text-left">{query}</span>
                    </Button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Input Area */}
          <div className="border-t border-cyan-200 bg-white/90 backdrop-blur-sm p-6">
            <div className="max-w-4xl mx-auto">
              <Card className="p-4 shadow-lg border-cyan-200">
                <div className="flex gap-3 items-end">
                  <div className="flex-1 space-y-3">
                    <div className="flex gap-2">
                      <Input
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        placeholder="Ask me anything about ocean data..."
                        onKeyPress={(e) => e.key === 'Enter' && !e.shiftKey && handleSendMessage()}
                        className="flex-1 border-cyan-200 focus:border-cyan-400 bg-white"
                      />
                      <Button
                        size="sm"
                        onClick={toggleRecording}
                        variant={isRecording ? "destructive" : "outline"}
                        className="border-cyan-300"
                      >
                        {isRecording ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                      </Button>
                      <Button 
                        size="sm" 
                        onClick={handleSendMessage}
                        className="bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700"
                      >
                        <Send className="w-4 h-4" />
                      </Button>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-gray-500">
                      <Button variant="ghost" size="sm" className="h-7 text-xs">
                        <Paperclip className="w-3 h-3 mr-1" />
                        Attach
                      </Button>
                      <Button variant="ghost" size="sm" className="h-7 text-xs">
                        <ImageIcon className="w-3 h-3 mr-1" />
                        Image
                      </Button>
                      <Button variant="ghost" size="sm" className="h-7 text-xs">
                        <FileText className="w-3 h-3 mr-1" />
                        Document
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
              <p className="text-xs text-center text-gray-500 mt-3">
                FloatChat AI can make mistakes. Please verify important information with ARGO data sources.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}