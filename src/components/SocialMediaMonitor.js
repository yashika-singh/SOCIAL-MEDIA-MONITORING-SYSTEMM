import React, { useState, useEffect } from 'react';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ScatterChart, Scatter } from 'recharts';
import { Search, TrendingUp, MessageSquare, Users, Heart, RefreshCw, Download, Filter } from 'lucide-react';

// Simulated data warehouse - In production, this would come from a backend API
const generateSocialMediaData = () => {
  const brands = ['Apple', 'Samsung', 'Google', 'Microsoft', 'Amazon'];
  const sentiments = ['Positive', 'Negative', 'Neutral'];
  const platforms = ['Twitter', 'Facebook', 'Instagram', 'Reddit', 'LinkedIn'];
  const topics = ['Product Quality', 'Customer Service', 'Pricing', 'Innovation', 'Brand Image'];
  
  const data = [];
  const startDate = new Date('2024-01-01');
  
  for (let i = 0; i < 12000; i++) {
    const randomDays = Math.floor(Math.random() * 270);
    const date = new Date(startDate);
    date.setDate(date.getDate() + randomDays);
    
    const sentiment = sentiments[Math.floor(Math.random() * sentiments.length)];
    const engagementBase = sentiment === 'Positive' ? 150 : sentiment === 'Negative' ? 200 : 80;
    
    data.push({
      id: i + 1,
      brand: brands[Math.floor(Math.random() * brands.length)],
      platform: platforms[Math.floor(Math.random() * platforms.length)],
      sentiment: sentiment,
      topic: topics[Math.floor(Math.random() * topics.length)],
      engagement: Math.floor(Math.random() * engagementBase) + 10,
      likes: Math.floor(Math.random() * 500),
      shares: Math.floor(Math.random() * 200),
      comments: Math.floor(Math.random() * 100),
      reach: Math.floor(Math.random() * 10000) + 1000,
      date: date.toISOString().split('T')[0],
      text: `Sample post about ${brands[Math.floor(Math.random() * brands.length)]} on ${platforms[Math.floor(Math.random() * platforms.length)]}`,
      author: `user_${Math.floor(Math.random() * 1000)}`,
      verified: Math.random() > 0.7
    });
  }
  
  return data;
};

