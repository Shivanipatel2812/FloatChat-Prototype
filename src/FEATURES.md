# FloatChat - Feature Documentation

## Overview
FloatChat is a fully functional AI-powered conversational interface for ARGO ocean data discovery and visualization. The platform provides comprehensive analytics capabilities similar to Streamlit, with all interactive features fully operational.

## Key Features

### 1. **AI Chat Interface**
- **Natural Language Queries**: Ask questions about ocean data in plain English
- **Voice Input**: Click the microphone button to speak your queries
- **Smart Responses**: AI provides contextual responses based on your questions
- **Example Queries**: Pre-loaded examples to get started quickly
- **Real-time Messaging**: Instant chat experience with timestamps

### 2. **Advanced Analytics Dashboard**
The Analytics tab provides comprehensive data analysis tools:

#### Time Series Analysis
- Multi-depth temperature trends with interactive line charts
- Salinity analysis by ocean basin with area charts
- Combined parameter analysis with dual Y-axes
- Fully interactive Recharts visualizations

#### Depth Profiles
- Temperature vs Depth profiles
- Salinity vs Depth profiles
- Oxygen vs Depth analysis
- Density stratification charts
- All charts support vertical layout for proper depth representation

#### Distribution Analysis
- Regional float distribution (pie chart)
- Parameter distribution across floats (bar chart)
- Geographic distribution table with statistics
- Interactive filtering and sorting

#### Correlation Analysis
- T-S (Temperature-Salinity) diagrams with scatter plots
- Radar charts showing correlation strength
- Correlation matrix table with interpretations
- Statistical significance indicators

#### Statistical Summary
- Comprehensive statistics for all parameters (min, max, mean, std dev, variance)
- Individual parameter cards with key metrics
- Data quality metrics with visual progress bars
- Real-time data quality indicators

### 3. **Interactive World Map**
- **Live Float Markers**: All ARGO floats displayed with accurate positioning
- **Status Indicators**: Active floats pulse in green, inactive in red
- **Clickable Markers**: Click any float to view detailed information
- **2D/3D Toggle**: Switch between 2D and 3D globe views
- **Search & Filter**: Find specific floats by ID or status
- **Real-time Updates**: Float positions update dynamically

### 4. **Float Details View**
Each float provides detailed analysis:
- **Real-time Charts**: Interactive depth profiles with Recharts
- **T-S Diagrams**: Temperature-Salinity scatter plots
- **Time Series**: Historical trends with area charts
- **Data Tables**: Complete profile and time series data
- **Location Tracking**: Drift trajectory visualization
- **Metadata**: Complete sensor configuration and deployment info
- **Export Options**: Download data in multiple formats
- **Share Functionality**: Generate shareable links

### 5. **Data Export Center**
Comprehensive export capabilities:
- **Multiple Formats**: CSV, JSON, Excel (.xlsx), NetCDF
- **Flexible Date Ranges**: Last month to all-time data
- **Parameter Selection**: Choose which measurements to export
- **Export Summary**: Preview before downloading
- **Estimated Record Count**: Know how much data you're getting
- **One-click Export**: Simple, user-friendly interface

### 6. **Forecasts & Alerts**
#### Prediction Models
- 90-day temperature forecasts with confidence intervals
- Salinity predictions by ocean basin
- Real interactive forecast charts with actual vs predicted data
- AI-generated insights about ocean patterns

#### Alert Management
- **Create Custom Alerts**: Set thresholds for any parameter
- **Location-based**: Monitor specific regions
- **Toggle On/Off**: Enable/disable alerts as needed
- **Alert History**: Track when alerts were triggered
- **Delete Alerts**: Remove unwanted alerts
- **Real-time Notifications**: Toast notifications for alert actions

#### What-If Scenarios
- Pre-defined climate scenarios
- Custom scenario simulator
- Impact assessment
- Probability estimates

### 7. **Collaboration & Education**
#### Sharing Features
- **Share Analyses**: Public or private sharing
- **Community Feed**: Browse shared items from other researchers
- **Search & Filter**: Find relevant shared content
- **Like & Comment**: Engage with community content
- **Copy Links**: Easy sharing with colleagues

#### Collaborative Projects
- Active research projects
- Join existing projects
- Track project deadlines
- Collaborator management

#### Educational Hub
- **Educational Mode**: Simplified explanations for students
- **Learning Resources**: Tutorials, videos, and articles
- **Difficulty Levels**: Beginner to Advanced content
- **Student Projects**: Template projects for learning
- **Interactive Learning**: Hands-on data exploration

