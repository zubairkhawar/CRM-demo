import { Clipboard, Wallet, MoreVertical, TrendingUp, TrendingDown } from 'lucide-react';

interface SummaryCardProps {
  title: string;
  value: string;
  change: number;
  icon: string;
  iconBg: string;
}

export default function SummaryCard({ title, value, change, icon, iconBg }: SummaryCardProps) {
  const isPositive = change > 0;
  const IconComponent = icon === 'clipboard' ? Clipboard : Wallet;

  return (
    <div className="bg-white rounded-lg shadow-card border border-gray-200 p-6 hover:shadow-lg transition-all duration-200">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className={`${iconBg} p-3 rounded-lg shadow-soft`}>
            <IconComponent className="text-white" size={20} />
          </div>
          <h3 className="text-base font-semibold text-gray-700">{title}</h3>
        </div>
        <button className="p-1 hover:bg-gray-100 rounded-lg transition-colors">
          <MoreVertical className="text-gray-400" size={18} />
        </button>
      </div>
      
      <div className="flex items-baseline gap-3 mb-2">
        <span className="text-3xl font-bold text-gray-900">{value}</span>
        <div className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold ${
          isPositive ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'
        }`}>
          {isPositive ? (
            <TrendingUp size={12} />
          ) : (
            <TrendingDown size={12} />
          )}
          <span>{Math.abs(change)}%</span>
        </div>
      </div>
      
      <p className="text-sm text-gray-500">from the last month</p>
    </div>
  );
}