const SocialMediaMonitor = () => {
  const [data, setData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [selectedBrand, setSelectedBrand] = useState('All');
  const [selectedPlatform, setSelectedPlatform] = useState('All');
  const [selectedSentiment, setSelectedSentiment] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [dateRange, setDateRange] = useState({ start: '', end: '' });
  const [activeTab, setActiveTab] = useState('dashboard');

  useEffect(() => {
    const generatedData = generateSocialMediaData();
    setData(generatedData);
    setFilteredData(generatedData);
  }, []);

  useEffect(() => {
    let filtered = data;

    if (selectedBrand !== 'All') {
      filtered = filtered.filter(d => d.brand === selectedBrand);
    }
    if (selectedPlatform !== 'All') {
      filtered = filtered.filter(d => d.platform === selectedPlatform);
    }
    if (selectedSentiment !== 'All') {
      filtered = filtered.filter(d => d.sentiment === selectedSentiment);
    }
    if (searchTerm) {
      filtered = filtered.filter(d => 
        d.text.toLowerCase().includes(searchTerm.toLowerCase()) ||
        d.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
        d.topic.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    if (dateRange.start) {
      filtered = filtered.filter(d => d.date >= dateRange.start);
    }
    if (dateRange.end) {
      filtered = filtered.filter(d => d.date <= dateRange.end);
    }

    setFilteredData(filtered);
  }, [selectedBrand, selectedPlatform, selectedSentiment, searchTerm, dateRange, data]);

  // Data Mining & Analytics Functions
  const getSentimentDistribution = () => {
    const sentiment = { Positive: 0, Negative: 0, Neutral: 0 };
    filteredData.forEach(d => sentiment[d.sentiment]++);
    return Object.keys(sentiment).map(key => ({
      name: key,
      value: sentiment[key]
    }));
  };

  const getPlatformDistribution = () => {
    const platforms = {};
    filteredData.forEach(d => {
      platforms[d.platform] = (platforms[d.platform] || 0) + 1;
    });
    return Object.keys(platforms).map(key => ({
      name: key,
      value: platforms[key]
    }));
  };

  const getTrendData = () => {
    const trends = {};
    filteredData.forEach(d => {
      const month = d.date.substring(0, 7);
      if (!trends[month]) {
        trends[month] = { month, positive: 0, negative: 0, neutral: 0, total: 0 };
      }
      trends[month][d.sentiment.toLowerCase()]++;
      trends[month].total++;
    });
    return Object.values(trends).sort((a, b) => a.month.localeCompare(b.month));
  };

  const getTopicAnalysis = () => {
    const topics = {};
    filteredData.forEach(d => {
      if (!topics[d.topic]) {
        topics[d.topic] = { topic: d.topic, mentions: 0, avgEngagement: 0, totalEngagement: 0 };
      }
      topics[d.topic].mentions++;
      topics[d.topic].totalEngagement += d.engagement;
    });
    return Object.values(topics).map(t => ({
      ...t,
      avgEngagement: Math.round(t.totalEngagement / t.mentions)
    })).sort((a, b) => b.mentions - a.mentions);
  };

  const getEngagementMetrics = () => {
    const totalEngagement = filteredData.reduce((sum, d) => sum + d.engagement, 0);
    const totalLikes = filteredData.reduce((sum, d) => sum + d.likes, 0);
    const totalShares = filteredData.reduce((sum, d) => sum + d.shares, 0);
    const totalComments = filteredData.reduce((sum, d) => sum + d.comments, 0);
    const avgEngagement = filteredData.length ? Math.round(totalEngagement / filteredData.length) : 0;
    
    return { totalEngagement, totalLikes, totalShares, totalComments, avgEngagement };
  };

  const getBrandComparison = () => {
    const brands = {};
    filteredData.forEach(d => {
      if (!brands[d.brand]) {
        brands[d.brand] = { brand: d.brand, positive: 0, negative: 0, neutral: 0 };
      }
      brands[d.brand][d.sentiment.toLowerCase()]++;
    });
    return Object.values(brands);
  };

  const getEngagementCorrelation = () => {
    return filteredData.slice(0, 500).map(d => ({
      likes: d.likes,
      engagement: d.engagement,
      sentiment: d.sentiment
    }));
  };

  const COLORS = {
    Positive: '#10b981',
    Negative: '#ef4444',
    Neutral: '#6b7280',
    primary: '#3b82f6',
    secondary: '#8b5cf6'
  };

  const metrics = getEngagementMetrics();

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-2">
                <TrendingUp className="text-blue-500" />
                Social Media Monitoring System
              </h1>
              <p className="text-gray-600 mt-2">Real-time brand analytics & sentiment tracking</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-500">Total Records</p>
              <p className="text-2xl font-bold text-blue-600">{data.length.toLocaleString()}</p>
            </div>
          </div>

          {/* Search and Filters */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-4">
            <div className="relative">
              <Search className="absolute left-3 top-3 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search posts, brands, topics..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <select
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              value={selectedBrand}
              onChange={(e) => setSelectedBrand(e.target.value)}
            >
              <option value="All">All Brands</option>
              <option value="Apple">Apple</option>
              <option value="Samsung">Samsung</option>
              <option value="Google">Google</option>
              <option value="Microsoft">Microsoft</option>
              <option value="Amazon">Amazon</option>
            </select>

            <select
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              value={selectedPlatform}
              onChange={(e) => setSelectedPlatform(e.target.value)}
            >
              <option value="All">All Platforms</option>
              <option value="Twitter">Twitter</option>
              <option value="Facebook">Facebook</option>
              <option value="Instagram">Instagram</option>
              <option value="Reddit">Reddit</option>
              <option value="LinkedIn">LinkedIn</option>
            </select>

            <select
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              value={selectedSentiment}
              onChange={(e) => setSelectedSentiment(e.target.value)}
            >
              <option value="All">All Sentiments</option>
              <option value="Positive">Positive</option>
              <option value="Negative">Negative</option>
              <option value="Neutral">Neutral</option>
            </select>

            <button
              className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 flex items-center justify-center gap-2"
              onClick={() => {
                setSelectedBrand('All');
                setSelectedPlatform('All');
                setSelectedSentiment('All');
                setSearchTerm('');
                setDateRange({ start: '', end: '' });
              }}
            >
              <RefreshCw size={16} />
              Reset
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-600 mb-1">Start Date</label>
              <input
                type="date"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                value={dateRange.start}
                onChange={(e) => setDateRange({ ...dateRange, start: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-sm text-gray-600 mb-1">End Date</label>
              <input
                type="date"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                value={dateRange.end}
                onChange={(e) => setDateRange({ ...dateRange, end: e.target.value })}
              />
            </div>
          </div>

          <div className="mt-4 flex gap-2">
            <button
              className={`px-4 py-2 rounded-lg font-medium ${activeTab === 'dashboard' ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-700'}`}
              onClick={() => setActiveTab('dashboard')}
            >
              Dashboard
            </button>
            <button
              className={`px-4 py-2 rounded-lg font-medium ${activeTab === 'analytics' ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-700'}`}
              onClick={() => setActiveTab('analytics')}
            >
              Advanced Analytics
            </button>
            <button
              className={`px-4 py-2 rounded-lg font-medium ${activeTab === 'data' ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-700'}`}
              onClick={() => setActiveTab('data')}
            >
              Data View
            </button>
          </div>
        </div>

        {/* Results Count */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
          <p className="text-blue-800">
            <Filter className="inline mr-2" size={18} />
            Showing <strong>{filteredData.length.toLocaleString()}</strong> of <strong>{data.length.toLocaleString()}</strong> records
          </p>
        </div>

        {activeTab === 'dashboard' && (
          <>
            {/* KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-6">
              <div className="bg-white rounded-lg shadow-md p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-500 text-sm">Total Posts</p>
                    <p className="text-2xl font-bold text-gray-800">{filteredData.length.toLocaleString()}</p>
                  </div>
                  <MessageSquare className="text-blue-500" size={32} />
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-500 text-sm">Engagement</p>
                    <p className="text-2xl font-bold text-gray-800">{metrics.totalEngagement.toLocaleString()}</p>
                  </div>
                  <TrendingUp className="text-green-500" size={32} />
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-500 text-sm">Total Likes</p>
                    <p className="text-2xl font-bold text-gray-800">{metrics.totalLikes.toLocaleString()}</p>
                  </div>
                  <Heart className="text-red-500" size={32} />
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-500 text-sm">Avg Engagement</p>
                    <p className="text-2xl font-bold text-gray-800">{metrics.avgEngagement}</p>
                  </div>
                  <Users className="text-purple-500" size={32} />
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-500 text-sm">Total Shares</p>
                    <p className="text-2xl font-bold text-gray-800">{metrics.totalShares.toLocaleString()}</p>
                  </div>
                  <RefreshCw className="text-orange-500" size={32} />
                </div>
              </div>
            </div>

            {/* Charts Row 1 */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-xl font-bold mb-4 text-gray-800">Sentiment Distribution</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={getSentimentDistribution()}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(1)}%`}
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {getSentimentDistribution().map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[entry.name]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-xl font-bold mb-4 text-gray-800">Platform Distribution</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={getPlatformDistribution()}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="value" fill="#3b82f6" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Charts Row 2 */}
            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
              <h3 className="text-xl font-bold mb-4 text-gray-800">Sentiment Trends Over Time</h3>
              <ResponsiveContainer width="100%" height={350}>
                <LineChart data={getTrendData()}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="positive" stroke="#10b981" strokeWidth={2} />
                  <Line type="monotone" dataKey="negative" stroke="#ef4444" strokeWidth={2} />
                  <Line type="monotone" dataKey="neutral" stroke="#6b7280" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </div>

            {/* Topic Analysis */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-bold mb-4 text-gray-800">Topic Analysis</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={getTopicAnalysis()} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" />
                  <YAxis dataKey="topic" type="category" width={120} />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="mentions" fill="#3b82f6" />
                  <Bar dataKey="avgEngagement" fill="#8b5cf6" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </>
        )}

        {activeTab === 'analytics' && (
          <>
            <div className="grid grid-cols-1 lg:grid-cols-1 gap-6 mb-6">
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-xl font-bold mb-4 text-gray-800">Brand Sentiment Comparison</h3>
                <ResponsiveContainer width="100%" height={400}>
                  <BarChart data={getBrandComparison()}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="brand" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="positive" stackId="a" fill="#10b981" />
                    <Bar dataKey="neutral" stackId="a" fill="#6b7280" />
                    <Bar dataKey="negative" stackId="a" fill="#ef4444" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-bold mb-4 text-gray-800">Engagement Correlation (Likes vs Total Engagement)</h3>
              <ResponsiveContainer width="100%" height={400}>
                <ScatterChart>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="likes" name="Likes" />
                  <YAxis dataKey="engagement" name="Engagement" />
                  <Tooltip cursor={{ strokeDasharray: '3 3' }} />
                  <Legend />
                  <Scatter name="Positive" data={getEngagementCorrelation().filter(d => d.sentiment === 'Positive')} fill="#10b981" />
                  <Scatter name="Negative" data={getEngagementCorrelation().filter(d => d.sentiment === 'Negative')} fill="#ef4444" />
                  <Scatter name="Neutral" data={getEngagementCorrelation().filter(d => d.sentiment === 'Neutral')} fill="#6b7280" />
                </ScatterChart>
              </ResponsiveContainer>
            </div>
          </>
        )}

        {activeTab === 'data' && (
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold text-gray-800">Data Table View</h3>
              <button className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 flex items-center gap-2">
                <Download size={16} />
                Export CSV
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="px-4 py-3 font-semibold text-gray-700">Date</th>
                    <th className="px-4 py-3 font-semibold text-gray-700">Brand</th>
                    <th className="px-4 py-3 font-semibold text-gray-700">Platform</th>
                    <th className="px-4 py-3 font-semibold text-gray-700">Sentiment</th>
                    <th className="px-4 py-3 font-semibold text-gray-700">Topic</th>
                    <th className="px-4 py-3 font-semibold text-gray-700">Engagement</th>
                    <th className="px-4 py-3 font-semibold text-gray-700">Likes</th>
                    <th className="px-4 py-3 font-semibold text-gray-700">Shares</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredData.slice(0, 50).map((row, idx) => (
                    <tr key={idx} className="border-b border-gray-200 hover:bg-gray-50">
                      <td className="px-4 py-3 text-sm">{row.date}</td>
                      <td className="px-4 py-3 text-sm font-medium">{row.brand}</td>
                      <td className="px-4 py-3 text-sm">{row.platform}</td>
                      <td className="px-4 py-3 text-sm">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          row.sentiment === 'Positive' ? 'bg-green-100 text-green-800' :
                          row.sentiment === 'Negative' ? 'bg-red-100 text-red-800' :
                          'bg-gray-100 text-gray-800'
                        }`}>
                          {row.sentiment}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-sm">{row.topic}</td>
                      <td className="px-4 py-3 text-sm">{row.engagement}</td>
                      <td className="px-4 py-3 text-sm">{row.likes}</td>
                      <td className="px-4 py-3 text-sm">{row.shares}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="text-sm text-gray-500 mt-4">Showing first 50 records of {filteredData.length} total records</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SocialMediaMonitor;