### 8. **Interactive Features**

#### All Buttons Work
- ✅ Navigation buttons
- ✅ Export/Download buttons
- ✅ Share buttons
- ✅ Filter toggles
- ✅ Alert creation/deletion
- ✅ Voice recording
- ✅ Search functionality
- ✅ Tab switching
- ✅ Chart interactions

#### Real-time Feedback
- Toast notifications for all actions
- Success/error messages
- Progress indicators
- Confirmation dialogs

#### Search & Filtering
- Float search by ID
- Status filtering (active/inactive/all)
- Date range filtering
- Depth range sliders
- Region selection
- Parameter filtering
- Community content search

### 9. **Data Analysis Tools**

#### Filters
- Date range selection (1 month to all time)
- Region filtering (Global, Atlantic, Pacific, Indian, Southern, Arctic)
- Chart type selection (Line, Area, Bar, Scatter)
- Depth range slider (0-2000m)

#### Statistics
- 127,453+ total measurements
- 4,127 active floats
- 98.7% data quality
- 92.3% global coverage
- Real-time updates

#### Visualizations
All charts are fully interactive with:
- Hover tooltips
- Legend toggling
- Zoom capabilities
- Responsive design
- Professional color schemes
- Ocean-themed gradients

### 10. **Mock Data & Realism**

The application uses realistic mock data to demonstrate functionality:
- **Temperature**: Realistic oceanic temperature ranges (6-23°C)
- **Salinity**: Proper PSU values (34-36 PSU)
- **Oxygen**: Natural dissolved oxygen levels (2.9-6.2 mg/L)
- **Depth**: Standard ARGO profiling depths (0-2000m)
- **Time Series**: Monthly trends with seasonal variations
- **Geographic Distribution**: Realistic float distribution across oceans

## Technical Implementation

### Technologies Used
- **React**: Component-based UI
- **TypeScript**: Type-safe code
- **Recharts**: Interactive data visualizations
- **Tailwind CSS v4**: Modern styling
- **Shadcn UI**: Beautiful component library
- **Sonner**: Toast notifications
- **Lucide React**: Icon library

### Analytics Capabilities (Streamlit-like features)
The Analytics component provides comprehensive data analysis tools comparable to Streamlit:

1. **Interactive Visualizations**
   - Line charts, area charts, bar charts, scatter plots
   - Pie charts, radar charts
   - Multi-axis charts
   - Customizable chart types

2. **Data Filtering**
   - Date range selection
   - Region filtering
   - Depth filtering
   - Parameter selection

3. **Statistical Analysis**
   - Descriptive statistics
   - Correlation analysis
   - Distribution analysis
   - Time series analysis

4. **Data Export**
   - Multiple format support
   - Customizable exports
   - Parameter selection
   - Quality metrics

## Usage Guide

### Getting Started
1. **Welcome Screen**: Start exploring or view how it works
2. **Chat Interface**: Ask questions about ocean data
3. **World Map**: Click on floats to see details
4. **Analytics**: Explore comprehensive data visualizations
5. **Export**: Download data in your preferred format

### Example Workflows

#### Analyzing Temperature Trends
1. Navigate to Chat Dashboard
2. Click Analytics tab
3. Select "Time Series" subtab
4. View temperature trends across multiple depths
5. Adjust date range filter
6. Export data if needed

#### Creating an Alert
1. Go to Forecasts & Alerts
2. Click "Alert Management" tab
3. Fill in alert details (name, parameter, threshold, location)
4. Click "Create Alert"
5. Toggle alerts on/off as needed

#### Sharing an Analysis
1. Open Collaboration tab
2. Enter analysis title and description
3. Toggle public/private sharing
4. Click "Share Analysis"
5. Copy link to share with colleagues

### Best Practices
- Use filters to focus on specific regions or time periods
- Export data regularly for offline analysis
- Set up alerts for important parameters
- Participate in the community by sharing analyses
- Use educational mode when teaching students

## Future Enhancements
While this is a fully functional prototype, future versions could include:
- Real ARGO data integration
- Machine learning predictions
- Advanced GIS features
- Real-time data streaming
- Mobile app version
- API access for developers

## Support
For questions or feedback about FloatChat, please refer to the in-app help or contact the development team.

---

**Note**: This is a prototype demonstration. All data shown is mock data for demonstration purposes. In a production environment, this would connect to real ARGO float databases and APIs.