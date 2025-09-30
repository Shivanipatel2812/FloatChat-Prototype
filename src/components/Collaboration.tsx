import React, { useState } from 'react';
import { toast } from 'sonner@2.0.3';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Textarea } from './ui/textarea';
import { Switch } from './ui/switch';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { 
  ArrowLeft, 
  Share, 
  Users, 
  BookOpen, 
  Download, 
  Link,
  MessageSquare,
  Heart,
  Eye,
  Calendar,
  GraduationCap,
  FileText,
  Video,
  Image as ImageIcon
} from 'lucide-react';
import { Screen } from '../App';

interface CollaborationProps {
  onNavigate: (screen: Screen) => void;
}

interface SharedItem {
  id: string;
  title: string;
  author: string;
  type: 'dashboard' | 'analysis' | 'dataset' | 'tutorial';
  description: string;
  views: number;
  likes: number;
  comments: number;
  date: string;
  public: boolean;
}

export function Collaboration({ onNavigate }: CollaborationProps) {
  const [shareTitle, setShareTitle] = useState('');
  const [shareDescription, setShareDescription] = useState('');
  const [sharePublic, setSharePublic] = useState(false);
  const [educationalMode, setEducationalMode] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'dashboard' | 'analysis' | 'dataset' | 'tutorial'>('all');

  const sharedItems: SharedItem[] = [
    {
      id: '1',
      title: 'Arabian Sea Temperature Anomaly Analysis',
      author: 'Dr. Sarah Chen',
      type: 'analysis',
      description: 'Comprehensive analysis of temperature anomalies in the Arabian Sea region during 2023',
      views: 342,
      likes: 28,
      comments: 12,
      date: '2024-03-15',
      public: true
    },
    {
      id: '2',
      title: 'Pacific Ocean BGC Parameters Dashboard',
      author: 'Marine Research Lab',
      type: 'dashboard',
      description: 'Interactive dashboard showing biogeochemical parameters across the Pacific',
      views: 156,
      likes: 19,
      comments: 8,
      date: '2024-03-10',
      public: true
    },
    {
      id: '3',
      title: 'Understanding ARGO Float Data - Beginner Tutorial',
      author: 'Ocean Education Initiative',
      type: 'tutorial',
      description: 'Step-by-step guide for students to understand ARGO float measurements',
      views: 1247,
      likes: 89,
      comments: 34,
      date: '2024-03-08',
      public: true
    },
    {
      id: '4',
      title: 'Arctic Ocean Salinity Dataset 2020-2024',
      author: 'Dr. Erik Nordström',
      type: 'dataset',
      description: 'Curated dataset of Arctic Ocean salinity measurements with quality control',
      views: 89,
      likes: 15,
      comments: 3,
      date: '2024-03-05',
      public: false
    }
  ];

  const collaborators = [
    { name: 'Dr. Sarah Chen', role: 'Marine Biologist', institution: 'NOAA', avatar: 'SC' },
    { name: 'Prof. James Wilson', role: 'Oceanographer', institution: 'MIT', avatar: 'JW' },
    { name: 'Dr. Maria Rodriguez', role: 'Climate Scientist', institution: 'IPCC', avatar: 'MR' },
    { name: 'Dr. Erik Nordström', role: 'Physical Oceanographer', institution: 'AWI', avatar: 'EN' }
  ];

  const educationalResources = [
    {
      title: "What are ARGO Floats?",
      type: "video",
      duration: "8 min",
      level: "Beginner",
      description: "Introduction to autonomous ocean profiling floats"
    },
    {
      title: "Reading Temperature-Salinity Diagrams",
      type: "tutorial",
      duration: "15 min",
      level: "Intermediate",
      description: "How to interpret T-S diagrams for water mass analysis"
    },
    {
      title: "Ocean Circulation Basics",
      type: "article",
      duration: "20 min",
      level: "Beginner",
      description: "Understanding global ocean circulation patterns"
    },
    {
      title: "BGC-ARGO: Biogeochemical Measurements",
      type: "video",
      duration: "12 min",
      level: "Advanced",
      description: "Advanced sensors for marine ecosystem monitoring"
    }
  ];

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'dashboard': return <Eye className="w-4 h-4" />;
      case 'analysis': return <FileText className="w-4 h-4" />;
      case 'dataset': return <Download className="w-4 h-4" />;
      case 'tutorial': return <BookOpen className="w-4 h-4" />;
      default: return <FileText className="w-4 h-4" />;
    }
  };

  const getResourceIcon = (type: string) => {
    switch (type) {
      case 'video': return <Video className="w-4 h-4" />;
      case 'tutorial': return <BookOpen className="w-4 h-4" />;
      case 'article': return <FileText className="w-4 h-4" />;
      default: return <FileText className="w-4 h-4" />;
    }
  };

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'Beginner': return 'bg-green-100 text-green-700';
      case 'Intermediate': return 'bg-yellow-100 text-yellow-700';
      case 'Advanced': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const handleShare = () => {
    if (!shareTitle || !shareDescription) {
      toast.error('Please fill in all fields', {
        description: 'Title and description are required to share'
      });
      return;
    }
    toast.success(`Analysis "${shareTitle}" shared successfully!`, {
      description: sharePublic ? 'Shared publicly with the community' : 'Shared privately with collaborators'
    });
    setShareTitle('');
    setShareDescription('');
  };

  const handleCopyLink = () => {
    toast.success('Link copied to clipboard!', {
      description: 'Share this link with your collaborators'
    });
  };

  const filteredSharedItems = sharedItems.filter(item => {
    const matchesSearch = searchQuery === '' || 
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = filterType === 'all' || item.type === filterType;
    return matchesSearch && matchesType;
  });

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
              <h1 className="text-2xl text-blue-800">Collaboration & Education</h1>
              <p className="text-blue-600">Share insights and learn together</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="secondary" className="bg-blue-100 text-blue-700">
              {collaborators.length} Collaborators
            </Badge>
            <Badge variant="secondary" className="bg-green-100 text-green-700">
              {sharedItems.filter(item => item.public).length} Public Items
            </Badge>
          </div>
        </div>
      </div>

      <div className="p-6">
        <Tabs defaultValue="share" className="space-y-4">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="share" className="flex items-center gap-2">
              <Share className="w-4 h-4" />
              Share & Discover
            </TabsTrigger>
            <TabsTrigger value="collaborate" className="flex items-center gap-2">
              <Users className="w-4 h-4" />
              Collaborate
            </TabsTrigger>
            <TabsTrigger value="education" className="flex items-center gap-2">
              <GraduationCap className="w-4 h-4" />
              Education Hub
            </TabsTrigger>
          </TabsList>

          <TabsContent value="share" className="space-y-4">
            {/* Share Current Work */}
            <Card className="bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Share className="w-5 h-5" />
                  Share Your Analysis
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="share-title">Title</Label>
                  <Input
                    id="share-title"
                    value={shareTitle}
                    onChange={(e) => setShareTitle(e.target.value)}
                    placeholder="e.g., Mediterranean Sea Temperature Analysis"
                  />
                </div>
                <div>
                  <Label htmlFor="share-description">Description</Label>
                  <Textarea
                    id="share-description"
                    value={shareDescription}
                    onChange={(e) => setShareDescription(e.target.value)}
                    placeholder="Describe your analysis, methodology, and key findings..."
                    className="h-20"
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Switch 
                      id="public-share"
                      checked={sharePublic}
                      onCheckedChange={setSharePublic}
                    />
                    <Label htmlFor="public-share">Make publicly available</Label>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" onClick={handleCopyLink}>
                      <Link className="w-4 h-4 mr-2" />
                      Copy Link
                    </Button>
                    <Button className="bg-gradient-to-r from-cyan-600 to-blue-600" onClick={handleShare}>
                      <Share className="w-4 h-4 mr-2" />
                      Share Analysis
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Shared Community Items */}
            <Card className="bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <div className="flex justify-between items-center">
                  <CardTitle>Community Shared Items</CardTitle>
                  <div className="flex gap-2">
                    <Input
                      placeholder="Search items..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-48"
                    />
                    <Select value={filterType} onValueChange={(value: any) => setFilterType(value)}>
                      <SelectTrigger className="w-32">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Types</SelectItem>
                        <SelectItem value="dashboard">Dashboards</SelectItem>
                        <SelectItem value="analysis">Analysis</SelectItem>
                        <SelectItem value="dataset">Datasets</SelectItem>
                        <SelectItem value="tutorial">Tutorials</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {filteredSharedItems.map((item) => (
                    <div key={item.id} className="p-4 bg-gray-50 rounded-lg">
                      <div className="flex justify-between items-start mb-2">
                        <div className="flex items-center gap-2">
                          {getTypeIcon(item.type)}
                          <h4 className="text-sm">{item.title}</h4>
                          <Badge variant="outline" className="text-xs">
                            {item.type}
                          </Badge>
                          {!item.public && (
                            <Badge variant="secondary" className="text-xs">
                              Private
                            </Badge>
                          )}
                        </div>
                        <span className="text-xs text-gray-500">{item.date}</span>
                      </div>
                      <p className="text-xs text-gray-600 mb-2">{item.description}</p>
                      <div className="flex justify-between items-center">
                        <p className="text-xs text-blue-600">by {item.author}</p>
                        <div className="flex items-center gap-4 text-xs text-gray-500">
                          <div className="flex items-center gap-1">
                            <Eye className="w-3 h-3" />
                            {item.views}
                          </div>
                          <div className="flex items-center gap-1">
                            <Heart className="w-3 h-3" />
                            {item.likes}
                          </div>
                          <div className="flex items-center gap-1">
                            <MessageSquare className="w-3 h-3" />
                            {item.comments}
                          </div>
                          <Button variant="ghost" size="sm" className="h-6 px-2">
                            View
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="collaborate" className="space-y-4">
            {/* Active Collaborators */}
            <Card className="bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="w-5 h-5" />
                  Research Collaborators
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4">
                  {collaborators.map((collaborator, index) => (
                    <div key={index} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                      <Avatar>
                        <AvatarFallback className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white">
                          {collaborator.avatar}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <h4 className="text-sm">{collaborator.name}</h4>
                        <p className="text-xs text-gray-600">{collaborator.role}</p>
                        <p className="text-xs text-blue-600">{collaborator.institution}</p>
                      </div>
                      <Button variant="outline" size="sm">
                        <MessageSquare className="w-4 h-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Collaborative Projects */}
            <Card className="bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle>Active Collaborative Projects</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="p-4 bg-blue-50 rounded-lg border-l-4 border-blue-500">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="text-sm mb-1">Arctic Ocean Warming Study</h4>
                        <p className="text-xs text-gray-600 mb-2">
                          Multi-institutional study of Arctic temperature trends using ARGO data
                        </p>
                        <div className="flex items-center gap-2">
                          <Badge variant="secondary" className="text-xs">5 Collaborators</Badge>
                          <span className="text-xs text-gray-500">Due: April 30, 2024</span>
                        </div>
                      </div>
                      <Button variant="outline" size="sm">Join Project</Button>
                    </div>
                  </div>

                  <div className="p-4 bg-green-50 rounded-lg border-l-4 border-green-500">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="text-sm mb-1">BGC-ARGO Data Validation</h4>
                        <p className="text-xs text-gray-600 mb-2">
                          Quality control and validation of biogeochemical sensor data
                        </p>
                        <div className="flex items-center gap-2">
                          <Badge variant="secondary" className="text-xs">3 Collaborators</Badge>
                          <span className="text-xs text-gray-500">Due: May 15, 2024</span>
                        </div>
                      </div>
                      <Button variant="outline" size="sm">View Details</Button>
                    </div>
                  </div>

                  <div className="p-4 bg-purple-50 rounded-lg border-l-4 border-purple-500">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="text-sm mb-1">Ocean Acidification Monitoring</h4>
                        <p className="text-xs text-gray-600 mb-2">
                          Global assessment of pH trends using float and ship-based measurements
                        </p>
                        <div className="flex items-center gap-2">
                          <Badge variant="secondary" className="text-xs">8 Collaborators</Badge>
                          <span className="text-xs text-gray-500">Due: June 30, 2024</span>
                        </div>
                      </div>
                      <Button variant="outline" size="sm">Request Access</Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="education" className="space-y-4">
            {/* Educational Mode Toggle */}
            <Card className="bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <GraduationCap className="w-5 h-5" />
                  Educational Mode
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">
                      Enable simplified explanations and educational content throughout the platform
                    </p>
                    {educationalMode && (
                      <p className="text-xs text-green-600 mt-1">✓ Educational mode is active</p>
                    )}
                  </div>
                  <Switch checked={educationalMode} onCheckedChange={setEducationalMode} />
                </div>
              </CardContent>
            </Card>

            {/* Learning Resources */}
            <Card className="bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle>Learning Resources</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4">
                  {educationalResources.map((resource, index) => (
                    <div key={index} className="p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center gap-2">
                          {getResourceIcon(resource.type)}
                          <h4 className="text-sm">{resource.title}</h4>
                        </div>
                        <Badge variant="outline" className={`text-xs ${getLevelColor(resource.level)}`}>
                          {resource.level}
                        </Badge>
                      </div>
                      <p className="text-xs text-gray-600 mb-2">{resource.description}</p>
                      <div className="flex justify-between items-center">
                        <span className="text-xs text-gray-500">{resource.duration}</span>
                        <Button variant="outline" size="sm">
                          Start Learning
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Student Projects */}
            <Card className="bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle>Student Project Ideas</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="p-3 bg-blue-50 rounded-lg">
                    <h4 className="text-sm mb-1">Ocean Temperature Trends</h4>
                    <p className="text-xs text-gray-600">
                      Analyze temperature data from a specific ocean region over the past 5 years
                    </p>
                    <div className="flex items-center justify-between mt-2">
                      <Badge variant="outline" className="text-xs">High School</Badge>
                      <Button variant="ghost" size="sm" className="text-xs">View Template</Button>
                    </div>
                  </div>

                  <div className="p-3 bg-green-50 rounded-lg">
                    <h4 className="text-sm mb-1">Salinity and Marine Life</h4>
                    <p className="text-xs text-gray-600">
                      Investigate the relationship between salinity levels and marine ecosystem health
                    </p>
                    <div className="flex items-center justify-between mt-2">
                      <Badge variant="outline" className="text-xs">Undergraduate</Badge>
                      <Button variant="ghost" size="sm" className="text-xs">View Template</Button>
                    </div>
                  </div>

                  <div className="p-3 bg-purple-50 rounded-lg">
                    <h4 className="text-sm mb-1">Climate Change Indicators</h4>
                    <p className="text-xs text-gray-600">
                      Use ARGO data to identify and track climate change indicators in the ocean
                    </p>
                    <div className="flex items-center justify-between mt-2">
                      <Badge variant="outline" className="text-xs">Graduate</Badge>
                      <Button variant="ghost" size="sm" className="text-xs">View Template</Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}