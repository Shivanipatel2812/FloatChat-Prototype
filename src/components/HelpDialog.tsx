import React from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from './ui/dialog';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { ScrollArea } from './ui/scroll-area';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import {
  HelpCircle,
  Lightbulb,
  Keyboard,
  Zap,
  BookOpen,
  BarChart3,
  Download,
  Share,
  Bell
} from 'lucide-react';

export function HelpDialog() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm">
          <HelpCircle className="w-4 h-4 mr-2" />
          Help
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-3xl max-h-[80vh]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-cyan-600" />
            FloatChat Help & Tips
          </DialogTitle>
          <DialogDescription>
            Learn how to use all features of the FloatChat platform
          </DialogDescription>
        </DialogHeader>
        
        <Tabs defaultValue="quick-start" className="mt-4">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="quick-start" className="text-xs">Quick Start</TabsTrigger>
            <TabsTrigger value="features" className="text-xs">Features</TabsTrigger>
            <TabsTrigger value="tips" className="text-xs">Tips & Tricks</TabsTrigger>
            <TabsTrigger value="shortcuts" className="text-xs">Shortcuts</TabsTrigger>
          </TabsList>

          <ScrollArea className="h-[400px] mt-4">
            <TabsContent value="quick-start" className="space-y-4">
              <div className="space-y-3">
                <div className="bg-gradient-to-r from-cyan-50 to-blue-50 p-4 rounded-lg border border-cyan-200">
                  <h3 className="flex items-center gap-2 mb-2">
                    <Zap className="w-5 h-5 text-cyan-600" />
                    Getting Started
                  </h3>
                  <ol className="list-decimal list-inside space-y-2 text-sm text-gray-700">
                    <li>Start a conversation with the AI assistant</li>
                    <li>Click on the world map to explore ARGO floats</li>
                    <li>Select a float to view detailed profiles and data</li>
                    <li>Use the Analytics tab for comprehensive data analysis</li>
                    <li>Export data in your preferred format</li>
                  </ol>
                </div>

                <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                  <h3 className="flex items-center gap-2 mb-2">
                    <BookOpen className="w-5 h-5 text-blue-600" />
                    Example Queries
                  </h3>
                  <ul className="space-y-1 text-sm text-gray-700">
                    <li>• "Show me salinity profiles near the equator"</li>
                    <li>• "What are the nearest ARGO floats to latitude 35°N?"</li>
                    <li>• "Compare BGC parameters in the Arabian Sea"</li>
                    <li>• "Find temperature anomalies in the North Atlantic"</li>
                  </ul>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="features" className="space-y-3">
              <div className="space-y-2">
                <div className="p-3 bg-gradient-to-r from-red-50 to-orange-50 rounded-lg border border-red-200">
                  <h4 className="flex items-center gap-2 mb-1">
                    <BarChart3 className="w-4 h-4 text-red-600" />
                    <span>Advanced Analytics</span>
                    <Badge variant="secondary" className="ml-auto">New</Badge>
                  </h4>
                  <p className="text-xs text-gray-600">
                    Interactive charts, statistical analysis, correlation matrices, and distribution plots
                  </p>
                </div>

                <div className="p-3 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg border border-blue-200">
                  <h4 className="flex items-center gap-2 mb-1">
                    <Download className="w-4 h-4 text-blue-600" />
                    <span>Data Export</span>
                  </h4>
                  <p className="text-xs text-gray-600">
                    Export data in CSV, JSON, Excel, or NetCDF formats with custom parameters
                  </p>
                </div>

                <div className="p-3 bg-gradient-to-r from-green-50 to-teal-50 rounded-lg border border-green-200">
                  <h4 className="flex items-center gap-2 mb-1">
                    <Share className="w-4 h-4 text-green-600" />
                    <span>Collaboration</span>
                  </h4>
                  <p className="text-xs text-gray-600">
                    Share analyses publicly or privately, join research projects, and access educational resources
                  </p>
                </div>

                <div className="p-3 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg border border-purple-200">
                  <h4 className="flex items-center gap-2 mb-1">
                    <Bell className="w-4 h-4 text-purple-600" />
                    <span>Forecasts & Alerts</span>
                  </h4>
                  <p className="text-xs text-gray-600">
                    Set custom alerts, view AI forecasts, and run what-if climate scenarios
                  </p>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="tips" className="space-y-3">
              <div className="space-y-2">
                <div className="flex items-start gap-3 p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                  <Lightbulb className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm mb-1">Use Voice Input</h4>
                    <p className="text-xs text-gray-600">
                      Click the microphone icon to speak your queries instead of typing
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg border border-blue-200">
                  <Lightbulb className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm mb-1">Filter Your Data</h4>
                    <p className="text-xs text-gray-600">
                      Use date range, depth, and region filters to focus on specific data
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 bg-green-50 rounded-lg border border-green-200">
                  <Lightbulb className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm mb-1">Interactive Charts</h4>
                    <p className="text-xs text-gray-600">
                      Hover over charts to see detailed values, click legend items to toggle data
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 bg-purple-50 rounded-lg border border-purple-200">
                  <Lightbulb className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm mb-1">Educational Mode</h4>
                    <p className="text-xs text-gray-600">
                      Enable in Collaboration tab for simplified explanations perfect for students
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 bg-red-50 rounded-lg border border-red-200">
                  <Lightbulb className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm mb-1">Set Up Alerts</h4>
                    <p className="text-xs text-gray-600">
                      Monitor specific parameters and get notified when thresholds are exceeded
                    </p>
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="shortcuts" className="space-y-3">
              <div className="space-y-2">
                <div className="bg-gray-50 p-3 rounded-lg border border-gray-200">
                  <h4 className="flex items-center gap-2 mb-2">
                    <Keyboard className="w-4 h-4 text-gray-600" />
                    Keyboard Shortcuts
                  </h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Send message</span>
                      <Badge variant="outline">Enter</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Focus search</span>
                      <Badge variant="outline">Ctrl + F</Badge>
                    </div>
                  </div>
                </div>

                <div className="bg-cyan-50 p-3 rounded-lg border border-cyan-200">
                  <h4 className="mb-2">Quick Actions</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Click float marker</span>
                      <span className="text-xs text-cyan-600">View details</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Click example query</span>
                      <span className="text-xs text-cyan-600">Auto-fill chat</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Toggle chart legend</span>
                      <span className="text-xs text-cyan-600">Show/hide data</span>
                    </div>
                  </div>
                </div>

                <div className="bg-blue-50 p-3 rounded-lg border border-blue-200">
                  <h4 className="mb-2">Data Analysis Tips</h4>
                  <ul className="space-y-1 text-xs text-gray-700">
                    <li>• Use depth slider for focused analysis</li>
                    <li>• Compare multiple parameters side-by-side</li>
                    <li>• Export filtered data for external analysis</li>
                    <li>• Create alerts for automated monitoring</li>
                  </ul>
                </div>
              </div>
            </TabsContent>
          </ScrollArea>
        </Tabs>

        <div className="mt-4 p-3 bg-gradient-to-r from-cyan-50 to-blue-50 rounded-lg border border-cyan-200">
          <p className="text-xs text-gray-600 text-center">
            💡 <strong>Pro Tip:</strong> All charts are fully interactive! Hover for details, click legends to toggle data series.
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}