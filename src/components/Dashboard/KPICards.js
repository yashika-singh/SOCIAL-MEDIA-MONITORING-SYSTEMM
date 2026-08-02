import React from 'react';
import { MessageSquare, TrendingUp, Heart, Users, RefreshCw } from 'lucide-react';

const KPICards = ({ metrics, filteredDataLength }) => {
  const cards = [
    {
      title: 'Total Posts',
      value: filteredDataLength.toLocaleString(),
      icon: MessageSquare,
      color: 'blue'
    },
    {
      title: 'Engagement',
      value: metrics.totalEngagement.toLocaleString(),
      icon: TrendingUp,
      color: 'green'
    },
    {
      title: 'Total Likes',
      value: metrics.totalLikes.toLocaleString(),
      icon: Heart,
      color: 'red'
    },
    {
      title: 'Avg Engagement',
      value: metrics.avgEngagement,
      icon: Users,
      color: 'purple'
    },
    {
      title: 'Total Shares',
      value: metrics.totalShares.toLocaleString(),
      icon: RefreshCw,
      color: 'orange'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-6">
      {cards.map((card, index) => {
        const Icon = card.icon;
        return (
          <div key={index} className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm">{card.title}</p>
                <p className="text-2xl font-bold text-gray-800">{card.value}</p>
              </div>
              <Icon className={`text-${card.color}-500`} size={32} />
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default KPICards;