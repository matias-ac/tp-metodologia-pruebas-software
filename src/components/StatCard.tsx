import React from 'react';

interface StateCardProps {
	title: string,
    value: number,
	icon: React.ReactNode,
    trend?: 'up' | 'down' | 'neutral',
    subtitle?: string
}

export const StatCard: React.FC<StateCardProps> = ({ title, value, icon, trend = 'neutral', subtitle }) => {
    const getTrendColor = () => {
      switch (trend) {
        case 'up': return 'text-green-600';
        case 'down': return 'text-red-600';
        default: return 'text-gray-600';
      }
    };

    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow duration-300">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-600">{title}</p>
            <p className={`text-2xl font-bold ${getTrendColor()}`}>
              ${Math.abs(value).toLocaleString()}
            </p>
            {subtitle && <p className="text-xs text-gray-500 mt-1">{subtitle}</p>}
          </div>
          <div className={`p-3 rounded-lg ${
            trend === 'up' ? 'bg-green-100 text-green-600' :
            trend === 'down' ? 'bg-red-100 text-red-600' :
            'bg-gray-100 text-gray-600'
          }`}>
            {icon}
          </div>
        </div>
      </div>
    );
};
